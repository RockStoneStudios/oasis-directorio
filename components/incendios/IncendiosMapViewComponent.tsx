'use client';

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useTheme } from "next-themes";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";
mapboxgl.accessToken = MAPBOX_TOKEN;

interface Municipio {
  id: string;
  nombre: string;
  coords: [number, number]; // [lng, lat]
  zoom: number;
  radioKm: number;
}

const MUNICIPIOS: Municipio[] = [
  { id: 'todos', nombre: 'Toda la Subregión', coords: [-75.8281, 6.5568], zoom: 8.8, radioKm: 999 },
  { id: 'sopetran', nombre: 'Sopetrán', coords: [-75.7436, 6.5011], zoom: 11.5, radioKm: 12 },
  { id: 'san-jeronimo', nombre: 'San Jerónimo', coords: [-75.7278, 6.4428], zoom: 11.5, radioKm: 12 },
  { id: 'santa-fe', nombre: 'Santa Fe de Antioquia', coords: [-75.8281, 6.5568], zoom: 11.2, radioKm: 16 },
  { id: 'olaya', nombre: 'Olaya', coords: [-75.8117, 6.6258], zoom: 11.5, radioKm: 12 },
  { id: 'liborina', nombre: 'Liborina', coords: [-75.8125, 6.6789], zoom: 11.2, radioKm: 14 },
  { id: 'ebejico', nombre: 'Ebéjico', coords: [-75.7647, 6.3267], zoom: 11.2, radioKm: 14 },
];

interface FocoIncendio {
  latitude: number;
  longitude: number;
  acq_time: string;
  acq_date: string;
  confidence: string;
  frp: number;
  bright_ti4: number;
  daynight: string;
}

interface AlertaIdeam {
  municipio: string;
  departamento: string;
  nivel: string;
  fecha: string;
  descripcion: string;
}

interface ClimaOpenMeteo {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windGusts: number;
  windDirection: number;
  windCardinal: string;
  riesgoPropagacion: {
    nivel: 'Bajo' | 'Moderado' | 'Alto';
    color: string;
    bg: string;
    detalle: string;
  };
}

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function gradosACardinal(grados: number): string {
  const direcciones = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return direcciones[Math.round(grados / 45) % 8];
}

function calcularDistanciaKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calcularRiesgoPropagacion(temp: number, humidity: number, windSpeed: number) {
  if ((humidity < 45 && windSpeed >= 15) || (temp >= 30 && humidity < 40)) {
    return {
      nivel: 'Alto' as const,
      color: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/50',
      detalle: 'Baja humedad y/o viento favorable a propagación rápida.'
    };
  }
  if (humidity < 65 || windSpeed >= 10 || temp >= 27) {
    return {
      nivel: 'Moderado' as const,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/50',
      detalle: 'Condiciones que exigen vigilancia ante quemas activas.'
    };
  }
  return {
    nivel: 'Bajo' as const,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/50',
    detalle: 'Humedad alta y viento leve reducen la expansión.'
  };
}

function badgeAlertaIdeam(nivel: string): string {
  const n = normalizarTexto(nivel);
  if (n.includes('roja') || n.includes('alta') || n.includes('extrema')) {
    return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900';
  }
  if (n.includes('naranja') || n.includes('moderada') || n.includes('media')) {
    return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-900';
  }
  if (n.includes('amarilla') || n.includes('baja')) {
    return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900';
  }
  return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
}

