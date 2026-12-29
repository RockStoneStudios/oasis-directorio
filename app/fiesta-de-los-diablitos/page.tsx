import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { getBusinesses } from '@/actions/getBusinesses';
import { BusinessCard } from '@/components/BusinessCard';

export const revalidate = 3600; 

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.ooasys.com';
const pageUrl = `${baseUrl}/fiesta-de-los-diablitos`;
const ogImage = '/los-diablitos.jpeg';
const openGraph = '/diablitos.PNG'
const imgHero = '/diablosss.webp';

const WHATSAPP_URL = 'https://wa.me/573206209817?text=Hola%2C%20quiero%20inscribir%20mi%20negocio%20en%20Ooasys';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Parque+Principal+Santa+Fe+de+Antioquia';

// 👇 SEO CORREGIDO Y ACTUALIZADO CON ARTISTAS OFICIALES
const title = 'Programación Oficial Fiesta de los Diablitos 2026 en Santa Fe de Antioquia | Paola Jara, Ñejo y Más';
const description =
  'Programación oficial confirmada de la Fiesta de los Diablitos 2026 en Santa Fe de Antioquia del 22 al 31 de diciembre. Conciertos en el Parque Principal: Ñejo, Afrosound, Paola Jara, Luis Mateus, Jhony Rivera, Hermanos Lebrón y Herbert Vargas. Entrada libre.';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { absolute: title },
  description,
  alternates: {
    canonical: pageUrl,
    languages: { 'es-CO': pageUrl, es: pageUrl },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Fiesta de los Diablitos 2026 en Santa Fe de Antioquia',
    description: 'Del 22 al 31 de diciembre. Programación oficial confirmada: Paola Jara, Ñejo, Afrosound, Luis Mateus, Jhony Rivera, Hermanos Lebrón y Herbert Vargas. ¡Entrada libre en el Parque Principal!',
    url: pageUrl,
    siteName: 'Ooasys',
    type: 'website',
    locale: 'es_CO',
    images: [{ url: openGraph, width: 1200, height: 630, alt: 'Fiesta de los Diablitos 2026 - Santa Fe de Antioquia' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'Del 22 al 31 de diciembre. Programación oficial: Paola Jara, Ñejo, Afrosound, Luis Mateus, Jhony Rivera, Hermanos Lebrón y Herbert Vargas.',
    images: [ogImage],
  },
};

// 🌟 ARTISTAS PRINCIPALES DESTACADOS (Conciertos en Parque Principal)
const artistasEstelares = [
  { nombre: 'Ñejo', dia: '22 DIC • 12:00 a.m.', origen: 'Puerto Rico 🇵🇷', genero: 'Reggaetón / Urbano', destacado: true },
  { nombre: 'Afrosound', dia: '25 DIC • 12:00 a.m.', origen: 'Colombia 🇨🇴', genero: 'Tropical / Salsa', destacado: true },
  { nombre: 'Paola Jara', dia: '27 DIC • 11:00 p.m.', origen: 'Colombia 🇨🇴', genero: 'Música Popular', destacado: true },
  { nombre: 'Luis Mateus', dia: '28 DIC • 10:00 p.m.', origen: 'Colombia 🇨🇴', genero: 'Música Popular', destacado: true },
  { nombre: 'Jhony Rivera', dia: '28 DIC • 12:00 a.m.', origen: 'Colombia 🇨🇴', genero: 'Música Popular', destacado: true },
  { nombre: 'Hermanos Lebrón', dia: '29 DIC • 11:30 p.m.', origen: 'Colombia / PR 🇵🇷', genero: 'Salsa', destacado: true },
  { nombre: 'Herbert Vargas', dia: '30 DIC • 12:00 a.m.', origen: 'Colombia 🇨🇴', genero: 'Música Popular', destacado: true },
];

// 📅 PROGRAMACIÓN OFICIAL DÍA POR DÍA (Según afiches oficiales 2026)
const programacionOficial = [
  {
    fecha: '22 DIC',
    titulo: 'Apertura y Gran Concierto',
    color: 'from-red-700 to-red-500',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '3:00 p.m.', tipo: 'Desfile', titulo: 'Inaugural de Carrozas y Comparsas', lugar: 'Salida desde Parque Zamarra', icon: '🎠' },
      { hora: '8:00 p.m. - 10:30 p.m.', tipo: 'Talento Local', titulo: 'Eli Ortiz • Mady • Jaime Cano y su agrupación', lugar: 'Parque Principal', icon: '🎸' },
      { hora: '12:00 a.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'ÑEJO (Puerto Rico 🇵🇷)', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:30 a.m. - 2:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Pablo, DJ Chepe y Anny Lunatic', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '23 DIC',
    titulo: 'Tradición y Cultura',
    color: 'from-orange-600 to-orange-400',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '4:00 p.m.', tipo: 'Desfile', titulo: 'Toma Bundera', lugar: 'Salida desde Parque Zamarra', icon: '👹' },
      { hora: '7:30 p.m.', tipo: 'Cultural', titulo: 'Toma Cultural', lugar: 'Parque Principal', icon: '🎭' },
      { hora: '12:00 a.m.', tipo: 'Talento Local', titulo: 'Pedro Urrego, Mateo y su Orquesta', lugar: 'Parque Principal', icon: '🎤' },
      { hora: '1:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Jotta y DJ Pupilo', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '24 DIC',
    titulo: 'Nochebuena Santafereña',
    color: 'from-amber-600 to-yellow-500',
    eventos: [
      { hora: '9:00 a.m. - 1:00 p.m.', tipo: 'Tradición', titulo: 'Novena de Navidad y Actividades Recreativas', lugar: 'Parque Principal - Santa Fe', icon: '⭐' },
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '8:00 p.m. - 1:30 a.m.', tipo: 'Talento Local', titulo: 'Patricia La Rey • Armonía Parrandera • La Nueva Agrupación • La Puerta del Sol • DJ Chepe', lugar: 'Parque Principal', icon: '🎶' },
    ],
  },
  {
    fecha: '25 DIC',
    titulo: 'Navidad con Sabor',
    color: 'from-emerald-700 to-emerald-500',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '9:00 p.m. - 11:00 p.m.', tipo: 'Talento Local', titulo: 'Iván Serna y su orquesta • Andrés Castro • Las Muñecas Latinas', lugar: 'Parque Principal', icon: '🎸' },
      { hora: '12:00 a.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'AFROSOUND', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Chepe', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '26 DIC',
    titulo: 'Fé y Tradición Religiosa',
    color: 'from-blue-800 to-blue-600',
    eventos: [
      { hora: '3:30 p.m.', tipo: 'Tradición', titulo: 'Retreta, Rezo del Santo Rosario y Eucaristía', lugar: 'Iglesia de Nuestra Señora de Chiquinquirá', icon: '⛪' },
      { hora: '5:00 p.m.', tipo: 'Tradición', titulo: 'Desfile Tradicional de la Virgen de Chiquinquirá', lugar: 'Salida de La Chinca (Calle Mocha, Parque Principal, Santa Bárbara, La Amargura, Parque Zamarra y Calle del Medio)', icon: '🙏' },
    ],
  },
  {
    fecha: '27 DIC',
    titulo: 'Gran Noche Popular',
    color: 'from-purple-800 to-pink-600',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '8:30 p.m. - 9:30 p.m.', tipo: 'Talento Local', titulo: 'Los Sabaneros de Santa Fe • Xiomara Sierra', lugar: 'Parque Principal', icon: '🎤' },
      { hora: '10:00 p.m.', tipo: 'Concierto', titulo: 'Gummer y Peter, GP’s Vallenato', lugar: 'Parque Principal', icon: '🪗' },
      { hora: '11:00 p.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'PAOLA JARA', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:00 a.m. - 2:00 a.m.', tipo: 'Talento Local', titulo: 'El Cartel Banda • DJ Chepe y DJ Jorman Palacio', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '28 DIC',
    titulo: 'Doble Concierto Estelar',
    color: 'from-red-800 to-orange-600',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Desfile', titulo: 'Diablitos a Caballo', lugar: 'Salida desde El Picadero', icon: '🐎' },
      { hora: '4:00 p.m.', tipo: 'Desfile', titulo: 'Diablitos a Caballo', lugar: 'Salida desde Institución Educativa San Luis Gonzaga', icon: '🐎' },
      { hora: '8:00 p.m. - 9:00 p.m.', tipo: 'Talento Local', titulo: 'Pablo Emilio, Grupo Parrandero • Álvaro Holguín, El Pollito Popular', lugar: 'Parque Principal', icon: '🎸' },
      { hora: '10:00 p.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'LUIS MATEUS', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '12:00 a.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'JHONY RIVERA', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Santiago Holguín', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '29 DIC',
    titulo: 'Salsa y Tradición',
    color: 'from-teal-800 to-emerald-600',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '5:00 p.m.', tipo: 'Desfile', titulo: 'Diablitos a Pie', lugar: 'Salida del Coliseo Municipal', icon: '👹' },
      { hora: '8:30 p.m. - 9:30 p.m.', tipo: 'Talento Local', titulo: 'El Jilguero de Occidente y Los Elegidos de Colombia • Los Hermanos Rivera', lugar: 'Parque Principal', icon: '🎤' },
      { hora: '11:30 p.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'HERMANOS LEBRÓN', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Chepe y Dime Benx', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '30 DIC',
    titulo: 'Día del Músico y Niños',
    color: 'from-indigo-800 to-purple-600',
    eventos: [
      { hora: '10:00 a.m.', tipo: 'Cultural', titulo: 'Toma Día del Músico', lugar: 'Carrera 17, Bugal', icon: '🎼' },
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '3:00 p.m.', tipo: 'Desfile', titulo: 'Desfile de Diablitos Niños', lugar: 'Salida desde la Carrera 17', icon: '👦👧' },
      { hora: '8:00 p.m. - 11:00 p.m.', tipo: 'Talento Local', titulo: 'Crisband Orquesta • Andrés Vargas • Risa Loca • Jimmy Alcaraz y Los Carrileros', lugar: 'Parque Principal', icon: '🎸' },
      { hora: '12:00 a.m.', tipo: 'CONCIERTO ESTELAR', titulo: 'HERBERT VARGAS', lugar: 'Parque Principal', icon: '🌟', estelar: true },
      { hora: '1:30 a.m.', tipo: 'Talento Local', titulo: 'DJ Pablo', lugar: 'Parque Principal', icon: '🎧' },
    ],
  },
  {
    fecha: '31 DIC',
    titulo: 'Cierre de Año y Lectura del Testamento',
    color: 'from-zinc-800 to-red-700',
    eventos: [
      { hora: '11:00 a.m.', tipo: 'Cultural', titulo: 'Retreta Musical', lugar: 'Balcón de la Alcaldía', icon: '🎺' },
      { hora: '8:00 p.m. - 10:00 p.m.', tipo: 'Talento Local', titulo: 'Frank Erre y su Combo de Oro • Rumba Sabanera Nicolás Urrego • J32 Latino', lugar: 'Parque Principal', icon: '🎤' },
      { hora: '11:00 p.m.', tipo: 'Tradición', titulo: 'Lectura del Testamento', lugar: 'Parque Principal', icon: '📜' },
      { hora: '12:00 a.m.', tipo: 'Talento Local', titulo: 'Los Hermanos Benítez', lugar: 'Parque Principal', icon: '🎉' },
    ],
  },
];

