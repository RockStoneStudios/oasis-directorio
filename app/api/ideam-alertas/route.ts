import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(
      'https://www.datos.gov.co/resource/vnzc-4d6e.json?$limit=1000',
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: 1800 },
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `datos.gov.co respondió ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Error consultando alertas IDEAM' },
      { status: 502 }
    );
  }
}