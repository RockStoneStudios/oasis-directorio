// 'use client';

// import { useState, useEffect, lazy, Suspense, useCallback, useMemo, memo, CSSProperties } from 'react';
// import { getBusinesses } from "@/actions/getBusinesses";
// import {
//   Store,
//   Utensils,
//   Fish,
//   Pill,
//   BedDouble,
//   Car,
//   ShoppingBag,
//   Wine,
//   Siren,
//   Gift,
//   Tractor,
//   CreditCard,
//   Wrench,
//   Sparkles,
//   GraduationCap,
//   Dumbbell,
//   Coffee,
//   PartyPopper,
//   Disc3,
//   PawPrint,
//   Pizza,
//   Croissant,
//   Stethoscope,
//   Bike,
//   Bus,
//   ShoppingCart,
//   Shirt,
//   Scissors,
//   Hammer,
//   Palette,
//   Search,
//   LucideIcon,
// } from "lucide-react";
// import { ClientBackButton } from "@/components/ui/ClientBackButton";

// const DynamicBusinessMapView = lazy(() =>
//   import("@/components/map/BusinessMapView").then((mod) => ({
//     default: mod.BusinessMapView,
//   }))
// );

// type EstiloCategoria = {
//   Icon: LucideIcon;
//   color: string;
//   priority: number;
//   displayLabel?: string;
// };

// const PALETA: EstiloCategoria[] = [
//   { Icon: ShoppingBag, color: "#ff4ecd", priority: 50 },
//   { Icon: Car, color: "#00f5d4", priority: 50 },
//   { Icon: Wrench, color: "#ffe600", priority: 50 },
//   { Icon: Sparkles, color: "#ff8a00", priority: 50 },
//   { Icon: Gift, color: "#ff5c8a", priority: 50 },
//   { Icon: Tractor, color: "#a3ff12", priority: 50 },
//   { Icon: CreditCard, color: "#38bdf8", priority: 50 },
//   { Icon: GraduationCap, color: "#c084fc", priority: 50 },
//   { Icon: Dumbbell, color: "#39ff14", priority: 50 },
//   { Icon: Coffee, color: "#facc15", priority: 50 },
//   { Icon: PartyPopper, color: "#f472b6", priority: 50 },
//   { Icon: PawPrint, color: "#2dd4bf", priority: 50 },
// ];

// const PALABRAS_CLAVE: [string, EstiloCategoria][] = [
//   // 1. RESTAURANTES / DÓNDE COMER
//   ["donde comer", { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
//   ["restaur",     { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
//   ["comida",      { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
//   ["comer",       { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
//   ["pizza",       { Icon: Pizza, color: "#ff7b00", priority: 1 }],

//   // ALIMENTOS FRESCOS
//   ["aliment",     { Icon: Fish, color: "#2dd4bf", priority: 6 }],
//   ["fresco",      { Icon: Fish, color: "#2dd4bf", priority: 6 }],
//   ["pescad",      { Icon: Fish, color: "#2dd4bf", priority: 6 }],

//   ["cafe",        { Icon: Coffee, color: "#ffd000", priority: 7 }],
//   ["panader",     { Icon: Croissant, color: "#ff9e00", priority: 7 }],
//   ["dulce",       { Icon: Croissant, color: "#ff5c8a", priority: 12 }],
//   ["postre",      { Icon: Croissant, color: "#ff5c8a", priority: 12 }],

//   // 2. LICORERAS / BARES
//   ["licor",       { Icon: Wine, color: "#b56bff", priority: 2, displayLabel: "Licoreras" }],
//   ["bar",         { Icon: Wine, color: "#b56bff", priority: 2 }],
//   ["cantina",     { Icon: Wine, color: "#b56bff", priority: 2 }],

//   // RUMBA / NOCHE & DIVERSIÓN / DISCOTECAS
//   ["noche",       { Icon: Disc3, color: "#ff33cc", priority: 8 }],
//   ["rumba",       { Icon: Disc3, color: "#ff33cc", priority: 8 }],
//   ["discotec",    { Icon: Disc3, color: "#ff33cc", priority: 8 }],
//   ["diversion",   { Icon: Disc3, color: "#ff33cc", priority: 8 }],

//   // 3. HOTELES / HOSPEDAJE / FINCAS
//   ["hotel",       { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
//   ["hospedaje",   { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
//   ["alojam",      { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
//   ["hostal",      { Icon: BedDouble, color: "#38bdf8", priority: 3 }],
//   ["finca",       { Icon: BedDouble, color: "#38bdf8", priority: 3 }],

//   // 4. EMERGENCIA / SALUD / DROGUERÍAS
//   ["emergenc",    { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
//   ["urgenc",      { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
//   ["hospital",    { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
//   ["salud",       { Icon: Pill, color: "#00f59b", priority: 5 }],
//   ["farmac",      { Icon: Pill, color: "#00f59b", priority: 5 }],
//   ["droguer",     { Icon: Pill, color: "#00f59b", priority: 5 }],
//   ["medic",       { Icon: Stethoscope, color: "#00f59b", priority: 5 }],
//   ["clinica",     { Icon: Stethoscope, color: "#00f59b", priority: 5 }],
//   ["odontolog",   { Icon: Stethoscope, color: "#39ff14", priority: 9 }],
//   ["veterinar",   { Icon: PawPrint, color: "#00f5d4", priority: 10 }],

