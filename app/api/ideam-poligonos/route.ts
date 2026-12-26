import { NextResponse } from 'next/server';

const DEFAULT_ARCGIS_URL =
  'https://visualizador.ideam.gov.co/gisserver/rest/services/Tematica/Incendios/MapServer/0';

const ARCGIS_LAYER_URL = process.env.IDEAM_ARCGIS_INCENDIOS_URL || DEFAULT_ARCGIS_URL;

export async function GET() {
  try {
    const params = new URLSearchParams({
      where: '1=1',
      outFields: '*',
      returnGeometry: 'true',
      outSR: '4326',
      f: 'geojson',
    });

    const res = await fetch(`${ARCGIS_LAYER_URL}/query?${params.toString()}`, {
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`ArcGIS IDEAM respondió ${res.status}`);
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