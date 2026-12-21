// "use client";

// import { MapPin } from "lucide-react";
// import Link from "next/link";
// import { useEffect, useMemo, useRef, useState, useCallback } from "react";
// import Map, { Marker, NavigationControl, Popup, Layer } from "react-map-gl/mapbox";
// import "mapbox-gl/dist/mapbox-gl.css";
// import { useTheme } from "next-themes";
// import { RatingStars } from "@/components/RatingStars";
// import { formatAddress, getBusinessHref } from "@/lib/formatBusinessData";
// import { normalizeColombiaMapPoint, type LatLng } from "@/lib/mapCoordinates";
// import type { BusinessCardData } from "@/types/business";
// import { formatDistance } from "@/lib/utils-geo/distance";
// import { urlFor } from "@/lib/sanity/image";

// interface BusinessWithPoint {
//   business: BusinessCardData & { distance?: number; marker?: any; slug?: any; municipalityName?: string; isDistanceFromUser?: boolean };
//   point: LatLng;
// }

// // Actualizamos las coordenadas de los parques para que coincidan con las de MapaClient
// const PARQUES: Record<string, { lat: number; lng: number }> = {
//   sopetran: { lat: 6.500962, lng: -75.742505 },
//   san_jeronimo: { lat: 6.443258, lng: -75.729591 },
//   santa_fe: { lat: 6.556077, lng: -75.826861 },
//   olaya: { lat: 6.627451, lng: -75.778905 },
//   liborina: { lat: 6.677481, lng: -75.811774 },
// };

// export function BusinessMapView({ businesses, className }: { businesses: any[], className?: string }) {
//   const [selectedBusiness, setSelectedBusiness] = useState<BusinessWithPoint | null>(null);
//   const [userLocation, setUserLocation] = useState<LatLng | null>(null);
//   const mapRef = useRef<any>(null);
//   const { resolvedTheme } = useTheme();

//   const currentMapStyle = resolvedTheme === "dark"
//     ? "mapbox://styles/mapbox/dark-v11"
//     : "mapbox://styles/mapbox/light-v11";

//   const businessesWithPoints = useMemo(() =>
//     businesses
//       .map((business) => ({
//         business,
//         point: normalizeColombiaMapPoint(business.location),
//       }))
//       .filter((item): item is BusinessWithPoint => item.point !== null),
//     [businesses]
//   );

//   // --- LEER UBICACIÓN ---
//   useEffect(() => {
//     if (!navigator.geolocation) return;
//     navigator.geolocation.getCurrentPosition(
//       (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
//       () => {},
//       { enableHighAccuracy: false }
//     );
//   }, []);

//   // --- ENTRADA CINEMATOGRÁFICA ---
//   const doCinematicFly = useCallback(() => {
//     if (!mapRef.current) return;
//     const map = mapRef.current.getMap();
//     if (!map) return;

//     let center = PARQUES.sopetran;

//     if (userLocation) {
//       let minDist = Infinity;
//       for (const key in PARQUES) {
//         const p = PARQUES[key];
//         const d = Math.hypot(p.lat - userLocation.lat, p.lng - userLocation.lng);
        
//         if (d < minDist) {
//           minDist = d;
//           center = p;
//         }
//       }
//     }

//     map.flyTo({
//       center: [center.lng, center.lat],
//       zoom: 16,
//       pitch: 61, 
//       bearing: -15, 
//       duration: 2700,
//       essential: true,
//     });
//   }, [userLocation]);

//   useEffect(() => {
//     const t = setTimeout(() => doCinematicFly(), 600);
//     return () => clearTimeout(t);
//   }, [doCinematicFly]);

//   return (
//     <div className={className ?? "h-150 w-full overflow-hidden rounded-2xl border border-border"}>
//       <Map
//         ref={mapRef}
//         mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
//         minZoom={8}
//         initialViewState={{
//           longitude: -75.742505,
//           latitude: 6.500962,
//           zoom: 14,
//           pitch: 25,
//           bearing: -20,
//         }}
//         style={{ width: "100%", height: "100%" }}
//         mapStyle={currentMapStyle}
//         terrain={{ source: 'mapbox-dem', exaggeration: 1.5 }}
//       >
//         <NavigationControl position="top-right" />