//   // RESTO DE CATEGORÍAS
//   ["arte corp",   { Icon: Palette, color: "#ff4ecd", priority: 14 }],
//   ["tatuaj",      { Icon: Palette, color: "#ff4ecd", priority: 14 }],
//   ["barber",      { Icon: Scissors, color: "#ffe600", priority: 11 }],
//   ["vehicul",     { Icon: Car, color: "#00f5d4", priority: 8 }],
//   ["moto",        { Icon: Bike, color: "#00f5d4", priority: 8 }],
//   ["taller",      { Icon: Wrench, color: "#ffe600", priority: 11 }],
//   ["mecanic",     { Icon: Wrench, color: "#ffe600", priority: 11 }],
//   ["transport",   { Icon: Bus, color: "#38bdf8", priority: 8 }],
//   ["taxi",        { Icon: Car, color: "#ffe600", priority: 8 }],
//   ["compra",      { Icon: ShoppingBag, color: "#ff4ecd", priority: 9 }],
//   ["tienda",      { Icon: ShoppingBag, color: "#ff4ecd", priority: 9 }],
//   ["mercado",     { Icon: ShoppingCart, color: "#ff5c8a", priority: 9 }],
//   ["abarro",      { Icon: ShoppingCart, color: "#ff5c8a", priority: 9 }],
//   ["moda",        { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
//   ["ropa",        { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
//   ["boutique",    { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
//   ["zapater",     { Icon: ShoppingBag, color: "#ff5c8a", priority: 13 }],
//   ["banco",       { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
//   ["financ",      { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
//   ["giro",        { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
//   ["seguro",      { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
//   ["belleza",     { Icon: Sparkles, color: "#ffe600", priority: 11 }],
//   ["peluque",     { Icon: Scissors, color: "#ffe600", priority: 11 }],
//   ["spa",         { Icon: Sparkles, color: "#ffe600", priority: 11 }],
//   ["unas",        { Icon: Sparkles, color: "#ffe600", priority: 11 }],
//   ["regalo",      { Icon: Gift, color: "#ff5c8a", priority: 15 }],
//   ["detalle",     { Icon: Gift, color: "#ff5c8a", priority: 15 }],
//   ["fiesta",      { Icon: PartyPopper, color: "#ff4ecd", priority: 15 }],
//   ["decorac",     { Icon: PartyPopper, color: "#ff4ecd", priority: 15 }],
//   ["agro",        { Icon: Tractor, color: "#a3ff12", priority: 16 }],
//   ["campo",       { Icon: Tractor, color: "#a3ff12", priority: 16 }],
//   ["mascota",     { Icon: PawPrint, color: "#00f5d4", priority: 12 }],
//   ["servicio",    { Icon: Wrench, color: "#00f5d4", priority: 11 }],
//   ["tecnico",     { Icon: Wrench, color: "#00f5d4", priority: 11 }],
//   ["reparac",     { Icon: Wrench, color: "#00f5d4", priority: 11 }],
//   ["ferreter",    { Icon: Hammer, color: "#ffe600", priority: 11 }],
//   ["construc",    { Icon: Hammer, color: "#ffe600", priority: 11 }],
//   ["educac",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
//   ["escuela",     { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
//   ["academ",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
//   ["librer",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
//   ["deporte",     { Icon: Dumbbell, color: "#39ff14", priority: 14 }],
//   ["gimna",       { Icon: Dumbbell, color: "#39ff14", priority: 14 }],
// ];

// const TODOS_STYLE: EstiloCategoria = { Icon: Store, color: "#00ff9d", priority: 0 };

// const normalizeText = (text: string) => {
//   return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
// };

// const estiloDeCategoria = (name: string, indice: number): EstiloCategoria => {
//   const clave = normalizeText(name);
//   for (const [palabra, estilo] of PALABRAS_CLAVE) {
//     if (clave.includes(palabra)) return estilo;
//   }
//   return PALETA[indice % PALETA.length];
// };

// // Coordenadas de los parques principales
// const MUNICIPALITY_COORDS: Record<string, { lat: number; lng: number; label: string }> = {
//   "sopetran": { lat: 6.500962, lng: -75.742505, label: "Sopetrán" },
//   "san jeronimo": { lat: 6.443258, lng: -75.729591, label: "San Jerónimo" },
//   "liborina": { lat: 6.677481, lng: -75.811774, label: "Liborina" },
//   "santa fe de antioquia": { lat: 6.556077, lng: -75.826861, label: "Santa Fe de Antioquia" },
//   "olaya": { lat: 6.627451, lng: -75.778905, label: "Olaya" },
// };

// const DEFAULT_MUNICIPALITY_KEY = "sopetran";
// const DEFAULT_LAT = MUNICIPALITY_COORDS[DEFAULT_MUNICIPALITY_KEY].lat;
// const DEFAULT_LNG = MUNICIPALITY_COORDS[DEFAULT_MUNICIPALITY_KEY].lng;

// const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
//   const R = 6371;
//   const dLat = (lat2 - lat1) * Math.PI / 180;
//   const dLng = (lng2 - lng1) * Math.PI / 180;
//   const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
//     Math.sin(dLng / 2) * Math.sin(dLng / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   return R * c;
// };

// // Detecta qué municipio está más cerca de las coordenadas GPS del usuario
// const detectNearestMunicipality = (lat: number, lng: number): string => {
//   let nearestKey = DEFAULT_MUNICIPALITY_KEY;
//   let minDistance = Infinity;

//   Object.entries(MUNICIPALITY_COORDS).forEach(([key, coords]) => {
//     const dist = calculateDistance(lat, lng, coords.lat, coords.lng);
//     if (dist < minDistance) {
//       minDistance = dist;
//       nearestKey = key;
//     }
//   });

//   return nearestKey;
// };

// // Normaliza alias locales (ej. Llanadas -> Olaya) para comparar municipios
// const normalizeMunicipalityKey = (rawName: string): string => {
//   const norm = normalizeText(rawName);
//   if (norm === "llanadas") return "olaya";
//   return norm;
// };

// const MapSkeleton = () => (
//   <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/50">
//     <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-2" />
//     <p className="text-sm text-muted-foreground animate-pulse">Cargando mapa...</p>
//   </div>
// );

// type Copo = { left: string; size: number; dur: string; delay: string; op: number; sim: string };
// const SIMBOLOS_NIEVE = ["❄", "❅", "❆"];

// const generarNieve = (n: number): Copo[] =>
//   Array.from({ length: n }, (_, i) => ({
//     left: `${Math.random() * 100}vw`,
//     size: 8 + Math.random() * 11,
//     dur: `${9 + Math.random() * 13}s`,
//     delay: `${-Math.random() * 22}s`,
//     op: 0.3 + Math.random() * 0.5,
//     sim: SIMBOLOS_NIEVE[i % SIMBOLOS_NIEVE.length],
//   }));

// const SnowOverlay = memo(function SnowOverlay() {
//   const [copos, setCopos] = useState<Copo[]>([]);
//   useEffect(() => setCopos(generarNieve(24)), []);
//   return (
//     <div aria-hidden className="nieve-capa">
//       {copos.map((c, i) => (
//         <span
//           key={i}
//           className="nieve-copo"
//           style={{ left: c.left, fontSize: c.size, opacity: c.op, animationDuration: c.dur, animationDelay: c.delay }}
//         >
//           {c.sim}
//         </span>
//       ))}
//     </div>
//   );
// });

// export default function MapaClient() {
//   const [allBusinesses, setAllBusinesses] = useState<any[]>([]);
//   const [filteredBusinesses, setFilteredBusinesses] = useState<any[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [selectedRadius, setSelectedRadius] = useState<number | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [isMapReady, setIsMapReady] = useState(false);

//   const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
//   const [hasLocationPermission, setHasLocationPermission] = useState<boolean>(false);
//   const [locationResolved, setLocationResolved] = useState<boolean>(false);
//   const [activeMunicipality, setActiveMunicipality] = useState<string>(DEFAULT_MUNICIPALITY_KEY);

