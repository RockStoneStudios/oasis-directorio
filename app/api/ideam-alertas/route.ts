import { NextResponse } from 'next/server';

const DEFAULT_ARCGIS_URL =
  'https://visualizador.ideam.gov.co/gisserver/rest/services/Tematica/Incendios/MapServer/0';

const ARCGIS_LAYER_URL = process.env.IDEAM_ARCGIS_INCENDIOS_URL || DEFAULT_ARCGIS_URL;

export async function GET() {
  try {
    const params = new URLSearchParams({
      where: '1=1',
      outFields: '*',
      returnGeometry: 'false', // Solo atributos, respuesta más rápida
      f: 'json',
    });

    const res = await fetch(`${ARCGIS_LAYER_URL}/query?${params.toString()}`, {
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json([], { status: 200 });
    }

    const data = await res.json();
    const features = Array.isArray(data?.features) ? data.features : [];

    // Extrae y normaliza los atributos de cada polígono
    const alertas = features.map((f: any) => f.attributes || {});
    return NextResponse.json(alertas);
  } catch (err: any) {
    console.error('❌ Error consultando alertas ArcGIS IDEAM:', err);
    return NextResponse.json([], { status: 200 });
  }
}