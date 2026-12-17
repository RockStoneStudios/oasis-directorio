import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { getBusinesses } from '@/actions/getBusinesses';
import { BusinessCard } from '@/components/BusinessCard';

export const revalidate = 3600; 

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.ooasys.com';
const pageUrl = `${baseUrl}/fiesta-de-los-diablitos`;
const ogImage = '/los-diablitos.jpeg'; // 👈 Asegúrate de que esta sea la imagen buena
const imgHero = '/diablosss.jpg';       // 👈 Asegúrate de que esta sea la imagen buena (sin cachos)

const WHATSAPP_URL = 'https://wa.me/573206209817?text=Hola%2C%20quiero%20inscribir%20mi%20negocio%20en%20Ooasys';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Parque+Principal+Santa+Fe+de+Antioquia';

// 👇 SEO CORREGIDO (Sin "carnaval" ni "quema del diablo", respetando la tradición)
const title = 'Fiesta de los Diablitos 2026 en Santa Fe de Antioquia: Tradición, Historia y Artistas';
const description =
  'Descubre la Fiesta de los Diablitos en Santa Fe de Antioquia, una de las festividades más antiguas de Colombia con más de 370 años de patrimonio cultural. Conoce la candanga, las máscaras de barro y las fechas (22 al 31 de diciembre de 2026). Artistas confirmados: Paola Jara, Ñejo, Afrosound, Jhony Rivera, Luis Mateus, Hermanos Lebrón y Evert Vargas.';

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
    description: 'Una de las festividades más antiguas de Colombia. Más de 370 años de historia, máscaras de barro y la tradicional candanga. Del 22 al 31 de diciembre. ¡Artistas confirmados: Paola Jara, Ñejo, Afrosound y más!',
    url: pageUrl,
    siteName: 'Ooasys',
    type: 'website',
    locale: 'es_CO',
    images: [{ url: ogImage, width: 1200, height: 630, alt: 'Fiesta de los Diablitos 2026 - Tradición de Santa Fe de Antioquia' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'Una de las festividades más antiguas de Colombia. Más de 370 años de historia. Del 22 al 31 de diciembre. Artistas confirmados: Paola Jara, Ñejo, Afrosound, Luis Mateus y más.',
    images: [ogImage],
  },
};

const artistasConfirmados = [
  { nombre: 'Jhony Rivera', origen: 'Colombia 🇨🇴', genero: 'Música Popular' },
  { nombre: 'Afrosound', origen: 'Colombia 🇨🇴', genero: 'Tropical / Salsa' },
  { nombre: 'Paola Jara', origen: 'Colombia 🇨🇴', genero: 'Música Popular' },
  { nombre: 'Luis Mateus', origen: 'Colombia 🇨🇴', genero: 'Música Popular' },
  { nombre: 'Hermanos Lebrón', origen: 'Colombia / Puerto Rico 🇵🇷', genero: 'Salsa' },
  { nombre: 'Ñejo', origen: 'Puerto Rico 🇵🇷', genero: 'Reggaetón / Urbano' },
  { nombre: 'Evert Vargas', origen: 'Colombia 🇨🇴', genero: 'Popular / Tropical' },
];

const programa = [
  {
    dia: 'Del 22 al 31 de diciembre',
    fecha: 'Fiesta de los Diablitos',
    color: 'bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500', 
    eventos: [
      { 
        hora: 'Próximamente', 
        titulo: 'Programación Oficial en Camino', 
        desc: 'La Corporación Fiesta del Diablito está ultimando detalles de horarios y actividades de esta gran celebración.', 
        icon: '⏳',
        destacado: true 
      },
      { hora: 'Por confirmar horario', titulo: 'Desfile y Comparsas', desc: 'Tradicional recorrido por las calles principales con las máscaras de barro y las diabluras.', icon: '👹' },
      { hora: 'Por confirmar fecha', titulo: 'Conciertos y Música en Vivo', desc: 'Cartel confirmado: Jhony Rivera, Afrosound, Paola Jara, Luis Mateus, Hermanos Lebrón, Ñejo y Evert Vargas.', icon: '🎤' },
      { hora: 'Por confirmar horario', titulo: 'Danzas y Candanga', desc: 'La música tradicional de guitarras y tambores, con versos improvisados al estilo de la trova paisa.', icon: '🪕' },
    ],
  },
];