//         <Layer
//           id="3d-buildings"
//           source="composite"
//           source-layer="building"
//           filter={['==', 'extrude', 'true']}
//           type="fill-extrusion"
//           paint={{
//             'fill-extrusion-color': resolvedTheme === "dark" ? "#ffffff" : "#aaa",
//             'fill-extrusion-height': ['get', 'height'],
//             'fill-extrusion-base': ['get', 'min_height'],
//             'fill-extrusion-opacity': resolvedTheme === "dark" ? 0.7 : 0.5
//           }}
//         />

//         {businessesWithPoints.map((item) => {
//           let iconUrl: string | null = null;
          
//           try {
//             const icon2d = item.business.marker?.icon2d;
//             if (icon2d) {
//               // Siempre intentamos usar urlFor primero para optimizar desde el CDN de Sanity
//               iconUrl = urlFor(icon2d)
//                 .width(120)
//                 .height(120)
//                 .fit("max")
//                 .auto("format")
//                 .quality(80)
//                 .url();
//             }
//           } catch {
//             // Fallback: si no es un asset de Sanity o urlFor falla, usamos la URL cruda con parámetros de optimización
//             const rawUrl = item.business.marker?.icon2d?.asset?.url;
//             if (rawUrl) {
//               const separator = rawUrl.includes("?") ? "&" : "?";
//               iconUrl = `${rawUrl}${separator}w=120&h=120&fit=max&auto=format&q=80`;
//             }
//           }

//           const scale = item.business.marker?.scale || 1;

//           return (
//             <Marker
//               key={item.business._id}
//               longitude={item.point.lng}
//               latitude={item.point.lat}
//               anchor="bottom"
//               onClick={(e) => {
//                 e.originalEvent?.stopPropagation();
//                 setSelectedBusiness(item);
//               }}
//             >
//               <div
//                 className="group cursor-pointer flex flex-col items-center hover:z-50 transition-transform duration-300 hover:scale-[1.3] animate-[float_3s_ease-in-out_infinite]"
//                 style={{ animationDelay: `${Math.random() * 3}s`, transform: `scale(${scale * 1.04})` }}
//               >
//                 {iconUrl ? (
//                   <img
//                     src={iconUrl}
//                     alt={item.business.name}
//                     width={120}
//                     height={120}
//                     className="w-11 h-11 object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.7)]"
//                     loading="lazy"
//                   />
//                 ) : (
//                   <div className="w-10 h-10 rounded-full bg-[#e07a5f] border-2 border-white shadow-xl flex items-center justify-center text-white font-black text-sm">
//                     {item.business.name?.[0]?.toUpperCase()}
//                   </div>
//                 )}
//                 <div className="w-4 h-1 bg-black/40 rounded-full blur- mt-" />
//               </div>
//             </Marker>
//           );
//         })}

//         {selectedBusiness && (
//           <Popup
//             longitude={selectedBusiness.point.lng}
//             latitude={selectedBusiness.point.lat}
//             anchor="bottom"
//             onClose={() => setSelectedBusiness(null)}
//             closeButton={false}
//             offset={25}
//           >
//             <Link href={getBusinessHref(selectedBusiness.business)} className="block p-1 min-w-">
//               <h3 className="text-sm font-bold text-slate-900">{selectedBusiness.business.name}</h3>
//               <RatingStars rating={selectedBusiness.business.rating} />
              
//               {/* 👇 AQUÍ ESTÁ LA CORRECCIÓN DEL TEXTO 👇 */}
//               {selectedBusiness.business.distance !== undefined && (
//                 <p className="mt-1 text- text-emerald-600 font-bold flex items-center gap-1">
//                   <MapPin className="h-3 w-3" /> 
//                   {formatDistance(selectedBusiness.business.distance)}{" "}
//                   {selectedBusiness.business.isDistanceFromUser 
//                     ? "de ti" 
//                     : selectedBusiness.business.municipalityName 
//                       ? `del parque de ${selectedBusiness.business.municipalityName}` 
//                       : "del parque"}
//                 </p>
//               )}
//               {/* 👆 FIN DE LA CORRECCIÓN 👆 */}

