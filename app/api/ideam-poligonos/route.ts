// app/api/ideam-poligonos/route.ts
import { NextResponse } from 'next/server';

// Reemplaza esta URL por la capa /FeatureServer/0 o /MapServer/0 que obtengas en Network
const ARCGIS_LAYER_URL = process.env.IDEAM_ARCGIS_INCENDIOS_URL || '';

export async function GET() {
  if (!ARCGIS_LAYER_URL) {
    return NextResponse.json(
      { error: 'Falta configurar IDEAM_ARCGIS_INCENDIOS_URL en .env.local' },
      { status: 500 }
    );
  }

  try {
    const params = new URLSearchParams({
      where: "1=1", // Puedes cambiarlo por "UPPER(DEPARTAMENTO)='ANTIOQUIA'" cuando confirmes el nombre del campo
      outFields: "*",
      returnGeometry: "true",
      outSR: "4326", // 👈 Clave: pide coordenadas en WGS84 (lat/lng) para Mapbox
      f: "geojson",  // 👈 Clave: lo devuelve listo para Mapbox
    });

    const res = await fetch(`${ARCGIS_LAYER_URL}/query?${params.toString()}`, {
      next: { revalidate: 1800 }, // Caché de 30 minutos
    });

    if (!res.ok) {
      throw new Error(`ArcGIS respondió ${res.status}`);
    }

    const geojson = await res.json();
    return NextResponse.json(geojson);
  } catch (err: any) {
    console.error('❌ Error consultando ArcGIS IDEAM:', err);
    return NextResponse.json(
      { error: err.message || 'No se pudo obtener el GeoJSON del IDEAM' },
      { status: 502 }
    );
  }
}