//   // 1. Primero resolvemos la ubicación del usuario antes de cargar el mapa
//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           const coords = {
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//           };
//           setUserLocation(coords);
//           setHasLocationPermission(true);
//           setActiveMunicipality(detectNearestMunicipality(coords.lat, coords.lng));
//           setLocationResolved(true);
//         },
//         () => {
//           console.warn("No se pudo obtener la ubicación, usando Sopetrán por defecto.");
//           setActiveMunicipality(DEFAULT_MUNICIPALITY_KEY);
//           setLocationResolved(true);
//         },
//         { timeout: 6000 }
//       );
//     } else {
//       setLocationResolved(true);
//     }
//   }, []);

//   // 2. Cargamos los negocios y filtramos estrictamente por el municipio detectado
//   useEffect(() => {
//     if (!locationResolved) return;

//     async function fetchMapData() {
//       setLoading(true);
//       try {
//         const { businesses } = await getBusinesses({
//           search: "", category: "", subcategory: "", municipality: "",
//           status: "", sort: "name_asc", hasWhatsapp: false, hasAddress: false,
//           page: 1, pageSize: 200,
//         });

//         const refLat = hasLocationPermission && userLocation
//           ? userLocation.lat
//           : (MUNICIPALITY_COORDS[activeMunicipality]?.lat ?? DEFAULT_LAT);
//         const refLng = hasLocationPermission && userLocation
//           ? userLocation.lng
//           : (MUNICIPALITY_COORDS[activeMunicipality]?.lng ?? DEFAULT_LNG);
//         const isUsingUserLocation = Boolean(hasLocationPermission && userLocation);

//         const municipalityBusinesses = businesses
//           .filter((b: any) => {
//             const munKey = normalizeMunicipalityKey(b.municipality?.name || "");
//             return munKey === activeMunicipality;
//           })
//           .map((b: any) => ({
//             ...b,
//             municipalityName: b.municipality?.name || "",
//             isDistanceFromUser: isUsingUserLocation,
//             address: { lat: b.location?.lat, lng: b.location?.lng },
//             distance: b.location?.lat && b.location?.lng
//               ? calculateDistance(refLat, refLng, b.location.lat, b.location.lng)
//               : Infinity
//           }));

//         setAllBusinesses(municipalityBusinesses);
//         setFilteredBusinesses(municipalityBusinesses);
//         setSelectedCategory(null);
//         setSelectedRadius(null);
//         setSearchQuery("");
//       } catch (error) {
//         console.error("Error cargando negocios:", error);
//       } finally {
//         setLoading(false);
//         setTimeout(() => setIsMapReady(true), 100);
//       }
//     }
//     fetchMapData();
//   }, [locationResolved, hasLocationPermission, userLocation, activeMunicipality]);

//   const applyFilters = useCallback((category: string | null, radius: number | null, query: string) => {
//     let result = [...allBusinesses];
//     if (category) result = result.filter((b) => b.category?.name?.toLowerCase() === category.toLowerCase());
//     if (radius !== null) result = result.filter((b) => b.distance <= radius);
//     const q = query.trim().toLowerCase();
//     if (q) result = result.filter((b) => b.name?.toLowerCase().includes(q));
//     setFilteredBusinesses(result);
//   }, [allBusinesses]);

//   const handleCategorySelect = useCallback((categoryName: string) => {
//     setSelectedCategory(prev => {
//       const next = prev === categoryName ? null : categoryName;
//       applyFilters(next, selectedRadius, searchQuery);
//       return next;
//     });
//   }, [applyFilters, selectedRadius, searchQuery]);

//   const handleRadiusSelect = useCallback((radiusKm: number | null) => {
//     setSelectedRadius(radiusKm);
//     applyFilters(selectedCategory, radiusKm, searchQuery);
//   }, [applyFilters, selectedCategory, searchQuery]);

//   const handleSearchChange = useCallback((value: string) => {
//     setSearchQuery(value);
//     applyFilters(selectedCategory, selectedRadius, value);
//   }, [applyFilters, selectedCategory, selectedRadius]);

//   const handleReset = useCallback(() => {
//     setSelectedCategory(null);
//     setSelectedRadius(null);
//     setSearchQuery("");
//     applyFilters(null, null, "");
//   }, [applyFilters]);

//   // Negocios filtrados por radio y búsqueda (sin filtrar por categoría) para que el contador de cada chip sea exacto
//   const businessesByRadiusAndQuery = useMemo(() => {
//     let result = [...allBusinesses];
//     if (selectedRadius !== null) result = result.filter((b) => b.distance <= selectedRadius);
//     const q = searchQuery.trim().toLowerCase();
//     if (q) result = result.filter((b) => b.name?.toLowerCase().includes(q));
//     return result;
//   }, [allBusinesses, selectedRadius, searchQuery]);

//   const conteoPorCategoria = useMemo(() => {
//     const mapa: Record<string, number> = {};
//     businessesByRadiusAndQuery.forEach((b) => {
//       const cat = b.category?.name;
//       if (cat) mapa[cat] = (mapa[cat] ?? 0) + 1;
//     });
//     return mapa;
//   }, [businessesByRadiusAndQuery]);

//   const categoriesAvailable = useMemo(() => {
//     const unicas = Array.from(new Set(allBusinesses.map((b) => b.category?.name).filter(Boolean))) as string[];
//     return unicas.sort((a, b) => {
//       const prioA = estiloDeCategoria(a, 0).priority;
//       const prioB = estiloDeCategoria(b, 0).priority;
//       if (prioA !== prioB) return prioA - prioB;
//       return (conteoPorCategoria[b] ?? 0) - (conteoPorCategoria[a] ?? 0);
//     });
//   }, [allBusinesses, conteoPorCategoria]);

//   const estilosPorCategoria = useMemo(() => {
//     const mapa = new Map<string, EstiloCategoria>();
//     categoriesAvailable.forEach((cat, i) => mapa.set(cat, estiloDeCategoria(cat, i)));
//     return mapa;
//   }, [categoriesAvailable]);

//   const businessesCount = useMemo(() => filteredBusinesses.length, [filteredBusinesses]);
//   const activeMunicipalityLabel = MUNICIPALITY_COORDS[activeMunicipality]?.label ?? "Sopetrán";

//   const TodosIcon = TODOS_STYLE.Icon;