const FAQS = [
  { q: '¿Cuál es el origen de la Fiesta de los Diablitos?', a: 'Nació antes de 1654. Su origen está ligado a la época de los esclavos africanos, quienes al finalizar el año recibían permiso para celebrar y expresar su identidad mediante disfraces, música, danza y sátira.' },
  { q: '¿Cuándo es la Fiesta de los Diablitos 2026?', a: 'Se celebra del 22 al 31 de diciembre de 2026. Es una de las festividades más antiguas de Antioquia y de Colombia, con más de 370 años de historia.' },
  { q: '¿Dónde se celebran los eventos y conciertos?', a: 'Los conciertos principales y actividades culturales se realizan en el Parque Principal de Santa Fe de Antioquia. Los desfiles salen de puntos como Parque Zamarra, El Picadero y el Coliseo Municipal.' },
  { q: '¿Hay que pagar entrada?', a: 'No. Todos los eventos, desfiles y conciertos en el Parque Principal son de entrada libre y para toda la familia (algunos conciertos nocturnos pueden tener restricciones de edad).' },
  { q: '¿Qué es la candanga?', a: 'Es un conjunto musical tradicional de la región, acompañado de guitarras y tambores. En las danzas callejeras, hombres y mujeres improvisan versos al estilo de la trova paisa para comentar, criticar o satirizar hechos del entorno local.' },
  { q: '¿La fiesta hace alusión al diablo?', a: 'No. Los diablitos hacen alusión a las diabluras y travesuras con las que se divierten, más no a un ente como el diablo. No es una fiesta pagana ni incluye la quema del diablo (esa práctica corresponde a otras celebraciones como la de Riosucio, Caldas).' },
  { q: '¿Qué artistas se presentarán en la Fiesta de los Diablitos 2026?', a: 'El cartel oficial confirmado incluye: Ñejo (22 dic), Afrosound (25 dic), Paola Jara (27 dic), Luis Mateus y Jhony Rivera (28 dic), Hermanos Lebrón (29 dic) y Herbert Vargas (30 dic). Todos en el Parque Principal.' },
];

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export default async function FiestaDiablitosPage() {
  let negocios: any[] = [];
  try {
    const result = await getBusinesses({ municipality: 'santa-fe-de-antioquia', pageSize: 4 } as any);
    negocios = (result?.businesses ?? []).slice(0, 4);
  } catch {
    negocios = [];
  }

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Festival',
    '@id': `${pageUrl}#evento`,
    name: 'Fiesta de los Diablitos 2026',
    description: 'Una de las festividades más antiguas de Colombia con más de 370 años de historia. Celebración tradicional y cultural en Santa Fe de Antioquia del 22 al 31 de diciembre de 2026.',
    startDate: '2026-12-22T10:00:00-05:00',
    endDate: '2026-12-31T23:59:00-05:00',
    url: pageUrl,
    inLanguage: 'es-CO',
    isAccessibleForFree: true,
    image: [`${baseUrl}${ogImage}`],
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    performer: [
      { '@type': 'Person', name: 'Ñejo' },
      { '@type': 'PerformingGroup', name: 'Afrosound' },
      { '@type': 'Person', name: 'Paola Jara' },
      { '@type': 'Person', name: 'Luis Mateus' },
      { '@type': 'Person', name: 'Jhony Rivera' },
      { '@type': 'PerformingGroup', name: 'Hermanos Lebrón' },
      { '@type': 'Person', name: 'Herbert Vargas' },
      { '@type': 'PerformingGroup', name: 'La Candanga y agrupaciones locales de Santa Fe de Antioquia' }
    ],
    location: {
      '@type': 'Place',
      name: 'Parque Principal Santa Fe de Antioquia',
      address: { '@type': 'PostalAddress', streetAddress: 'Parque Principal', addressLocality: 'Santa Fe de Antioquia', addressRegion: 'Antioquia', addressCountry: 'CO' },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Alcaldía de Santa Fe de Antioquia y Corporación Fiesta del Diablito',
      url: pageUrl
    },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP', availability: 'https://schema.org/InStock', url: pageUrl },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Fiesta de los Diablitos 2026', item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(eventJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd) }} />

      <main className="min-h-screen bg-[#FFFBEB] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors font-sans">
        
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-red-700 via-red-600 to-orange-500 text-white">
          <div className="absolute top-6 left-4 md:left-8 z-50">
            <Link href="/" className="inline-flex items-center gap-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white px-4 py-2.5 rounded-full text-sm font-bold transition-all border border-white/30 shadow-lg group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Volver al Inicio
            </Link>
          </div>

          <div className="absolute inset-0 bg-linear-to-b from-black/10 to-red-900/20 z-10" />

          <div className="relative z-20 max-w-7xl mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-black/50 text-white px-4 py-1 rounded-full text-sm font-bold tracking-widest mb-4 border border-white/20">
                <span aria-hidden="true">📍</span> SANTA FE DE ANTIOQUIA • PARQUE PRINCIPAL
              </div>

              <h1 className="text-5xl lg:text-7xl font-black leading-[0.9] tracking-tight">
                <span className="inline-block text-xl font-serif italic font-normal mb-3 bg-yellow-500 text-black px-4 py-1 rounded-full -rotate-2">
                  Más de 370 años de historia
                </span>
                <span className="block text-white drop-shadow-sm">FIESTA DE LOS DIABLITOS</span>
                <span className="block text-xl lg:text-2xl mt-1 text-orange-200 font-bold">Santa Fe de Antioquia</span>
                <span className="block mt-3 text-2xl lg:text-3xl font-bold tracking-normal text-orange-100 drop-shadow-md">
                  Del 22 al 31 de diciembre de 2026
                </span>
              </h1>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="bg-white text-red-700 font-black px-6 py-3 rounded-full text-xl shadow-xl flex items-center gap-2">
                  <Calendar size={20} /> 22 AL 31 DIC
                </div>
                <div className="bg-black text-white px-6 py-3 rounded-full font-bold">¡ENTRADA LIBRE!</div>
              </div>

              <p className="mt-6 text-lg text-red-50 font-medium max-w-xl leading-relaxed">
                La festividad más antigua de Antioquia. Una mezcla de lo indígena, lo africano y lo español en un torbellino de máscaras de barro, música de candanga y tradición santafereña. ¡Cartel oficial confirmado con Paola Jara, Ñejo, Afrosound, Luis Mateus, Jhony Rivera, Hermanos Lebrón y Herbert Vargas!
              </p>

              <div className="mt-8 flex gap-4">
                <a href="#programacion" className="bg-black/80 text-white px-8 py-4 rounded-full font-black text-lg hover:scale-105 transition shadow-lg border border-white/20">
                  VER PROGRAMACIÓN <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative mt-12 lg:mt-0">
              <div className="relative aspect-4/5 rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] border-8 border-white/20 rotate-1 bg-red-900">
                <Image src={imgHero} alt="Fiesta de los Diablitos 2026 Santa Fe de Antioquia" fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-black font-black px-6 py-3 rounded-2xl -rotate-4 shadow-xl z-30">
                <span aria-hidden="true">👹</span> MÁSCARAS DE BARRO
              </div>
              <div className="absolute -top-4 -right-4 bg-white text-red-700 font-black px-6 py-3 rounded-2xl rotate-6 shadow-xl z-30">
                <span aria-hidden="true">🎭</span> DIABLURAS Y TRADICIÓN
              </div>
            </div>
          </div>
        </section>

        {/* INFO RÁPIDA */}
        <section aria-label="Resumen del evento" className="max-w-7xl mx-auto px-4 -mt-8 relative z-30 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { t: '10 Días de Tradición', d: 'Del 22 al 31 de diciembre', i: '📅' },
            { t: 'Conciertos Estelares', d: 'Paola Jara, Ñejo, Afrosound, Luis Mateus y más', i: '🌟' },
            { t: 'Sede Principal', d: 'Parque Principal de Santa Fe de Antioquia', i: '📍' },
          ].map((item) => (
            <div key={item.t} className="bg-white dark:bg-zinc-900 dark:border-zinc-800 rounded-2xl p-5 shadow-xl border border-red-200 dark:border-red-900/30 flex gap-4">
              <div className="text-3xl" aria-hidden="true">{item.i}</div>
              <div>
                <div className="font-black text-zinc-900 dark:text-white">{item.t}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">{item.d}</div>
              </div>
            </div>
          ))}
        </section>

        {/* ARTISTAS ESTELARES DESTACADOS */}
        <section className="max-w-7xl mx-auto px-4 pt-16 lg:pt-24">
          <div className="text-center mb-10">
            <span className="inline-block bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              🔥 Cartel Oficial Confirmado 2026
            </span>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-white">
              GRANDES CONCIERTOS ESTELARES
            </h2>
            <p className="mt-3 text-zinc-700 dark:text-zinc-300 text-lg font-medium">
              Todos los conciertos estelares se realizan en el <strong>Parque Principal</strong> con entrada libre.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {artistasEstelares.map((artista) => (
              <div key={artista.nombre} className="bg-gradient-to-br from-red-600 to-orange-500 text-white rounded-3xl p-5 shadow-xl border border-white/20 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-3xl" aria-hidden="true">🌟</span>
                    <span className="bg-black/40 text-white text-xs font-black px-3 py-1 rounded-full">
                      {artista.dia}
                    </span>
                  </div>
                  <div className="font-black text-2xl leading-tight drop-shadow-sm">{artista.nombre}</div>
                  <div className="text-sm font-bold text-yellow-200 mt-1">{artista.origen}</div>
                  <div className="text-xs text-red-100 mt-1">{artista.genero}</div>
                </div>
                <div className="mt-4 bg-white text-red-700 text-xs font-black uppercase px-3 py-1.5 rounded-full text-center shadow">
                  Parque Principal • Entrada Libre
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROGRAMACIÓN OFICIAL DÍA POR DÍA */}
        <section id="programacion" className="max-w-7xl mx-auto px-4 py-16 lg:py-24 scroll-mt-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-white">PROGRAMACIÓN OFICIAL DÍA POR DÍA</h2>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300 text-lg font-medium">Del 22 al 31 de diciembre de 2026 • Santa Fe de Antioquia</p>
          </div>

          <div className="space-y-8">
            {programacionOficial.map((dia) => (
              <article key={dia.fecha} className="bg-white dark:bg-zinc-900 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-lg border border-zinc-200">
                <div className={`bg-gradient-to-r ${dia.color} text-white p-5 flex flex-wrap items-center justify-between gap-4`}>
                  <div>
                    <span className="inline-block bg-black/30 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Diciembre 2026</span>
                    <h3 className="text-2xl md:text-3xl font-black leading-none mt-1 drop-shadow-md">{dia.fecha}</h3>
                  </div>
                  <div className="text-lg md:text-xl font-black text-white/95">{dia.titulo}</div>
                </div>

                <ul className="p-5 grid md:grid-cols-2 gap-4 bg-white dark:bg-zinc-900">
                  {dia.eventos.map((ev, j) => (
                    <li
                      key={j}
                      className={
                        ev.estelar
                          ? 'bg-red-50 dark:bg-red-950/40 border-2 border-red-500 rounded-2xl p-4 shadow-md col-span-1 md:col-span-2'
                          : 'bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl p-4'
                      }
                    >
                      <div className="flex gap-3">
                        <div className="text-2xl" aria-hidden="true">{ev.icon}</div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-xs font-black uppercase px-2 py-0.5 rounded ${ev.estelar ? 'bg-red-600 text-white' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'}`}>
                              {ev.tipo}
                            </span>
                            <span className="text-sm font-bold text-red-600 dark:text-red-400">{ev.hora}</span>
                          </div>
                          <div className={`font-black leading-tight mt-1 ${ev.estelar ? 'text-xl md:text-2xl text-red-700 dark:text-red-300' : 'text-lg text-zinc-900 dark:text-white'}`}>
                            {ev.titulo}
                          </div>
                          <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 shrink-0" /> {ev.lugar}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* HISTORIA Y TRADICIÓN */}
        <section className="bg-white dark:bg-zinc-900 py-16 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-black text-center text-zinc-900 dark:text-white mb-4">La Historia Detrás de la Máscara</h2>
            <p className="text-center text-zinc-600 dark:text-zinc-400 mb-12">Un legado de más de 370 años que se vive en las calles empedradas de Santa Fe de Antioquia.</p>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-red-500/50 before:to-transparent">
              
              {/* Timeline Item 1 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-900 bg-red-500 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  1
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-orange-50 dark:bg-zinc-800/50 border border-orange-200 dark:border-zinc-700 shadow-sm">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-1">El Origen (Antes de 1654)</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">Considerada una de las fiestas más antiguas de Colombia y del departamento de Antioquia, su origen se remonta a la época colonial. Se cree que nació cuando los esclavos africanos recibían permiso para celebrar al finalizar el año, expresando su identidad a través de disfraces, música y sátira.</p>
                </div>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-900 bg-orange-500 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  2
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-orange-50 dark:bg-zinc-800/50 border border-orange-200 dark:border-zinc-700 shadow-sm">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-1">La Mezcla de Culturas y la Candanga</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">Refleja una compleja mezcla de influencias indígenas, africanas y españolas. Esta fusión se manifiesta en la <strong className="text-zinc-900 dark:text-white">candanga</strong>: un conjunto musical de guitarras y tambores donde se improvisan versos al estilo de la trova paisa para satirizar la realidad local.</p>
                </div>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-900 bg-yellow-500 text-black font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  3
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-orange-50 dark:bg-zinc-800/50 border border-orange-200 dark:border-zinc-700 shadow-sm">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-1">Las Máscaras de Barro y las Diabluras</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">El uso de máscaras fabricadas con arcilla y pintadas a mano por los artesanos de la región representa la libertad de ser otro y hace alusión a las <strong className="text-zinc-900 dark:text-white">diabluras y travesuras</strong> con las que se divierten, más no a un ente como el diablo. Es un oficio que se transmite de abuelos a nietos, buscando preservar el anonimato que permitía que los diablitos festejaran diciendo: <strong className="text-zinc-900 dark:text-white">"¡adivine quién soy!"</strong>.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CÓMO LLEGAR Y DÓNDE QUEDARSE */}
        <section className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
          <div className="bg-white dark:bg-zinc-900 dark:border-zinc-800 rounded-3xl border border-zinc-200 shadow-lg p-6 md:p-10">
            <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Cómo llegar y dónde quedarte</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-8 text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <div>
                <h3 className="font-black text-lg text-zinc-900 dark:text-white">Ubicación del evento</h3>
                <p className="mt-2">El evento principal se realiza en el <strong>Parque Principal de Santa Fe de Antioquia</strong> y sus alrededores. Te recomendamos llegar temprano para encontrar parqueadero y un buen lugar en los desfiles.</p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 font-bold text-white hover:opacity-90 transition">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Ver ubicación en Google Maps
                </a>
              </div>
              <div>
                <h3 className="font-black text-lg text-zinc-900 dark:text-white">Dónde quedarte</h3>
                <p className="mt-2">Si vienes de otra ciudad, busca hoteles, hospedaje y fincas en nuestra <Link href="/municipios/santa-fe-de-antioquia" className="font-bold text-red-600 dark:text-red-400 hover:underline">guía de hospedaje</Link> o explora todas las <Link href="/categorias" className="font-bold text-red-600 dark:text-red-400 hover:underline">categorías del directorio</Link>.</p>
              </div>
            </div>

            {negocios.length > 0 && (
              <div className="mt-10">
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">Negocios Locales</h3>
                <div className="mt-4 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  {negocios.map((b) => (<BusinessCard key={b._id} business={b} showDescription={false} />))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* TEXTO + FAQ */}
        <section className="bg-zinc-900 dark:bg-black text-white py-16 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-black text-white">¿De qué trata la Fiesta de los Diablitos?</h2>
              <div className="mt-4 space-y-4 text-zinc-300 leading-relaxed">
                <p>La <strong className="text-white">Fiesta de los Diablitos</strong> es una manifestación cultural que forma parte del patrimonio histórico de Santa Fe de Antioquia y del occidente antioqueño. Durante esta fecha, las calles se llenan de color, máscaras de barro, música y tradición.</p>
                <p>Es importante aclarar que <strong className="text-white">no es una celebración pagana</strong>, y no hace alusión al diablo ni incluye la quema del diablo. Los diablitos representan las diabluras y travesuras con las que se divierten los participantes.</p>
                <p>Prepárate para disfrutar de comparsas, gastronomía local, artesanías y una programación musical oficial que este 2026 trae a Ñejo, Afrosound, Paola Jara, Luis Mateus, Jhony Rivera, Hermanos Lebrón y Herbert Vargas.</p>
              </div>
              <div className="mt-6 p-4 bg-zinc-800/70 rounded-xl border border-zinc-700 text-xs text-zinc-400">
                <strong className="text-zinc-200">Nota de rectificación:</strong> Ooasys acata y respeta la información oficial de la <em>Alcaldía de Santa Fe de Antioquia</em> y la <em>Corporación Fiesta del Diablito</em>, entidades que salvaguardan esta tradición. Corregimos cualquier referencia errónea sobre quema del diablo o celebraciones paganas.
              </div>
            </div>

            <div className="bg-zinc-800/50 rounded-3xl p-8 border border-zinc-700/50">
              <h2 className="font-black text-xl text-orange-400">Preguntas frecuentes</h2>
              <dl className="mt-6 space-y-4 text-sm text-zinc-300">
                {FAQS.map((faq) => (
                  <div key={faq.q}>
                    <dt className="font-bold text-white text-base">{faq.q}</dt>
                    <dd className="mt-1 text-zinc-400">{faq.a}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl p-4 font-black text-center shadow-lg">
                ¡PREPÁRATE PARA LA FIESTA!
              </div>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-12 px-4 text-center bg-[#FFFBEB] dark:bg-zinc-950">
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">Página informativa de Ooasys</p>
          <h2 className="font-black text-2xl mt-2 text-zinc-900 dark:text-white">¿Tienes un negocio local? ¡Inscríbelo en Ooasys!</h2>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Escríbenos por WhatsApp: 320 620 9817</a>
        </section>
      </main>
    </>
  );
}