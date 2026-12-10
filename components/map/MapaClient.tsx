'use client';

import { useState, useEffect, lazy, Suspense, useCallback, useMemo, memo, CSSProperties } from 'react';
import { getBusinesses } from "@/actions/getBusinesses";
import { Store } from "lucide-react";
import { ClientBackButton } from "@/components/ui/ClientBackButton";

const DynamicBusinessMapView = lazy(() =>
  import("@/components/map/BusinessMapView").then((mod) => ({
    default: mod.BusinessMapView,
  }))
);

// ============================================================
// Icono (emoji) y color de neón por categoría.
// Si aparece una categoría nueva en los datos, cae al fallback 📍.
// ============================================================
const CATEGORY_STYLES: Record<string, { icono: string; color: string }> = {
  "restaurantes": { icono: "🍽️", color: "#f59e0b" },
  "salud":        { icono: "💊", color: "#34d399" },
  "hospedaje":    { icono: "🏨", color: "#60a5fa" },
  "vehiculos":    { icono: "🚗", color: "#2dd4bf" },
  "compras":      { icono: "🛍️", color: "#f472b6" },
};
const FALLBACK_STYLE = { icono: "📍", color: "#a78bfa" };
const TODOS_STYLE = { icono: "🏪", color: "#10b981" };

const estiloDeCategoria = (name: string) =>
  CATEGORY_STYLES[normalizeText(name)] ?? FALLBACK_STYLE;

// Coordenadas de los parques principales
const MUNICIPALITY_COORDS: Record<string, { lat: number, lng: number }> = {
  "sopetran": { lat: 6.500962, lng: -75.742505 },
  "san jeronimo": { lat: 6.443258, lng: -75.729591 },
  "liborina": { lat: 6.677481, lng: -75.811774 },
  "santa fe de antioquia": { lat: 6.556077, lng: -75.826861 },
  "olaya": { lat: 6.627451, lng: -75.778905 },
  "llanadas": { lat: 6.627451, lng: -75.778905 },
};

const DEFAULT_LAT = MUNICIPALITY_COORDS["sopetran"].lat;
const DEFAULT_LNG = MUNICIPALITY_COORDS["sopetran"].lng;

// Función para normalizar texto (quitar tildes y pasar a minúsculas)
const normalizeText = (text: string) => {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
};

const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const MapSkeleton = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/50">
    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-2" />
    <p className="text-sm text-muted-foreground animate-pulse">Cargando mapa...</p>
  </div>
);

// ============================================================
// NAVIDAD: capa de nieve (pointer-events none, no bloquea nada).
// Los copos se generan en el cliente para evitar mismatch de hidratación.
// ============================================================
type Copo = { left: string; size: number; dur: string; delay: string; op: number; sim: string };
const SIMBOLOS_NIEVE = ["❄", "❅", "❆"];

const generarNieve = (n: number): Copo[] =>
  Array.from({ length: n }, (_, i) => ({
    left: `${Math.random() * 100}vw`,
    size: 8 + Math.random() * 11,
    dur: `${9 + Math.random() * 13}s`,
    delay: `${-Math.random() * 22}s`,
    op: 0.3 + Math.random() * 0.5,
    sim: SIMBOLOS_NIEVE[i % SIMBOLOS_NIEVE.length],
  }));

const SnowOverlay = memo(function SnowOverlay() {
  const [copos, setCopos] = useState<Copo[]>([]);
  useEffect(() => setCopos(generarNieve(24)), []);
  return (
    <div aria-hidden className="nieve-capa">
      {copos.map((c, i) => (
        <span
          key={i}
          className="nieve-copo"
          style={{ left: c.left, fontSize: c.size, opacity: c.op, animationDuration: c.dur, animationDelay: c.delay }}
        >
          {c.sim}
        </span>
      ))}
    </div>
  );
});