//   return (
//     <div className="flex flex-col h-screen overflow-hidden bg-background">
//       <header className="border-b border-border/50 bg-background px-4 py-3 shrink-0 z-20">
//         <div className="container mx-auto grid grid-cols-3 items-center w-full">
//           <div className="flex items-center justify-start"><div className="w-10 h-10 shrink-0"><ClientBackButton /></div></div>
//           <div className="flex items-center justify-center gap-2 text-primary">
//             <Store className="h-5 w-5 shrink-0" />
//             <h1 className="text-sm md:text-base font-bold font-heading text-foreground whitespace-nowrap">
//               Mapa · {activeMunicipalityLabel}
//             </h1>
//           </div>
//           <div className="flex items-center justify-end">
//             <span className="text-xs bg-primary/10 text-primary font-medium px-3.5 py-1 rounded-full whitespace-nowrap">
//               {businessesCount} marcados
//             </span>
//           </div>
//         </div>
//       </header>
//       <main className="flex-1 relative w-full h-full min-h-0">
//         {!loading && (
//           <div className="absolute top-4 inset-x-0 z-10 flex flex-col items-center gap-2.5 px-4 pointer-events-none">
//             {categoriesAvailable.length > 0 && (
//               <div className="cat-rail pointer-events-auto" role="toolbar" aria-label="Filtrar por categoría">
//                 <button
//                   onClick={handleReset}
//                   aria-pressed={selectedCategory === null}
//                   className="neu-tile"
//                   style={{ "--c": TODOS_STYLE.color } as CSSProperties}
//                   title="Todos"
//                 >
//                   <span className="neu-badge">{businessesByRadiusAndQuery.length}</span>
//                   <TodosIcon className="neu-ico" strokeWidth={2.25} />
//                   <span className="neu-label">Todos</span>
//                 </button>

//                 {categoriesAvailable.map((category) => {
//                   const estilo = estilosPorCategoria.get(category) ?? PALETA[0];
//                   const { Icon, color, displayLabel } = estilo;
//                   const labelText = displayLabel ?? category;
//                   return (
//                     <button
//                       key={category}
//                       onClick={() => handleCategorySelect(category)}
//                       aria-pressed={selectedCategory === category}
//                       className="neu-tile"
//                       style={{ "--c": color } as CSSProperties}
//                       title={category}
//                     >
//                       <span className="neu-badge">{conteoPorCategoria[category] ?? 0}</span>
//                       <Icon className="neu-ico" strokeWidth={2.25} />
//                       <span className="neu-label">{labelText}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             )}

//             <div className="filter-bar pointer-events-auto">
//               <div className="search-box">
//                 <Search className="w-4 h-4 shrink-0 text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.75)]" />
//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(e) => handleSearchChange(e.target.value)}
//                   placeholder={`Buscar en ${activeMunicipalityLabel}...`}
//                   aria-label="Buscar negocio por nombre"
//                 />
//                 {searchQuery && (
//                   <button className="search-clear" aria-label="Limpiar búsqueda" onClick={() => handleSearchChange("")}>✕</button>
//                 )}
//               </div>
//               <div className="seg" role="group" aria-label="Filtrar por distancia">
//                 <button data-activa={selectedRadius === null} onClick={() => handleRadiusSelect(null)}>Cualquier</button>
//                 <button data-activa={selectedRadius === 0.5} onClick={() => handleRadiusSelect(0.5)}>&lt; 500 m</button>
//                 <button data-activa={selectedRadius === 1.0} onClick={() => handleRadiusSelect(1.0)}>&lt; 1 km</button>
//               </div>
//             </div>
//           </div>
//         )}
//         <div className="w-full h-full z-0">
//           {loading ? <MapSkeleton /> : filteredBusinesses.length > 0 ? (<Suspense fallback={<MapSkeleton />}>{isMapReady && <DynamicBusinessMapView businesses={filteredBusinesses} />}</Suspense>) : (<div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"><Store className="mb-4 h-12 w-12 text-muted-foreground" /><h2 className="text-lg font-semibold">No hay negocios en este rango</h2><button onClick={handleReset} className="mt-2 text-xs text-emerald-500 font-bold underline">Restablecer filtros</button></div>)}
//         </div>
//       </main>

//       <SnowOverlay />

//       <style jsx global>{`
//         /* ===== NIEVE ===== */
//         .nieve-capa {
//           position: fixed; inset: 0; pointer-events: none; z-index: 50; overflow: hidden;
//         }
//         .nieve-copo {
//           position: absolute; top: -6%; color: #eaf6ff; font-style: normal;
//           text-shadow: 0 0 6px rgba(190, 225, 255, .9);
//           animation: nieve-caer linear infinite;
//         }
//         @keyframes nieve-caer {
//           0%   { transform: translate(0, -10vh) }
//           100% { transform: translate(5vw, 115vh) rotate(300deg) }
//         }

//         /* ===== RAIL NEOMÓRFICO OSCURO (Dark Neumorphism + Neón) ===== */
//         .cat-rail {
//           display: flex;
//           gap: 12px;
//           overflow-x: auto;
//           max-width: 100%;
//           padding: 14px 16px;
//           scrollbar-width: none;
//           scroll-snap-type: x proximity;
//           border-radius: 24px;
//           background: #141821;
//           border: 1px solid rgba(255, 255, 255, .05);
//           box-shadow: 0 14px 32px rgba(0, 0, 0, .72),
//                       inset 1px 1px 2px rgba(255, 255, 255, .06);
//         }
//         .cat-rail::-webkit-scrollbar { display: none; }

//         .neu-tile {
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           gap: 5px;
//           width: 72px;
//           height: 70px;
//           padding: 6px 4px;
//           flex-shrink: 0;
//           border-radius: 18px;
//           border: 1px solid rgba(255, 255, 255, .04);
//           cursor: pointer;
//           font-family: inherit;
//           scroll-snap-align: start;
//           background: linear-gradient(145deg, #1b212d, #131720);
//           box-shadow: 6px 6px 12px #0a0d12,
//                       -5px -5px 10px #212837;
//           transition: transform .18s ease, box-shadow .18s ease, background .18s ease, border-color .18s ease;
//         }

//         .neu-tile:hover {
//           transform: translateY(-2px);
//           border-color: color-mix(in srgb, var(--c) 45%, transparent);
//         }

//         .neu-ico {
//           width: 22px;
//           height: 22px;
//           color: var(--c);
//           filter: drop-shadow(0 0 6px var(--c));
//           transition: transform .18s ease, filter .18s ease;
//         }

//         .neu-label {
//           max-width: 64px;
//           font-size: 10px;
//           font-weight: 700;
//           color: var(--c);
//           text-shadow: 0 0 8px color-mix(in srgb, var(--c) 70%, transparent);
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//           line-height: 1.15;
//           transition: text-shadow .18s ease, filter .18s ease;
//         }

//         .neu-badge {
//           position: absolute;
//           top: -5px;
//           right: -5px;
//           min-width: 19px;
//           height: 19px;
//           padding: 0 5px;
//           border-radius: 999px;
//           background: #171c26;
//           border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
//           box-shadow: 3px 3px 6px #090b10,
//                       -2px -2px 5px #222a3a;
//           font-size: 10px;
//           font-weight: 800;
//           color: var(--c);
//           display: grid;
//           place-items: center;
//           transition: box-shadow .18s ease, background .18s ease;
//         }