const FAQS = [
  { q: '¿Cuál es el origen de la Fiesta de los Diablitos?', a: 'Nació antes de 1654. Se cree que su origen está ligado a la época de los esclavos africanos, quienes al finalizar el año recibían permiso para celebrar y expresar su identidad mediante disfraces, música, danza y sátira.' },
  { q: '¿Cuándo es la Fiesta de los Diablitos 2026?', a: 'Se celebra del 22 al 31 de diciembre de 2026. Es una de las festividades más antiguas de Antioquia y de Colombia, con más de 370 años de historia.' },
  { q: '¿Dónde se celebra la Fiesta de los Diablitos?', a: 'En el municipio de Santa Fe de Antioquia. El evento central se realiza en el Parque Principal y sus alrededores.' },
  { q: '¿Hay que pagar entrada?', a: 'La mayoría de los eventos y desfiles son de entrada libre y para toda la familia. Los conciertos nocturnos pueden tener restricciones de edad.' },
  { q: '¿Qué es la candanga?', a: 'Es un conjunto musical tradicional de la región, acompañado de guitarras y tambores. En las danzas callejeras, hombres y mujeres improvisan versos al estilo de la trova paisa para comentar, criticar o satirizar hechos del entorno local.' },
  { q: '¿La fiesta hace alusión al diablo?', a: 'No. Los diablitos hacen alusión a las diabluras y travesuras con las que se divierten, más no a un ente como el diablo. No es una fiesta pagana ni incluye la quema del diablo (esa práctica corresponde a otras celebraciones como la de Riosucio, Caldas).' },
  { q: '¿Qué artistas se presentarán en la Fiesta de los Diablitos 2026?', a: 'El cartel confirmado incluye a Jhony Rivera, Afrosound, Paola Jara, Luis Mateus, Hermanos Lebrón, Ñejo (Puerto Rico) y Evert Vargas. La organización irá revelando los horarios exactos de cada presentación.' },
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
    description: 'Una de las festividades más antiguas de Colombia con más de 370 años de historia. Celebración tradicional y cultural en Santa Fe de Antioquia. Música, desfiles, la candanga y tradición del 22 al 31 de diciembre de 2026.',
    startDate: '2026-12-22T10:00:00-05:00',
    endDate: '2026-12-31T23:59:00-05:00',
    url: pageUrl,
    inLanguage: 'es-CO',
    isAccessibleForFree: true,
    image: [`${baseUrl}${ogImage}`],
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    performer: [
      { '@type': 'Person', name: 'Jhony Rivera' },
      { '@type': 'PerformingGroup', name: 'Afrosound' },
      { '@type': 'Person', name: 'Paola Jara' },
      { '@type': 'Person', name: 'Luis Mateus' },
      { '@type': 'PerformingGroup', name: 'Hermanos Lebrón' },
      { '@type': 'Person', name: 'Ñejo' },
      { '@type': 'Person', name: 'Evert Vargas' },
      { '@type': 'PerformingGroup', name: 'La Candanga y agrupaciones locales de Santa Fe de Antioquia' }
    ],
    location: {
      '@type': 'Place',
      name: 'Parque Principal Santa Fe de Antioquia',
      address: { '@type': 'PostalAddress', streetAddress: 'Parque Principal', addressLocality: 'Santa Fe de Antioquia', addressRegion: 'Antioquia', addressCountry: 'CO' },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Corporación Fiesta del Diablito',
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
                <span aria-hidden="true">📍</span> SANTA FE DE ANTIOQUIA • DICIEMBRE 2026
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
                Una de las festividades más antiguas de Colombia. Una celebración que mezcla lo indígena, lo africano y lo español en un torbellino de máscaras de barro, música de candanga y tradición. ¡Cartel confirmado con Paola Jara, Ñejo, Afrosound, Luis Mateus y más!
              </p>

              <div className="mt-8 flex gap-4">
                <a href="#programacion" className="bg-black/80 text-white px-8 py-4 rounded-full font-black text-lg hover:scale-105 transition shadow-lg border border-white/20">
                  VER ARTISTAS <span aria-hidden="true">↓</span>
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
            { t: 'Desfiles y Comparsas', d: 'Por confirmar horario', i: '👹' },
            { t: 'Música en Vivo', d: 'Paola Jara, Ñejo, Afrosound y más', i: '🎸' },
            { t: 'Tradición', d: 'Candanga, máscaras de barro y diabluras', i: '🎭' },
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

        {/* PROGRAMACIÓN */}
        <section id="programacion" className="max-w-7xl mx-auto px-4 py-16 lg:py-24 scroll-mt-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-white">PROGRAMACIÓN OFICIAL</h2>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300 text-lg font-medium">Estos son los artistas confirmados. Pronto se revelarán los horarios exactos de cada presentación.</p>
          </div>

          {/* ARTISTAS CONFIRMADOS */}
          <div className="mb-12 bg-white dark:bg-zinc-900 rounded-3xl p-6 md:p-8 shadow-lg border border-orange-200 dark:border-zinc-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="inline-block bg-emerald-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                  ✅ Cartel Confirmado
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white">
                  Artistas Invitados
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  La organización confirmó este gran cartel para la edición 2026.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
              {artistasConfirmados.map((artista) => (
                <div key={artista.nombre} className="bg-orange-50 dark:bg-zinc-800/80 border border-orange-200 dark:border-zinc-700 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-2xl mb-2" aria-hidden="true">🎤</div>
                    <div className="font-black text-lg text-zinc-900 dark:text-white leading-tight">{artista.nombre}</div>
                    <div className="text-xs font-bold text-orange-700 dark:text-orange-400 mt-1">{artista.origen}</div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{artista.genero}</div>
                  </div>
                  <div className="mt-3 inline-block bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase px-2 py-1 rounded text-center">
                    Confirmado
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {programa.map((dia) => (
              <article key={`${dia.fecha}`} className="lg:col-span-3 bg-white dark:bg-zinc-900 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-lg border border-zinc-200 flex flex-col">
                <div className={`${dia.color} text-white p-5 drop-shadow-sm`}>
                  <h3>
                    <span className="block text-2xl font-black leading-none mt-1 drop-shadow-md">{dia.dia.toUpperCase()}</span>
                    <span className="block text-xl font-black leading-none mt-1 drop-shadow-md">{dia.fecha}</span>
                  </h3>
                </div>
                <ul className="p-5 space-y-5 flex-1 grid md:grid-cols-2 gap-6 bg-white dark:bg-zinc-900">
                  {dia.eventos.map((ev, j) => (
                    <li key={j} className={ev.destacado ? 'bg-orange-50 dark:bg-zinc-800/80 border-2 border-dashed border-orange-400 dark:border-orange-500/50 -mx-2 px-5 py-4 rounded-xl shadow-sm' : 'px-2'}>
                      <div className="flex gap-3">
                        <div className="text-2xl" aria-hidden="true">{ev.icon}</div>
                        <div className="flex-1">
                          <div className={`font-bold ${ev.destacado ? 'text-orange-600 dark:text-orange-400' : 'text-red-600 dark:text-red-400'}`}>{ev.hora}</div>
                          <div className="font-black leading-tight text-lg text-zinc-900 dark:text-white">{ev.titulo}</div>
                          {ev.desc && (<div className="text-sm mt-1 leading-snug text-zinc-600 dark:text-zinc-400">{ev.desc}</div>)}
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
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-1">La Mezcla de Culturas</h3>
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
                <p className="mt-2">El evento principal se realiza en el Parque Principal de Santa Fe de Antioquia y sus alrededores. Te recomendamos llegar temprano para encontrar parqueadero y un buen lugar en los desfiles.</p>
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
                <p>Es importante aclarar que <strong className="text-white">no es una celebración pagana ni un carnaval</strong>, y no hace alusión al diablo ni incluye la quema del diablo. Los diablitos representan las diabluras y travesuras con las que se divierten los participantes.</p>
                <p>Prepárate para disfrutar de comparsas, gastronomía local, artesanías y una programación musical que este 2026 promete ser histórica con artistas confirmados como Paola Jara, Ñejo, Afrosound, Jhony Rivera, Luis Mateus, Hermanos Lebrón y Evert Vargas.</p>
              </div>
              <div className="mt-6 p-4 bg-zinc-800/70 rounded-xl border border-zinc-700 text-xs text-zinc-400">
                <strong className="text-zinc-200">Nota de rectificación:</strong> Ooasys acata y respeta la información oficial de la <em>Corporación Fiesta del Diablito</em>, entidad que salvaguarda esta tradición. Corregimos cualquier referencia errónea sobre quema del diablo o celebraciones paganas.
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