export default function MapaClient() {
  const [allBusinesses, setAllBusinesses] = useState<any[]>([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRadius, setSelectedRadius] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [isMapReady, setIsMapReady] = useState(false);

  const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [hasLocationPermission, setHasLocationPermission] = useState<boolean>(false);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setHasLocationPermission(true);
        },
        (error) => {
          console.warn("No se pudo obtener la ubicación, usando parques municipales por defecto.");
        }
      );
    }
  }, []);

  useEffect(() => {
    async function fetchMapData() {
      try {
        const { businesses } = await getBusinesses({
          search: "", category: "", subcategory: "", municipality: "",
          status: "", sort: "name_asc", hasWhatsapp: false, hasAddress: false,
          page: 1, pageSize: 200,
        });

        const adaptedBusinesses = businesses.map((b: any) => {
          // Normalizamos el nombre del municipio para evitar fallos por tildes o mayúsculas
          const rawMunicipality = b.municipality?.name || "";
          const munName = normalizeText(rawMunicipality);

          let refLat = DEFAULT_LAT;
          let refLng = DEFAULT_LNG;
          let isUsingUserLocation = false;

          if (hasLocationPermission && userLocation) {
            refLat = userLocation.lat;
            refLng = userLocation.lng;
            isUsingUserLocation = true;
          } else if (MUNICIPALITY_COORDS[munName]) {
            refLat = MUNICIPALITY_COORDS[munName].lat;
            refLng = MUNICIPALITY_COORDS[munName].lng;
          } else {
            // Si no encuentra el municipio en la lista, calculamos respecto al pueblo más cercano de la lista
            let minDistanceToTown = Infinity;
            Object.values(MUNICIPALITY_COORDS).forEach(town => {
              const dist = calculateDistance(b.location?.lat || 0, b.location?.lng || 0, town.lat, town.lng);
              if (dist < minDistanceToTown) {
                minDistanceToTown = dist;
                refLat = town.lat;
                refLng = town.lng;
              }
            });
          }

          return {
            ...b,
            // Pasamos el nombre del municipio para que el mapa lo muestre
            municipalityName: rawMunicipality,
            isDistanceFromUser: isUsingUserLocation,
            address: { lat: b.location?.lat, lng: b.location?.lng },
            distance: b.location?.lat && b.location?.lng
              ? calculateDistance(refLat, refLng, b.location.lat, b.location.lng)
              : Infinity
          };
        });

        setAllBusinesses(adaptedBusinesses);
        setFilteredBusinesses(adaptedBusinesses);
      } catch (error) {
        console.error("Error cargando negocios:", error);
      } finally {
        setLoading(false);
        setTimeout(() => setIsMapReady(true), 100);
      }
    }
    fetchMapData();
  }, [hasLocationPermission, userLocation]);

  // Filtros combinados: categoría + radio + búsqueda por nombre
  const applyFilters = useCallback((category: string | null, radius: number | null, query: string) => {
    let result = [...allBusinesses];
    if (category) result = result.filter((b) => b.category?.name?.toLowerCase() === category.toLowerCase());
    if (radius !== null) result = result.filter((b) => b.distance <= radius);
    const q = query.trim().toLowerCase();
    if (q) result = result.filter((b) => b.name?.toLowerCase().includes(q));
    setFilteredBusinesses(result);
  }, [allBusinesses]);

  const handleCategorySelect = useCallback((categoryName: string) => {
    setSelectedCategory(prev => {
      const next = prev === categoryName ? null : categoryName;
      applyFilters(next, selectedRadius, searchQuery);
      return next;
    });
  }, [applyFilters, selectedRadius, searchQuery]);

  const handleRadiusSelect = useCallback((radiusKm: number | null) => {
    setSelectedRadius(radiusKm);
    applyFilters(selectedCategory, radiusKm, searchQuery);
  }, [applyFilters, selectedCategory, searchQuery]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    applyFilters(selectedCategory, selectedRadius, value);
  }, [applyFilters, selectedCategory, selectedRadius]);

  const handleReset = useCallback(() => {
    setSelectedCategory(null);
    setSelectedRadius(null);
    setSearchQuery("");
    applyFilters(null, null, "");
  }, [applyFilters]);

  const categoriesAvailable = useMemo(() => Array.from(new Set(allBusinesses.map((b) => b.category?.name).filter(Boolean))) as string[], [allBusinesses]);
  const businessesCount = useMemo(() => filteredBusinesses.length, [filteredBusinesses]);

  // Conteo de negocios por categoría para las burbujitas de los chips
  const conteoPorCategoria = useMemo(() => {
    const mapa: Record<string, number> = {};
    allBusinesses.forEach((b) => {
      const cat = b.category?.name;
      if (cat) mapa[cat] = (mapa[cat] ?? 0) + 1;
    });
    return mapa;
  }, [allBusinesses]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="border-b border-border/50 bg-background px-4 py-3 shrink-0 z-20">
        <div className="container mx-auto grid grid-cols-3 items-center w-full">
          <div className="flex items-center justify-start"><div className="w-10 h-10 shrink-0"><ClientBackButton /></div></div>
          <div className="flex items-center justify-center gap-2 text-primary"><Store className="h-5 w-5 shrink-0" /><h1 className="text-sm md:text-base font-bold font-heading text-foreground whitespace-nowrap">Mapa Local</h1></div>
          <div className="flex items-center justify-end"><span className="text-xs bg-primary/10 text-primary font-medium px-3.5 py-1 rounded-full whitespace-nowrap">{businessesCount} marcados</span></div>
        </div>
      </header>
      <main className="flex-1 relative w-full h-full min-h-0">
        {!loading && (
          <div className="absolute top-4 inset-x-0 z-10 flex flex-col items-center gap-2 px-4 pointer-events-none">
            {categoriesAvailable.length > 0 && (
              <div className="cat-rail pointer-events-auto" role="toolbar" aria-label="Filtrar por categoría">
                {/* Chip "Todos": activo cuando no hay categoría seleccionada */}
                <button
                  onClick={handleReset}
                  aria-pressed={selectedCategory === null}
                  className="cat-chip"
                  style={{ "--c": TODOS_STYLE.color } as CSSProperties}
                  title="Todos"
                >
                  <span className="cat-ico" aria-hidden="true">{TODOS_STYLE.icono}</span>
                  <span className="cat-nombre">Todos</span>
                  <span className="cat-n">{allBusinesses.length}</span>
                </button>
                {categoriesAvailable.map((category) => {
                  const estilo = estiloDeCategoria(category);
                  return (
                    <button
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      aria-pressed={selectedCategory === category}
                      className="cat-chip"
                      style={{ "--c": estilo.color } as CSSProperties}
                      title={category}
                    >
                      <span className="cat-ico" aria-hidden="true">{estilo.icono}</span>
                      <span className="cat-nombre">{category}</span>
                      <span className="cat-n">{conteoPorCategoria[category] ?? 0}</span>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="filter-bar pointer-events-auto">
              <div className="search-box">
                <span aria-hidden="true">🔍</span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Buscar negocio por nombre..."
                  aria-label="Buscar negocio por nombre"
                />
                {searchQuery && (
                  <button className="search-clear" aria-label="Limpiar búsqueda" onClick={() => handleSearchChange("")}>✕</button>
                )}
              </div>
              <div className="seg" role="group" aria-label="Filtrar por distancia">
                <button data-activa={selectedRadius === null} onClick={() => handleRadiusSelect(null)}>Cualquier</button>
                <button data-activa={selectedRadius === 0.5} onClick={() => handleRadiusSelect(0.5)}>&lt; 500 m</button>
                <button data-activa={selectedRadius === 1.0} onClick={() => handleRadiusSelect(1.0)}>&lt; 1 km</button>
              </div>
            </div>
          </div>
        )}
        <div className="w-full h-full z-0">
          {loading ? <MapSkeleton /> : filteredBusinesses.length > 0 ? (<Suspense fallback={<MapSkeleton />}>{isMapReady && <DynamicBusinessMapView businesses={filteredBusinesses} />}</Suspense>) : (<div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"><Store className="mb-4 h-12 w-12 text-muted-foreground" /><h2 className="text-lg font-semibold">No hay negocios en este rango</h2><button onClick={handleReset} className="mt-2 text-xs text-emerald-600 font-bold underline">Restablecer filtros</button></div>)}
        </div>
      </main>

      {/* Nevada navideña sobre toda la app (no intercepta clics) */}
      <SnowOverlay />

      <style jsx global>{`
        /* ===== NIEVE ===== */
        .nieve-capa {
          position: fixed; inset: 0; pointer-events: none; z-index: 50; overflow: hidden;
        }
        .nieve-copo {
          position: absolute; top: -6%; color: #eaf6ff; font-style: normal;
          text-shadow: 0 0 6px rgba(190, 225, 255, .9);
          animation: nieve-caer linear infinite;
        }
        @keyframes nieve-caer {
          0%   { transform: translate(0, -10vh) }
          100% { transform: translate(5vw, 115vh) rotate(300deg) }
        }

        /* ===== RAIL DE CATEGORÍAS (chips de neón con emoji y conteo) ===== */
        .cat-rail {
          display: flex; gap: 8px; overflow-x: auto; max-width: 100%;
          padding: 10px 12px; scrollbar-width: none; scroll-snap-type: x proximity;
          border-radius: 16px;
          background: rgba(14, 17, 24, .82); backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, .07);
          box-shadow: 0 8px 24px rgba(0, 0, 0, .35);
          -webkit-mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 40px), transparent);
          mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 40px), transparent);
        }
        .cat-rail::-webkit-scrollbar { display: none; }
        .cat-chip {
          position: relative; display: flex; align-items: center; justify-content: center;
          width: 40px; height: 40px; padding: 0; flex-shrink: 0;
          border-radius: 999px; border: 1.5px solid #262b36; cursor: pointer;
          font-family: inherit; color: #cbd5e1; font-size: 13px; font-weight: 600;
          white-space: nowrap; scroll-snap-align: start;
          background: radial-gradient(circle at 50% 35%, rgba(255, 255, 255, .10), #171a21 72%);
          box-shadow: 0 0 10px -3px var(--c);
          transition: border-color .2s, color .2s, background .2s, box-shadow .2s, width .2s, padding .2s;
        }
        .cat-chip .cat-ico {
          font-size: 17px; line-height: 1;
          filter: drop-shadow(0 0 3px var(--c)) drop-shadow(0 0 8px var(--c));
        }
        .cat-chip .cat-nombre { display: none; }
        .cat-chip .cat-n {
          position: absolute; top: -6px; right: -6px; padding: 1px 6px;
          background: #0b0d12; border: 1px solid var(--c); border-radius: 999px;
          font-size: 10px; color: var(--c); font-weight: 800;
        }
        .cat-chip[aria-pressed="true"] {
          width: auto; padding: 0 15px; gap: 7px;
          border-color: var(--c); color: var(--c);
          background: rgba(255, 255, 255, .07);
          box-shadow: 0 0 20px -2px var(--c), inset 0 0 12px -6px var(--c);
        }
        .cat-chip[aria-pressed="true"] .cat-nombre { display: inline; }

        /* ===== BARRA: buscador + distancias ===== */
        .filter-bar {
          display: flex; gap: 8px; width: 100%; max-width: 560px;
        }
        .search-box {
          flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px;
          background: rgba(14, 17, 24, .82); backdrop-filter: blur(10px);
          border: 1.5px solid #262b36; border-radius: 12px; padding: 7px 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, .35);
        }
        .search-box input {
          background: none; border: none; outline: none; color: #e5e7eb;
          width: 100%; font-size: 13px; font-family: inherit;
        }
        .search-box input::placeholder { color: #64748b; }
        .search-clear {
          background: none; border: none; color: #94a3b8; font-size: 14px;
          padding: 0 2px; cursor: pointer; font-family: inherit;
        }
        .seg {
          display: flex; overflow: hidden; border-radius: 12px;
          background: rgba(14, 17, 24, .82); backdrop-filter: blur(10px);
          border: 1.5px solid #262b36; box-shadow: 0 8px 24px rgba(0, 0, 0, .35);
        }
        .seg button {
          padding: 7px 11px; font-size: 12px; color: #94a3b8; background: none;
          border: none; white-space: nowrap; font-weight: 600; cursor: pointer; font-family: inherit;
        }
        .seg button + button { border-left: 1px solid #262b36; }
        .seg button[data-activa="true"] { background: #10b981; color: #04211a; font-weight: 800; }

        @media (prefers-reduced-motion: reduce) {
          .nieve-capa { display: none; }
        }
      `}</style>
    </div>
  );
}