import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': 'OoasysIncendios/1.0 (https://www.ooasys.com)',
    };

    // Si creas un App Token gratis en datos.gov.co (Socrata), ponlo en Vercel como SOCRATA_APP_TOKEN
    if (process.env.SOCRATA_APP_TOKEN) {
      headers['X-App-Token'] = process.env.SOCRATA_APP_TOKEN;
    }

    const res = await fetch(
      'https://www.datos.gov.co/resource/vnzc-4d6e.json?$limit=1000',
      {
        headers,
        next: { revalidate: 1800 },
      }
    );

    if (!res.ok) {
      const body = await res.text();
      console.error('❌ datos.gov.co error:', res.status, body);
      return NextResponse.json(
        { error: `datos.gov.co respondió ${res.status}`, detalle: body },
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