//         .neu-tile[aria-pressed="true"] {
//           transform: scale(0.97);
//           background: linear-gradient(145deg, #11151d, #191f2b);
//           border-color: color-mix(in srgb, var(--c) 75%, transparent);
//           box-shadow: inset 4px 4px 9px #090b10,
//                       inset -4px -4px 9px #222a3a,
//                       0 0 18px -3px color-mix(in srgb, var(--c) 70%, transparent);
//         }

//         .neu-tile[aria-pressed="true"] .neu-ico {
//           transform: scale(1.1);
//           filter: drop-shadow(0 0 6px var(--c)) drop-shadow(0 0 14px var(--c));
//         }

//         .neu-tile[aria-pressed="true"] .neu-label {
//           font-weight: 800;
//           text-shadow: 0 0 6px var(--c), 0 0 14px var(--c);
//         }

//         .neu-tile[aria-pressed="true"] .neu-badge {
//           background: #10141c;
//           box-shadow: 0 0 10px color-mix(in srgb, var(--c) 65%, transparent);
//         }

//         /* ===== BARRA: buscador + distancias ===== */
//         .filter-bar {
//           display: flex; gap: 8px; width: 100%; max-width: 560px;
//         }
//         .search-box {
//           flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px;
//           border: 1px solid rgba(255, 255, 255, .05); border-radius: 15px; padding: 8px 13px;
//           background: #141821;
//           box-shadow: inset 3px 3px 7px #0a0d12, inset -3px -3px 7px #212837,
//                       0 8px 20px rgba(0, 0, 0, .55);
//         }
//         .search-box input {
//           background: none; border: none; outline: none; color: #f3f4f6;
//           width: 100%; font-size: 13px; font-family: inherit; font-weight: 600;
//         }
//         .search-box input::placeholder { color: #6b7280; font-weight: 500; }
//         .search-clear {
//           background: none; border: none; color: #9ca3af; font-size: 14px;
//           padding: 0 2px; cursor: pointer; font-family: inherit; font-weight: 800;
//         }
//         .seg {
//           display: flex; overflow: hidden; border-radius: 15px;
//           border: 1px solid rgba(255, 255, 255, .05);
//           background: #141821;
//           box-shadow: 0 8px 20px rgba(0, 0, 0, .55);
//           padding: 3px;
//         }
//         .seg button {
//           padding: 6px 11px; font-size: 12px; color: #9ca3af; background: none;
//           border: none; white-space: nowrap; font-weight: 600; cursor: pointer;
//           font-family: inherit; border-radius: 12px;
//           transition: color .18s ease, text-shadow .18s ease, box-shadow .18s ease;
//         }
//         .seg button + button { margin-left: 2px; }
//         .seg button[data-activa="true"] {
//           background: linear-gradient(145deg, #11151d, #191f2b);
//           color: #00ff9d;
//           font-weight: 800;
//           text-shadow: 0 0 8px rgba(0, 255, 157, .75);
//           box-shadow: inset 3px 3px 6px #090b10, inset -3px -3px 6px #222a3a;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .nieve-capa { display: none; }
//         }
//       `}</style>
//     </div>
//   );
// }
'use client';

import { useState, useEffect, lazy, Suspense, useCallback, useMemo, memo, CSSProperties } from 'react';
import { getBusinesses } from "@/actions/getBusinesses";
import {
  Store,
  Utensils,
  Fish,
  Pill,
  BedDouble,
  Car,
  ShoppingBag,
  Wine,
  Siren,
  Gift,
  Tractor,
  CreditCard,
  Wrench,
  Sparkles,
  GraduationCap,
  Dumbbell,
  Coffee,
  PartyPopper,
  Disc3,
  PawPrint,
  Pizza,
  Croissant,
  Stethoscope,
  Bike,
  Bus,
  ShoppingCart,
  Shirt,
  Scissors,
  Hammer,
  Palette,
  Search,
  LucideIcon,
} from "lucide-react";
import { ClientBackButton } from "@/components/ui/ClientBackButton";

const DynamicBusinessMapView = lazy(() =>
  import("@/components/map/BusinessMapView").then((mod) => ({
    default: mod.BusinessMapView,
  }))
);

type EstiloCategoria = {
  Icon: LucideIcon;
  color: string;
  priority: number;
  displayLabel?: string;
};

const PALETA: EstiloCategoria[] = [
  { Icon: ShoppingBag, color: "#ff4ecd", priority: 50 },
  { Icon: Car, color: "#00f5d4", priority: 50 },
  { Icon: Wrench, color: "#ffe600", priority: 50 },
  { Icon: Sparkles, color: "#ff8a00", priority: 50 },
  { Icon: Gift, color: "#ff5c8a", priority: 50 },
  { Icon: Tractor, color: "#a3ff12", priority: 50 },
  { Icon: CreditCard, color: "#38bdf8", priority: 50 },
  { Icon: GraduationCap, color: "#c084fc", priority: 50 },
  { Icon: Dumbbell, color: "#39ff14", priority: 50 },
  { Icon: Coffee, color: "#facc15", priority: 50 },
  { Icon: PartyPopper, color: "#f472b6", priority: 50 },
  { Icon: PawPrint, color: "#2dd4bf", priority: 50 },
];