//               <p className="mt-0.5 text- text-slate-500">{formatAddress(selectedBusiness.business.address)}</p>
//             </Link>
//           </Popup>
//         )}
//       </Map>

//       <style jsx global>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px) }
//           50% { transform: translateY(-8px) }
//         }
//       `}</style>
//     </div>
//   );
// }
"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Map, { Marker, NavigationControl, Popup, Layer } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { useTheme } from "next-themes";
import { RatingStars } from "@/components/RatingStars";
import { formatAddress, getBusinessHref } from "@/lib/formatBusinessData";
import { normalizeColombiaMapPoint, type LatLng } from "@/lib/mapCoordinates";
import type { BusinessCardData } from "@/types/business";
import { formatDistance } from "@/lib/utils-geo/distance";
import { urlFor } from "@/lib/sanity/image";

interface BusinessWithPoint {
  business: BusinessCardData & {
    distance?: number;
    marker?: any;
    slug?: any;
    municipalityName?: string;
    isDistanceFromUser?: boolean;
  };
  point: LatLng;
}

// Coordenadas de los parques
const PARQUES: Record<string, { lat: number; lng: number }> = {
  sopetran: { lat: 6.500962, lng: -75.742505 },
  san_jeronimo: { lat: 6.443258, lng: -75.729591 },
  santa_fe: { lat: 6.556077, lng: -75.826861 },
  olaya: { lat: 6.627451, lng: -75.778905 },
  liborina: { lat: 6.677481, lng: -75.811774 },
};