function IncendiosMapViewComponent() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const muniMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const currentPopupRef = useRef<mapboxgl.Popup | null>(null);

  const [focos, setFocos] = useState<FocoIncendio[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [municipioActivo, setMunicipioActivo] = useState<Municipio>(MUNICIPIOS[0]);
  const [clima, setClima] = useState<ClimaOpenMeteo | null>(null);
  const [loadingClima, setLoadingClima] = useState<boolean>(true);

  const [alertasIdeam, setAlertasIdeam] = useState<AlertaIdeam[]>([]);
  const [loadingIdeam, setLoadingIdeam] = useState<boolean>(true);
  const [errorIdeam, setErrorIdeam] = useState<string | null>(null);

  const { resolvedTheme } = useTheme();

  const closeAllPopups = () => {
    if (currentPopupRef.current) {
      currentPopupRef.current.remove();
      currentPopupRef.current = null;
    }
  };

  const seleccionarMunicipio = (muni: Municipio) => {
    setMunicipioActivo(muni);
    closeAllPopups();
    if (mapRef.current) {
      mapRef.current.easeTo({
        center: muni.coords,
        zoom: muni.zoom,
        pitch: muni.id === 'todos' ? 30 : 45,
        duration: 700,
      });
    }
  };

  const inject3DBuildings = (map: mapboxgl.Map) => {
    if (map.getLayer('3d-buildings')) return;
    const layers = map.getStyle()?.layers;
    const labelLayer = layers?.find(l => l.type === 'symbol' && (l.layout as any)?.['text-field']);

    map.addLayer({
      'id': '3d-buildings',
      'source': 'composite',
      'source-layer': 'building',
      'filter': ['==', 'extrude', 'true'],
      'type': 'fill-extrusion',
      'minzoom': 13,
      'paint': {
        'fill-extrusion-color': resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0',
        'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15.05, ['get', 'height']],
        'fill-extrusion-base': ['interpolate', ['linear'], ['zoom'], 15, 0, 15.05, ['get', 'min_height']],
        'fill-extrusion-opacity': 0.5
      }
    }, labelLayer?.id);
  };

  const cargarPoligonosIdeam = async (map: mapboxgl.Map) => {
    try {
      const res = await fetch('/api/ideam-poligonos');
      if (!res.ok) return;
      const geojson = await res.json();
      if (!geojson?.features?.length) return;

      if (map.getSource('ideam-alertas')) {
        (map.getSource('ideam-alertas') as mapboxgl.GeoJSONSource).setData(geojson);
        return;
      }

      map.addSource('ideam-alertas', {
        type: 'geojson',
        data: geojson,
      });

      map.addLayer({
        id: 'ideam-alertas-fill',
        type: 'fill',
        source: 'ideam-alertas',
        paint: {
          'fill-color': [
            'match',
            ['downcase', ['to-string', ['coalesce', ['get', 'NIVEL_ALERTA'], ['get', 'alerta'], ['get', 'CATEGORIA'], '']]],
            'roja', '#dc2626',
            'alerta roja', '#dc2626',
            'alta', '#dc2626',
            'naranja', '#f97316',
            'alerta naranja', '#f97316',
            'moderada', '#f97316',
            'amarilla', '#eab308',
            'alerta amarilla', '#eab308',
            'baja', '#eab308',
            '#64748b'
          ],
          'fill-opacity': 0.28,
        },
      });

      map.addLayer({
        id: 'ideam-alertas-line',
        type: 'line',
        source: 'ideam-alertas',
        paint: {
          'line-color': [
            'match',
            ['downcase', ['to-string', ['coalesce', ['get', 'NIVEL_ALERTA'], ['get', 'alerta'], ['get', 'CATEGORIA'], '']]],
            'roja', '#b91c1c',
            'alerta roja', '#b91c1c',
            'alta', '#b91c1c',
            'naranja', '#ea580c',
            'alerta naranja', '#ea580c',
            'moderada', '#ea580c',
            'amarilla', '#ca8a04',
            'alerta amarilla', '#ca8a04',
            'baja', '#ca8a04',
            '#475569'
          ],
          'line-width': 1.5,
        },
      });

      map.on('click', 'ideam-alertas-fill', (e) => {
        const props = e.features?.[0]?.properties;
        if (!props) return;
        const nombrePoligono = normalizarTexto(
          String(props.MUNICIPIO ?? props.NOM_MUN ?? props.municipio ?? props.NOMBRE ?? '')
        );
        const matchMuni = MUNICIPIOS.slice(1).find((m) =>
          nombrePoligono.includes(normalizarTexto(m.nombre))
        );
        if (matchMuni) {
          seleccionarMunicipio(matchMuni);
        }
      });

      map.on('mouseenter', 'ideam-alertas-fill', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'ideam-alertas-fill', () => {
        map.getCanvas().style.cursor = '';
      });
    } catch (err) {
      console.error('⚠️ Error cargando polígonos IDEAM:', err);
    }
  };

  // 1. Carga CSV NASA FIRMS
  useEffect(() => {
    async function cargarDatosIncendios() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/nasa-firms');
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `Error local del servidor (${response.status})`);
        }

        const textoCSV = await response.text();
        const lineas = textoCSV.trim().split('\n');
        if (lineas.length <= 1) {
          setFocos([]);
          return;
        }

        const cabeceras = lineas[0].split(',');
        const idxLat = cabeceras.indexOf('latitude');
        const idxLng = cabeceras.indexOf('longitude');
        const idxDate = cabeceras.indexOf('acq_date');
        const idxTime = cabeceras.indexOf('acq_time');
        const idxConfidence = cabeceras.indexOf('confidence');
        const idxFrp = cabeceras.indexOf('frp');
        const idxBrightTi4 = cabeceras.indexOf('bright_ti4');
        const idxDayNight = cabeceras.indexOf('daynight');

        const resultado: FocoIncendio[] = [];
        for (let i = 1; i < lineas.length; i++) {
          const columnas = lineas[i].split(',');
          if (columnas.length > 2 && columnas[idxLat] && columnas[idxLng]) {
            resultado.push({
              latitude: parseFloat(columnas[idxLat]),
              longitude: parseFloat(columnas[idxLng]),
              acq_date: columnas[idxDate] || '',
              acq_time: columnas[idxTime] || '',
              confidence: columnas[idxConfidence] || 'n',
              frp: parseFloat(columnas[idxFrp]) || 0,
              bright_ti4: parseFloat(columnas[idxBrightTi4]) || 0,
              daynight: columnas[idxDayNight] || 'D',
            });
          }
        }
        setFocos(resultado);
      } catch (err: any) {
        console.error("❌ Error procesando telemetría:", err);
        setError(err.message || 'Error al compilar datos térmicos.');
      } finally {
        setLoading(false);
      }
    }

    cargarDatosIncendios();
  }, []);

  // 2. Carga API IDEAM via proxy (mapeando campos reales de ArcGIS)
  useEffect(() => {
    async function cargarAlertasIdeam() {
      try {
        setLoadingIdeam(true);
        setErrorIdeam(null);

        const res = await fetch('/api/ideam-alertas');
        if (!res.ok) throw new Error(`Error IDEAM (${res.status})`);

        const raw: any[] = await res.json();

        const normalizadas: AlertaIdeam[] = raw
          .map((item) => {
            const fechaMs = Number(item.dia);
            const fechaFormateada =
              !isNaN(fechaMs) && fechaMs > 0
                ? new Date(fechaMs).toLocaleDateString('es-CO', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })
                : `${item.mes ?? ''} ${item.anio ?? ''}`.trim();

            const ha = Number(item.area_total_ha ?? 0);
            const nivelCalculado =
              ha >= 10 ? 'Alta' : ha >= 2 ? 'Moderada' : 'Baja';

            return {
              municipio: String(item.municipio ?? 'No especificado'),
              departamento: String(item.departamento ?? ''),
              nivel: `${nivelCalculado} (${ha} ha)`,
              fecha: fechaFormateada,
              descripcion: `${item.num_eventos ?? 1} evento(s) · ${item.num_reportes ?? 1} reporte(s) histórico(s)`,
            };
          })
          .filter((a) => !a.departamento || normalizarTexto(a.departamento).includes('antioquia'));

        setAlertasIdeam(normalizadas);
      } catch (err) {
        console.error("⚠️ Error consultando IDEAM:", err);
        setErrorIdeam('No se pudieron obtener las alertas del IDEAM.');
        setAlertasIdeam([]);
      } finally {
        setLoadingIdeam(false);
      }
    }

    cargarAlertasIdeam();
  }, []);

  // 3. Recarga Open-Meteo cada vez que cambia municipioActivo
  useEffect(() => {
    async function cargarClima() {
      try {
        setLoadingClima(true);
        const [lng, lat] = municipioActivo.coords;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m&timezone=America%2FBogota`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Error consultando Open-Meteo');

        const data = await res.json();
        const cur = data.current;

        const temp = cur.temperature_2m ?? 0;
        const humidity = cur.relative_humidity_2m ?? 0;
        const windSpeed = cur.wind_speed_10m ?? 0;
        const windGusts = cur.wind_gusts_10m ?? 0;
        const windDirection = cur.wind_direction_10m ?? 0;

        setClima({
          temperature: temp,
          humidity,
          windSpeed,
          windGusts,
          windDirection,
          windCardinal: gradosACardinal(windDirection),
          riesgoPropagacion: calcularRiesgoPropagacion(temp, humidity, windSpeed),
        });
      } catch (err) {
        console.error("⚠️ Error obteniendo clima Open-Meteo:", err);
        setClima(null);
      } finally {
        setLoadingClima(false);
      }
    }

    cargarClima();
  }, [municipioActivo]);

  // 4. Control de mapa Mapbox
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapboxgl.accessToken) {
      mapboxgl.accessToken = "pk.eyJ1IjoibWFwYm94Z2wiLCJhIjoiY2N4bW9kZXN0MTE5MmR0MnB4bnd4bnd4Ynd4In0.fallback";
    }

    const mapStyle = resolvedTheme === 'dark' ? "mapbox://styles/mapbox/dark-v11" : "mapbox://styles/mapbox/light-v11";

    if (!mapRef.current) {
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: mapStyle,
        center: MUNICIPIOS[0].coords,
        zoom: MUNICIPIOS[0].zoom,
        pitch: 30,
        bearing: 0,
        antialias: true
      });

      mapRef.current = map;
      map.addControl(new mapboxgl.NavigationControl(), 'top-right');
      map.on('style.load', () => {
        inject3DBuildings(map);
        cargarPoligonosIdeam(map);
      });
      map.on('click', () => closeAllPopups());
    } else {
      mapRef.current.setStyle(mapStyle);
      mapRef.current.once('style.load', () => {
        if (mapRef.current) {
          inject3DBuildings(mapRef.current);
          cargarPoligonosIdeam(mapRef.current);
        }
      });
    }
  }, [resolvedTheme]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // 5. Etiquetas clicables de municipios en el mapa
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    muniMarkersRef.current.forEach(m => m.remove());
    muniMarkersRef.current = [];

    MUNICIPIOS.filter(m => m.id !== 'todos').forEach((muni) => {
      const isActive = municipioActivo.id === muni.id;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `px-2 py-0.5 rounded-full text-[10px] font-semibold border shadow-sm transition-all cursor-pointer whitespace-nowrap ${
        isActive
          ? 'bg-blue-600 text-white border-blue-400 scale-110 z-20'
          : 'bg-slate-900/80 text-slate-100 border-slate-600/60 hover:bg-blue-600/90'
      }`;
      el.textContent = muni.nombre;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        seleccionarMunicipio(muni);
      });

      const marker = new mapboxgl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(muni.coords)
        .addTo(map);

      muniMarkersRef.current.push(marker);
    });
  }, [municipioActivo, resolvedTheme]);

  // 6. Filtrado de focos FIRMS por municipio
  const focosFiltrados = useMemo(() => {
    if (municipioActivo.id === 'todos') return focos;
    const [mLng, mLat] = municipioActivo.coords;
    return focos.filter(
      (f) => calcularDistanciaKm(mLat, mLng, f.latitude, f.longitude) <= municipioActivo.radioKm
    );
  }, [focos, municipioActivo]);

  // 7. Filtrado de alertas IDEAM por municipio o subregión
  const alertasIdeamFiltradas = useMemo(() => {
    if (municipioActivo.id === 'todos') {
      const nombresSubregion = MUNICIPIOS.slice(1).map((m) => normalizarTexto(m.nombre));
      return alertasIdeam.filter((a) =>
        nombresSubregion.some((n) => normalizarTexto(a.municipio).includes(n))
      );
    }
    const target = normalizarTexto(municipioActivo.nombre);
    return alertasIdeam.filter((a) => normalizarTexto(a.municipio).includes(target));
  }, [alertasIdeam, municipioActivo]);

  // 8. Renderizado de Marcadores de Incendios
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    closeAllPopups();

    if (focos.length === 0) return;

    focos.forEach((foco) => {
      const lng = foco.longitude;
      const lat = foco.latitude;

      const el = document.createElement("div");
      el.className = "relative flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-125";
      el.style.width = "28px";
      el.style.height = "28px";

      const pulseScale = foco.frp > 10 ? 'h-7 w-7 bg-red-600/40' : 'h-5 w-5 bg-orange-500/30';
      const coreColor = foco.frp > 10 ? 'bg-red-600' : 'bg-amber-500';

      el.innerHTML = `
        <span class="absolute inline-flex rounded-full ${pulseScale} animate-ping"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 ${coreColor} border border-white shadow-md"></span>
      `;

      const confLabel = foco.confidence === 'h' ? 'Alta 🚨' : foco.confidence === 'l' ? 'Baja ⚠️' : 'Nominal (Estándar)';
      const tempCelsius = foco.bright_ti4 ? (foco.bright_ti4 - 273.15).toFixed(1) : null;

      const popupHTML = `
        <div class="p-0 font-sans min-w-64 text-slate-900 bg-white rounded-xl shadow-xl">
          <div class="bg-slate-900 text-white rounded-t-xl px-4 py-2.5">
            <h3 class="font-bold text-xs tracking-wide uppercase">Detección Satelital VIIRS</h3>
            <p class="text-[10px] text-slate-400">Órbita NOAA — Sensor Activo</p>
          </div>
          <div class="p-4 space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <p class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Potencia (FRP)</p>
                <p class="font-extrabold text-red-600 text-sm">${foco.frp.toFixed(1)} <span class="text-xs text-slate-500 font-normal">MW</span></p>
                <p class="text-[9px] text-slate-400">Fuerza del fuego</p>
              </div>
              <div>
                <p class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Temp. Infrarroja</p>
                <p class="font-extrabold text-amber-600 text-sm">${foco.bright_ti4.toFixed(1)} <span class="text-xs text-slate-500 font-normal">K</span></p>
                <p class="text-[9px] text-slate-400">${tempCelsius ? `(~${tempCelsius} °C)` : 'Temperatura infrarroja'}</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2">
              <div>
                <p class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Confianza</p>
                <p class="font-medium text-slate-700">${confLabel}</p>
              </div>
              <div>
                <p class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Hora Captura</p>
                <p class="font-medium text-slate-700">${foco.acq_time} UTC</p>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-2 text-[10px] text-slate-400 text-center">
              Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}
            </div>
          </div>
        </div>
      `;

      const popup = new mapboxgl.Popup({
        offset: 14,
        closeButton: true,
        closeOnClick: false,
        maxWidth: '300px',
        className: 'custom-incendio-popup'
      }).setHTML(popupHTML);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllPopups();
        popup.setLngLat([lng, lat]).addTo(map);
        currentPopupRef.current = popup;

        let masCercano = MUNICIPIOS[1];
        let minDist = Infinity;
        for (const m of MUNICIPIOS.slice(1)) {
          const d = calcularDistanciaKm(lat, lng, m.coords[1], m.coords[0]);
          if (d < minDist) {
            minDist = d;
            masCercano = m;
          }
        }
        setMunicipioActivo(masCercano);

        map.easeTo({
          center: [lng, lat],
          zoom: 13,
          pitch: 50,
          duration: 600
        });
      });

      const marker = new mapboxgl.Marker(el)
        .setLngLat([lng, lat])
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [focos]);

  const maxFRP = focosFiltrados.length > 0 ? Math.max(...focosFiltrados.map(f => f.frp)) : 0;
  const maxBright = focosFiltrados.length > 0 ? Math.max(...focosFiltrados.map(f => f.bright_ti4)) : 0;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto mb-6 border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
          Ooasys Directorio // Gestión Subregional
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
          Monitoreo Térmico — Occidente Cercano y Medio
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
          NASA FIRMS, Open-Meteo, alertas IDEAM y polígonos oficiales de amenaza integrados por municipio.
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {MUNICIPIOS.map((muni) => {
            const active = municipioActivo.id === muni.id;
            return (
              <button
                key={muni.id}
                type="button"
                onClick={() => seleccionarMunicipio(muni)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                }`}
              >
                {muni.nombre}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6 lg:col-span-1">
          {/* Tarjeta 1: NASA FIRMS */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Alertas — {municipioActivo.nombre}
              </h2>
              {municipioActivo.id !== 'todos' && (
                <button
                  type="button"
                  onClick={() => seleccionarMunicipio(MUNICIPIOS[0])}
                  className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Ver todos
                </button>
              )}
            </div>

            {loading ? (
              <div className="flex items-center space-x-2 text-slate-500 text-sm">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <span>Leyendo barrido de órbita espacial...</span>
              </div>
            ) : error ? (
              <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-lg text-xs text-red-600 dark:text-red-400">
                {error}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Puntos calientes activos:</span>
                  <span className={`text-lg font-bold ${focosFiltrados.length > 0 ? 'text-red-600' : 'text-slate-900 dark:text-white'}`}>
                    {focosFiltrados.length}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 block">Máx. Potencia Radiativa (FRP)</span>
                    <span className="text-[10px] text-slate-400">Fuerza del incendio</span>
                  </div>
                  <span className="text-sm font-bold text-red-600">
                    {focosFiltrados.length > 0 ? `${maxFRP.toFixed(1)} MW` : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 block">Máx. Temp. Infrarroja</span>
                    <span className="text-[10px] text-slate-400">Intensidad térmica</span>
                  </div>
                  <span className="text-sm font-bold text-amber-600">
                    {focosFiltrados.length > 0 ? `${maxBright.toFixed(1)} K` : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Radio analizado:</span>
                  <span className="text-xs font-medium text-slate-500 text-right">
                    {municipioActivo.id === 'todos' ? 'Occidente Antioqueño' : `${municipioActivo.radioKm} km a la redonda`}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Tarjeta 2: Open-Meteo */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4">
              Clima — {municipioActivo.nombre}
            </h2>

            {loadingClima ? (
              <div className="flex items-center space-x-2 text-slate-500 text-sm">
                <div className="w-4 h-4 border-2 border-sky-600 border-t-transparent rounded-full animate-spin" />
                <span>Consultando Open-Meteo...</span>
              </div>
            ) : clima ? (
              <div className="space-y-4">
                <div className={`p-3 rounded-lg border ${clima.riesgoPropagacion.bg}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Riesgo de Propagación</span>
                    <span className={`text-sm font-bold uppercase ${clima.riesgoPropagacion.color}`}>
                      {clima.riesgoPropagacion.nivel}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    {clima.riesgoPropagacion.detalle}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Temperatura</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{clima.temperature.toFixed(1)} °C</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Humedad Rel.</span>
                    <span className="text-sm font-bold text-sky-600 dark:text-sky-400">{clima.humidity}%</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Viento (10m)</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {clima.windSpeed.toFixed(1)} km/h
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Ráfagas / Dir.</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {clima.windGusts.toFixed(1)} · {clima.windCardinal}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">No se pudo cargar el clima en este momento.</p>
            )}
          </div>

          {/* Tarjeta 3: Alertas / Histórico Oficial IDEAM */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Alertas IDEAM
              </h2>
              <span className="text-[10px] text-slate-400">ArcGIS Oficial</span>
            </div>

            {loadingIdeam ? (
              <div className="flex items-center space-x-2 text-slate-500 text-sm">
                <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                <span>Consultando registros oficiales...</span>
              </div>
            ) : errorIdeam ? (
              <p className="text-xs text-red-500">{errorIdeam}</p>
            ) : alertasIdeamFiltradas.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sin registros reportados por el IDEAM para {municipioActivo.nombre}.
              </p>
            ) : (
              <ul className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {alertasIdeamFiltradas.slice(0, 12).map((alerta, idx) => (
                  <li
                    key={`${alerta.municipio}-${idx}`}
                    className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {alerta.municipio}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${badgeAlertaIdeam(alerta.nivel)}`}>
                        {alerta.nivel}
                      </span>
                    </div>
                    {alerta.descripcion && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {alerta.descripcion}
                      </p>
                    )}
                    {alerta.fecha && (
                      <p className="text-[10px] text-slate-400">{alerta.fecha}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 h-[680px] w-full bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm relative">
          <div ref={mapContainerRef} className="absolute inset-0 w-full h-full" />
        </div>
      </div>

      <style jsx global>{`
        .custom-incendio-popup .mapboxgl-popup-content {
          padding: 0 !important;
          border-radius: 12px !important;
          overflow: hidden !important;
          background: #ffffff !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15) !important;
          border: 1px solid #e2e8f0 !important;
        }
        .custom-incendio-popup .mapboxgl-popup-close-button {
          font-size: 16px !important;
          color: #ffffff !important;
          top: 6px !important;
          right: 8px !important;
        }
      `}</style>
    </main>
  );
}

export default dynamic(() => Promise.resolve(IncendiosMapViewComponent), {
  ssr: false,
});