const PALABRAS_CLAVE: [string, EstiloCategoria][] = [
  // 1. RESTAURANTES / DÓNDE COMER
  ["donde comer", { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
  ["restaur",     { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
  ["comida",      { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
  ["comer",       { Icon: Utensils, color: "#ff9e00", priority: 1, displayLabel: "Restaurantes" }],
  ["pizza",       { Icon: Pizza, color: "#ff7b00", priority: 1 }],

  // ALIMENTOS FRESCOS
  ["aliment",     { Icon: Fish, color: "#2dd4bf", priority: 6 }],
  ["fresco",      { Icon: Fish, color: "#2dd4bf", priority: 6 }],
  ["pescad",      { Icon: Fish, color: "#2dd4bf", priority: 6 }],

  ["cafe",        { Icon: Coffee, color: "#ffd000", priority: 7 }],
  ["panader",     { Icon: Croissant, color: "#ff9e00", priority: 7 }],
  ["dulce",       { Icon: Croissant, color: "#ff5c8a", priority: 12 }],
  ["postre",      { Icon: Croissant, color: "#ff5c8a", priority: 12 }],

  // 2. LICORERAS / BARES
  ["licor",       { Icon: Wine, color: "#b56bff", priority: 2, displayLabel: "Licoreras" }],
  ["bar",         { Icon: Wine, color: "#b56bff", priority: 2 }],
  ["cantina",     { Icon: Wine, color: "#b56bff", priority: 2 }],

  // RUMBA / NOCHE & DIVERSIÓN / DISCOTECAS
  ["noche",       { Icon: Disc3, color: "#ff33cc", priority: 8 }],
  ["rumba",       { Icon: Disc3, color: "#ff33cc", priority: 8 }],
  ["discotec",    { Icon: Disc3, color: "#ff33cc", priority: 8 }],
  ["diversion",   { Icon: Disc3, color: "#ff33cc", priority: 8 }],

  // 3. HOTELES / HOSPEDAJE / FINCAS
  ["hotel",       { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
  ["hospedaje",   { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
  ["alojam",      { Icon: BedDouble, color: "#38bdf8", priority: 3, displayLabel: "Hoteles" }],
  ["hostal",      { Icon: BedDouble, color: "#38bdf8", priority: 3 }],
  ["finca",       { Icon: BedDouble, color: "#38bdf8", priority: 3 }],

  // 4. EMERGENCIA / SALUD / DROGUERÍAS
  ["emergenc",    { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
  ["urgenc",      { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
  ["hospital",    { Icon: Siren, color: "#ff3b5c", priority: 4, displayLabel: "Emergencia" }],
  ["salud",       { Icon: Pill, color: "#00f59b", priority: 5 }],
  ["farmac",      { Icon: Pill, color: "#00f59b", priority: 5 }],
  ["droguer",     { Icon: Pill, color: "#00f59b", priority: 5 }],
  ["medic",       { Icon: Stethoscope, color: "#00f59b", priority: 5 }],
  ["clinica",     { Icon: Stethoscope, color: "#00f59b", priority: 5 }],
  ["odontolog",   { Icon: Stethoscope, color: "#39ff14", priority: 9 }],
  ["veterinar",   { Icon: PawPrint, color: "#00f5d4", priority: 10 }],

  // RESTO DE CATEGORÍAS
  ["arte corp",   { Icon: Palette, color: "#ff4ecd", priority: 14 }],
  ["tatuaj",      { Icon: Palette, color: "#ff4ecd", priority: 14 }],
  ["barber",      { Icon: Scissors, color: "#ffe600", priority: 11 }],
  ["vehicul",     { Icon: Car, color: "#00f5d4", priority: 8 }],
  ["moto",        { Icon: Bike, color: "#00f5d4", priority: 8 }],
  ["taller",      { Icon: Wrench, color: "#ffe600", priority: 11 }],
  ["mecanic",     { Icon: Wrench, color: "#ffe600", priority: 11 }],
  ["transport",   { Icon: Bus, color: "#38bdf8", priority: 8 }],
  ["taxi",        { Icon: Car, color: "#ffe600", priority: 8 }],
  ["compra",      { Icon: ShoppingBag, color: "#ff4ecd", priority: 9 }],
  ["tienda",      { Icon: ShoppingBag, color: "#ff4ecd", priority: 9 }],
  ["mercado",     { Icon: ShoppingCart, color: "#ff5c8a", priority: 9 }],
  ["abarro",      { Icon: ShoppingCart, color: "#ff5c8a", priority: 9 }],
  ["moda",        { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
  ["ropa",        { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
  ["boutique",    { Icon: Shirt, color: "#ff4ecd", priority: 13 }],
  ["zapater",     { Icon: ShoppingBag, color: "#ff5c8a", priority: 13 }],
  ["banco",       { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
  ["financ",      { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
  ["giro",        { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
  ["seguro",      { Icon: CreditCard, color: "#38bdf8", priority: 10 }],
  ["belleza",     { Icon: Sparkles, color: "#ffe600", priority: 11 }],
  ["peluque",     { Icon: Scissors, color: "#ffe600", priority: 11 }],
  ["spa",         { Icon: Sparkles, color: "#ffe600", priority: 11 }],
  ["unas",        { Icon: Sparkles, color: "#ffe600", priority: 11 }],
  ["regalo",      { Icon: Gift, color: "#ff5c8a", priority: 15 }],
  ["detalle",     { Icon: Gift, color: "#ff5c8a", priority: 15 }],
  ["fiesta",      { Icon: PartyPopper, color: "#ff4ecd", priority: 15 }],
  ["decorac",     { Icon: PartyPopper, color: "#ff4ecd", priority: 15 }],
  ["agro",        { Icon: Tractor, color: "#a3ff12", priority: 16 }],
  ["campo",       { Icon: Tractor, color: "#a3ff12", priority: 16 }],
  ["mascota",     { Icon: PawPrint, color: "#00f5d4", priority: 12 }],
  ["servicio",    { Icon: Wrench, color: "#00f5d4", priority: 11 }],
  ["tecnico",     { Icon: Wrench, color: "#00f5d4", priority: 11 }],
  ["reparac",     { Icon: Wrench, color: "#00f5d4", priority: 11 }],
  ["ferreter",    { Icon: Hammer, color: "#ffe600", priority: 11 }],
  ["construc",    { Icon: Hammer, color: "#ffe600", priority: 11 }],
  ["educac",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
  ["escuela",     { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
  ["academ",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
  ["librer",      { Icon: GraduationCap, color: "#c084fc", priority: 17 }],
  ["deporte",     { Icon: Dumbbell, color: "#39ff14", priority: 14 }],
  ["gimna",       { Icon: Dumbbell, color: "#39ff14", priority: 14 }],
];

const TODOS_STYLE: EstiloCategoria = { Icon: Store, color: "#00ff9d", priority: 0 };

const normalizeText = (text: string) => {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
};

const estiloDeCategoria = (name: string, indice: number): EstiloCategoria => {
  const clave = normalizeText(name);
  for (const [palabra, estilo] of PALABRAS_CLAVE) {
    if (clave.includes(palabra)) return estilo;
  }
  return PALETA[indice % PALETA.length];
};

// Coordenadas de los parques principales
const MUNICIPALITY_COORDS: Record<string, { lat: number; lng: number; label: string }> = {
  "sopetran": { lat: 6.500962, lng: -75.742505, label: "Sopetrán" },
  "san jeronimo": { lat: 6.443258, lng: -75.729591, label: "San Jerónimo" },
  "liborina": { lat: 6.677481, lng: -75.811774, label: "Liborina" },
  "santa fe de antioquia": { lat: 6.556077, lng: -75.826861, label: "Santa Fe de Antioquia" },
  "olaya": { lat: 6.627451, lng: -75.778905, label: "Olaya" },
};

const DEFAULT_MUNICIPALITY_KEY = "sopetran";
const DEFAULT_LAT = MUNICIPALITY_COORDS[DEFAULT_MUNICIPALITY_KEY].lat;
const DEFAULT_LNG = MUNICIPALITY_COORDS[DEFAULT_MUNICIPALITY_KEY].lng;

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

// Detecta qué municipio está más cerca de las coordenadas GPS del usuario
const detectNearestMunicipality = (lat: number, lng: number): string => {
  let nearestKey = DEFAULT_MUNICIPALITY_KEY;
  let minDistance = Infinity;

  Object.entries(MUNICIPALITY_COORDS).forEach(([key, coords]) => {
    const dist = calculateDistance(lat, lng, coords.lat, coords.lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearestKey = key;
    }
  });

  return nearestKey;
};

const MapSkeleton = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/50">
    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-2" />
    <p className="text-sm text-muted-foreground animate-pulse">Cargando mapa...</p>
  </div>
);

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

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [hasLocationPermission, setHasLocationPermission] = useState<boolean>(false);
  const [locationResolved, setLocationResolved] = useState<boolean>(false);
  const [nearestMunicipality, setNearestMunicipality] = useState<string>(DEFAULT_MUNICIPALITY_KEY);

  // 1. Resolvemos la ubicación del usuario para calcular distancias y etiquetas
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(coords);
          setHasLocationPermission(true);
          setNearestMunicipality(detectNearestMunicipality(coords.lat, coords.lng));
          setLocationResolved(true);
        },
        () => {
          console.warn("No se pudo obtener la ubicación, usando coordenadas por defecto.");
          setNearestMunicipality(DEFAULT_MUNICIPALITY_KEY);
          setLocationResolved(true);
        },
        { timeout: 6000 }
      );
    } else {
      setLocationResolved(true);
    }
  }, []);

  // 2. Cargamos TODOS los negocios de todos los municipios para mostrarlos en el mapa
  useEffect(() => {
    if (!locationResolved) return;

    async function fetchMapData() {
      setLoading(true);
      try {
        const { businesses } = await getBusinesses({
          search: "", category: "", subcategory: "", municipality: "",
          status: "", sort: "name_asc", hasWhatsapp: false, hasAddress: false,
          page: 1, pageSize: 1000,
        });

        const refLat = hasLocationPermission && userLocation
          ? userLocation.lat
          : (MUNICIPALITY_COORDS[nearestMunicipality]?.lat ?? DEFAULT_LAT);
        const refLng = hasLocationPermission && userLocation
          ? userLocation.lng
          : (MUNICIPALITY_COORDS[nearestMunicipality]?.lng ?? DEFAULT_LNG);
        const isUsingUserLocation = Boolean(hasLocationPermission && userLocation);

        const mappedBusinesses = businesses.map((b: any) => ({
          ...b,
          municipalityName: b.municipality?.name || "",
          isDistanceFromUser: isUsingUserLocation,
          address: { lat: b.location?.lat, lng: b.location?.lng },
          distance: b.location?.lat && b.location?.lng
            ? calculateDistance(refLat, refLng, b.location.lat, b.location.lng)
            : Infinity
        }));

        setAllBusinesses(mappedBusinesses);
        setFilteredBusinesses(mappedBusinesses);
        setSelectedCategory(null);
        setSelectedRadius(null);
        setSearchQuery("");
      } catch (error) {
        console.error("Error cargando negocios:", error);
      } finally {
        setLoading(false);
        setTimeout(() => setIsMapReady(true), 100);
      }
    }
    fetchMapData();
  }, [locationResolved, hasLocationPermission, userLocation, nearestMunicipality]);

  const applyFilters = useCallback((category: string | null, radius: number | null, query: string) => {
    let result = [...allBusinesses];
    if (category) result = result.filter((b) => b.category?.name?.toLowerCase() === category.toLowerCase());
    if (radius !== null) result = result.filter((b) => b.distance <= radius);
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (b) =>
          b.name?.toLowerCase().includes(q) ||
          b.municipalityName?.toLowerCase().includes(q)
      );
    }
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

  // Negocios filtrados por radio y búsqueda (sin filtrar por categoría) para que el contador de cada chip sea exacto
  const businessesByRadiusAndQuery = useMemo(() => {
    let result = [...allBusinesses];
    if (selectedRadius !== null) result = result.filter((b) => b.distance <= selectedRadius);
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (b) =>
          b.name?.toLowerCase().includes(q) ||
          b.municipalityName?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [allBusinesses, selectedRadius, searchQuery]);

  const conteoPorCategoria = useMemo(() => {
    const mapa: Record<string, number> = {};
    businessesByRadiusAndQuery.forEach((b) => {
      const cat = b.category?.name;
      if (cat) mapa[cat] = (mapa[cat] ?? 0) + 1;
    });
    return mapa;
  }, [businessesByRadiusAndQuery]);

  const categoriesAvailable = useMemo(() => {
    const unicas = Array.from(new Set(allBusinesses.map((b) => b.category?.name).filter(Boolean))) as string[];
    return unicas.sort((a, b) => {
      const prioA = estiloDeCategoria(a, 0).priority;
      const prioB = estiloDeCategoria(b, 0).priority;
      if (prioA !== prioB) return prioA - prioB;
      return (conteoPorCategoria[b] ?? 0) - (conteoPorCategoria[a] ?? 0);
    });
  }, [allBusinesses, conteoPorCategoria]);

  const estilosPorCategoria = useMemo(() => {
    const mapa = new Map<string, EstiloCategoria>();
    categoriesAvailable.forEach((cat, i) => mapa.set(cat, estiloDeCategoria(cat, i)));
    return mapa;
  }, [categoriesAvailable]);

  const businessesCount = useMemo(() => filteredBusinesses.length, [filteredBusinesses]);
  const headerTitle = hasLocationPermission
    ? `Mapa · ${MUNICIPALITY_COORDS[nearestMunicipality]?.label ?? "Occidente"}`
    : "Mapa · Occidente Antioqueño";

  const TodosIcon = TODOS_STYLE.Icon;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="border-b border-border/50 bg-background px-4 py-3 shrink-0 z-20">
        <div className="container mx-auto grid grid-cols-3 items-center w-full">
          <div className="flex items-center justify-start"><div className="w-10 h-10 shrink-0"><ClientBackButton /></div></div>
          <div className="flex items-center justify-center gap-2 text-primary">
            <Store className="h-5 w-5 shrink-0" />
            <h1 className="text-sm md:text-base font-bold font-heading text-foreground whitespace-nowrap">
              {headerTitle}
            </h1>
          </div>
          <div className="flex items-center justify-end">
            <span className="text-xs bg-primary/10 text-primary font-medium px-3.5 py-1 rounded-full whitespace-nowrap">
              {businessesCount} marcados
            </span>
          </div>
        </div>
      </header>
      <main className="flex-1 relative w-full h-full min-h-0">
        {!loading && (
          <div className="absolute top-4 inset-x-0 z-10 flex flex-col items-center gap-2.5 px-4 pointer-events-none">
            {categoriesAvailable.length > 0 && (
              <div className="cat-rail pointer-events-auto" role="toolbar" aria-label="Filtrar por categoría">
                <button
                  onClick={handleReset}
                  aria-pressed={selectedCategory === null}
                  className="neu-tile"
                  style={{ "--c": TODOS_STYLE.color } as CSSProperties}
                  title="Todos"
                >
                  <span className="neu-badge">{businessesByRadiusAndQuery.length}</span>
                  <TodosIcon className="neu-ico" strokeWidth={2.25} />
                  <span className="neu-label">Todos</span>
                </button>

                {categoriesAvailable.map((category) => {
                  const estilo = estilosPorCategoria.get(category) ?? PALETA[0];
                  const { Icon, color, displayLabel } = estilo;
                  const labelText = displayLabel ?? category;
                  return (
                    <button
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      aria-pressed={selectedCategory === category}
                      className="neu-tile"
                      style={{ "--c": color } as CSSProperties}
                      title={category}
                    >
                      <span className="neu-badge">{conteoPorCategoria[category] ?? 0}</span>
                      <Icon className="neu-ico" strokeWidth={2.25} />
                      <span className="neu-label">{labelText}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="filter-bar pointer-events-auto">
              <div className="search-box">
                <Search className="w-4 h-4 shrink-0 text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.75)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Buscar negocio o municipio..."
                  aria-label="Buscar negocio o municipio"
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
          {loading ? <MapSkeleton /> : filteredBusinesses.length > 0 ? (<Suspense fallback={<MapSkeleton />}>{isMapReady && <DynamicBusinessMapView businesses={filteredBusinesses} />}</Suspense>) : (<div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"><Store className="mb-4 h-12 w-12 text-muted-foreground" /><h2 className="text-lg font-semibold">No hay negocios en este rango</h2><button onClick={handleReset} className="mt-2 text-xs text-emerald-500 font-bold underline">Restablecer filtros</button></div>)}
        </div>
      </main>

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

        /* ===== RAIL NEOMÓRFICO OSCURO (Dark Neumorphism + Neón) ===== */
        .cat-rail {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          max-width: 100%;
          padding: 14px 16px;
          scrollbar-width: none;
          scroll-snap-type: x proximity;
          border-radius: 24px;
          background: #141821;
          border: 1px solid rgba(255, 255, 255, .05);
          box-shadow: 0 14px 32px rgba(0, 0, 0, .72),
                      inset 1px 1px 2px rgba(255, 255, 255, .06);
        }
        .cat-rail::-webkit-scrollbar { display: none; }

        .neu-tile {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: 72px;
          height: 70px;
          padding: 6px 4px;
          flex-shrink: 0;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, .04);
          cursor: pointer;
          font-family: inherit;
          scroll-snap-align: start;
          background: linear-gradient(145deg, #1b212d, #131720);
          box-shadow: 6px 6px 12px #0a0d12,
                      -5px -5px 10px #212837;
          transition: transform .18s ease, box-shadow .18s ease, background .18s ease, border-color .18s ease;
        }

        .neu-tile:hover {
          transform: translateY(-2px);
          border-color: color-mix(in srgb, var(--c) 45%, transparent);
        }

        .neu-ico {
          width: 22px;
          height: 22px;
          color: var(--c);
          filter: drop-shadow(0 0 6px var(--c));
          transition: transform .18s ease, filter .18s ease;
        }

        .neu-label {
          max-width: 64px;
          font-size: 10px;
          font-weight: 700;
          color: var(--c);
          text-shadow: 0 0 8px color-mix(in srgb, var(--c) 70%, transparent);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.15;
          transition: text-shadow .18s ease, filter .18s ease;
        }

        .neu-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          min-width: 19px;
          height: 19px;
          padding: 0 5px;
          border-radius: 999px;
          background: #171c26;
          border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
          box-shadow: 3px 3px 6px #090b10,
                      -2px -2px 5px #222a3a;
          font-size: 10px;
          font-weight: 800;
          color: var(--c);
          display: grid;
          place-items: center;
          transition: box-shadow .18s ease, background .18s ease;
        }

        .neu-tile[aria-pressed="true"] {
          transform: scale(0.97);
          background: linear-gradient(145deg, #11151d, #191f2b);
          border-color: color-mix(in srgb, var(--c) 75%, transparent);
          box-shadow: inset 4px 4px 9px #090b10,
                      inset -4px -4px 9px #222a3a,
                      0 0 18px -3px color-mix(in srgb, var(--c) 70%, transparent);
        }

        .neu-tile[aria-pressed="true"] .neu-ico {
          transform: scale(1.1);
          filter: drop-shadow(0 0 6px var(--c)) drop-shadow(0 0 14px var(--c));
        }

        .neu-tile[aria-pressed="true"] .neu-label {
          font-weight: 800;
          text-shadow: 0 0 6px var(--c), 0 0 14px var(--c);
        }

        .neu-tile[aria-pressed="true"] .neu-badge {
          background: #10141c;
          box-shadow: 0 0 10px color-mix(in srgb, var(--c) 65%, transparent);
        }

        /* ===== BARRA: buscador + distancias ===== */
        .filter-bar {
          display: flex; gap: 8px; width: 100%; max-width: 560px;
        }
        .search-box {
          flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px;
          border: 1px solid rgba(255, 255, 255, .05); border-radius: 15px; padding: 8px 13px;
          background: #141821;
          box-shadow: inset 3px 3px 7px #0a0d12, inset -3px -3px 7px #212837,
                      0 8px 20px rgba(0, 0, 0, .55);
        }
        .search-box input {
          background: none; border: none; outline: none; color: #f3f4f6;
          width: 100%; font-size: 13px; font-family: inherit; font-weight: 600;
        }
        .search-box input::placeholder { color: #6b7280; font-weight: 500; }
        .search-clear {
          background: none; border: none; color: #9ca3af; font-size: 14px;
          padding: 0 2px; cursor: pointer; font-family: inherit; font-weight: 800;
        }
        .seg {
          display: flex; overflow: hidden; border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .05);
          background: #141821;
          box-shadow: 0 8px 20px rgba(0, 0, 0, .55);
          padding: 3px;
        }
        .seg button {
          padding: 6px 11px; font-size: 12px; color: #9ca3af; background: none;
          border: none; white-space: nowrap; font-weight: 600; cursor: pointer;
          font-family: inherit; border-radius: 12px;
          transition: color .18s ease, text-shadow .18s ease, box-shadow .18s ease;
        }
        .seg button + button { margin-left: 2px; }
        .seg button[data-activa="true"] {
          background: linear-gradient(145deg, #11151d, #191f2b);
          color: #00ff9d;
          font-weight: 800;
          text-shadow: 0 0 8px rgba(0, 255, 157, .75);
          box-shadow: inset 3px 3px 6px #090b10, inset -3px -3px 6px #222a3a;
        }

        @media (prefers-reduced-motion: reduce) {
          .nieve-capa { display: none; }
        }
      `}</style>
    </div>
  );
}