export function BusinessMapView({
  businesses,
  className,
}: {
  businesses: any[];
  className?: string;
}) {
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessWithPoint | null>(null);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const mapRef = useRef<any>(null);
  const { resolvedTheme } = useTheme();

  // Detectar móvil para aligerar el mapa (terrain, 3D, flyTo)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const currentMapStyle =
    resolvedTheme === "dark"
      ? "mapbox://styles/mapbox/dark-v11"
      : "mapbox://styles/mapbox/light-v11";

  const businessesWithPoints = useMemo(
    () =>
      businesses
        .map((business) => ({
          business,
          point: normalizeColombiaMapPoint(business.location),
        }))
        .filter((item): item is BusinessWithPoint => item.point !== null),
    [businesses]
  );

  // --- LEER UBICACIÓN ---
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {},
      { enableHighAccuracy: false }
    );
  }, []);

  // --- ENTRADA CINEMATOGRÁFICA (más ligera en móvil) ---
  const doCinematicFly = useCallback(() => {
    if (!mapRef.current) return;
    const map = mapRef.current.getMap();
    if (!map) return;

    let center = PARQUES.sopetran;

    if (userLocation) {
      let minDist = Infinity;
      for (const key in PARQUES) {
        const p = PARQUES[key];
        const d = Math.hypot(p.lat - userLocation.lat, p.lng - userLocation.lng);
        if (d < minDist) {
          minDist = d;
          center = p;
        }
      }
    }

    map.flyTo({
      center: [center.lng, center.lat],
      zoom: isMobile ? 14 : 16,
      pitch: isMobile ? 0 : 61,
      bearing: isMobile ? 0 : -15,
      duration: isMobile ? 600 : 2700,
      essential: true,
    });
  }, [userLocation, isMobile]);

  useEffect(() => {
    const t = setTimeout(() => doCinematicFly(), 600);
    return () => clearTimeout(t);
  }, [doCinematicFly]);

  return (
    <div className={className ?? "h-150 w-full overflow-hidden rounded-2xl border border-border"}>
      <Map
        ref={mapRef}
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        minZoom={8}
        initialViewState={{
          longitude: -75.742505,
          latitude: 6.500962,
          zoom: 14,
          pitch: isMobile ? 0 : 25,
          bearing: isMobile ? 0 : -20,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle={currentMapStyle}
        terrain={isMobile ? undefined : { source: "mapbox-dem", exaggeration: 1.5 }}
      >
        <NavigationControl position="top-right" />

        {/* Capa 3D solo en escritorio */}
        {!isMobile && (
          <Layer
            id="3d-buildings"
            source="composite"
            source-layer="building"
            filter={["==", "extrude", "true"]}
            type="fill-extrusion"
            paint={{
              "fill-extrusion-color": resolvedTheme === "dark" ? "#ffffff" : "#aaa",
              "fill-extrusion-height": ["get", "height"],
              "fill-extrusion-base": ["get", "min_height"],
              "fill-extrusion-opacity": resolvedTheme === "dark" ? 0.7 : 0.5,
            }}
          />
        )}

        {businessesWithPoints.map((item) => {
          let iconUrl: string | null = null;

          try {
            const icon2d = item.business.marker?.icon2d;
            if (icon2d) {
              iconUrl = urlFor(icon2d)
                .width(120)
                .height(120)
                .fit("max")
                .auto("format")
                .quality(80)
                .url();
            }
          } catch {
            const rawUrl = item.business.marker?.icon2d?.asset?.url;
            if (rawUrl) {
              const separator = rawUrl.includes("?") ? "&" : "?";
              iconUrl = `${rawUrl}${separator}w=120&h=120&fit=max&auto=format&q=80`;
            }
          }

          const scale = item.business.marker?.scale || 1;

          return (
            <Marker
              key={item.business._id}
              longitude={item.point.lng}
              latitude={item.point.lat}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent?.stopPropagation();
                setSelectedBusiness(item);
              }}
            >
              {/* Wrapper externo: animación de entrada de 2s que se detiene */}
              <div className="marker-pop">
                <div
                  className="group cursor-pointer flex flex-col items-center hover:z-50 transition-transform duration-300 hover:scale-[1.3]"
                  style={{ transform: `scale(${scale * 1.04})` }}
                >
                  {iconUrl ? (
                    <img
                      src={iconUrl}
                      alt={item.business.name}
                      width={120}
                      height={120}
                      className="w-11 h-11 object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.7)]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#e07a5f] border-2 border-white shadow-xl flex items-center justify-center text-white font-black text-sm">
                      {item.business.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <div className="w-4 h-1 bg-black/40 rounded-full blur-sm mt-0.5" />
                </div>
              </div>
            </Marker>
          );
        })}

        {selectedBusiness && (
          <Popup
            longitude={selectedBusiness.point.lng}
            latitude={selectedBusiness.point.lat}
            anchor="bottom"
            onClose={() => setSelectedBusiness(null)}
            closeButton={false}
            offset={25}
          >
            <Link href={getBusinessHref(selectedBusiness.business)} className="block p-1 min-w-">
              <h3 className="text-sm font-bold text-slate-900">{selectedBusiness.business.name}</h3>
              <RatingStars rating={selectedBusiness.business.rating} />

              {selectedBusiness.business.distance !== undefined && (
                <p className="mt-1 text-xs text-emerald-600 font-bold flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {formatDistance(selectedBusiness.business.distance)}{" "}
                  {selectedBusiness.business.isDistanceFromUser
                    ? "de ti"
                    : selectedBusiness.business.municipalityName
                    ? `del parque de ${selectedBusiness.business.municipalityName}`
                    : "del parque"}
                </p>
              )}

              <p className="mt-0.5 text-xs text-slate-500">
                {formatAddress(selectedBusiness.business.address)}
              </p>
            </Link>
          </Popup>
        )}
      </Map>

      <style jsx global>{`
        @keyframes markerPop {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.85);
          }
          60% {
            opacity: 1;
            transform: translateY(-4px) scale(1.05);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .marker-pop {
          animation: markerPop 2s ease-out 1 both;
          will-change: transform, opacity;
        }

        @media (prefers-reduced-motion: reduce) {
          .marker-pop {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}