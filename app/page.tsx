import {
  ArrowRight,
  Store,
  Sparkles,
  MapPin,
  Star,
  Users,
  Clock,
  Award,
  Zap,
  Gift,
  Snowflake,
  TreePine,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BusinessCard } from "@/components/BusinessCard";
import { Button } from "@/components/ui/button";
import { client } from "@/lib/sanity/client";
import { sanityFetch } from "@/lib/sanity/live";
import { MUNICIPALITIES_LIST_QUERY } from "@/lib/sanity/queries";
import { HomeSearch } from "@/components/HomeSearch";
import { Pagination } from "@/components/Pagination";
import { FestivalsBanner } from "@/components/FestivalsBanner";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.ooasys.com";

interface HomePageProps {
  searchParams: Promise<{
    search?: string;
    municipality?: string;
    page?: string;
  }>;
}

// ============================================================
// GENERACIÓN DINÁMICA DE METADATOS SEO NAVIDEÑO (DICIEMBRE 2026)
// ============================================================
export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const selectedMuniSlug = params.municipality || "";
  const page = Number(params.page) || 1;

  const municipalitiesResult = await sanityFetch({ query: MUNICIPALITIES_LIST_QUERY });
  const municipalitiesList = Array.isArray(municipalitiesResult?.data) ? municipalitiesResult.data : [];

  const currentMunicipality = municipalitiesList.find((m: any) => {
    const slugStr = typeof m.slug === "string" ? m.slug : m.slug?.current || "";
    return slugStr === selectedMuniSlug;
  });

  const muniName = currentMunicipality?.name;

  // Título optimizado para intención de búsqueda navideña, vacaciones y compras de diciembre
  const pageTitle = muniName
    ? `Navidad en ${muniName} 2026: Restaurantes, Fincas, Regalos y Turismo | Ooasys`
    : "Navidad en el Occidente Antioqueño 2026 | Guía de Fincas, Restaurantes y Regalos — Ooasys";

  // Descripción optimizada para CTR decembrino y palabras clave de temporada
  const pageDescription = muniName
    ? `Vive la Navidad y vacaciones de diciembre en ${muniName}, Antioquia. Encuentra fincas disponibles, cenas navideñas, alumbrados, regalos, licoreras y servicios con WhatsApp directo en Ooasys.`
    : "Planifica tu Navidad y vacaciones de fin de año 2026 en el Occidente Antioqueño. Descubre fincas en alquiler, restaurantes, regalos navideños, alumbrados y comercio local en Sopetrán, Santa Fe de Antioquia, San Jerónimo, Liborina y Olaya.";

  // Keywords estacionales y locales
  const keywords = muniName
    ? [
        `Navidad en ${muniName} 2026`,
        `fincas en ${muniName} diciembre`,
        `restaurantes en ${muniName} Navidad`,
        `alumbrados navideños ${muniName}`,
        `regalos de Navidad ${muniName}`,
        `turismo ${muniName} Antioquia`,
        `guía comercial ${muniName}`,
        "Ooasys",
      ]
    : [
        "Navidad Occidente Antioqueño 2026",
        "fincas en Sopetrán diciembre",
        "Navidad en Santa Fe de Antioquia",
        "vacaciones San Jerónimo diciembre",
        "alumbrados navideños Antioquia",
        "cenas navideñas y restaurantes Occidente Antioqueño",
        "regalos de Navidad Sopetrán",
        "directorio comercial Occidente Antioqueño",
        "Ooasys",
      ];

  const canonicalParams = new URLSearchParams();
  if (selectedMuniSlug) canonicalParams.set("municipality", selectedMuniSlug);
  if (page > 1) canonicalParams.set("page", page.toString());

  const canonicalPath = canonicalParams.toString() ? `/?${canonicalParams.toString()}` : "/";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    alternates: {
      canonical: `${APP_URL}${canonicalPath}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `${APP_URL}${canonicalPath}`,
      siteName: "Ooasys · Edición Navidad 2026",
      locale: "es_CO",
      type: "website",
      images: [
        {
          url: `${APP_URL}/ooasys.webp`,
          width: 1200,
          height: 630,
          alt: `Especial de Navidad y Guía Turística en ${muniName || "el Occidente Antioqueño"} — Ooasys`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [`${APP_URL}/ooasys.webp`],
    },
  };
}

// ============================================================
// COMPONENTE DE PÁGINA PRINCIPAL (TEMÁTICA NAVIDEÑA)
// ============================================================
export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const selectedMuniSlug = params.municipality || "";
  const currentPage = Math.max(Number(params.page) || 1, 1);
  const PAGE_SIZE = 9;

  const municipalitiesResult = await sanityFetch({ query: MUNICIPALITIES_LIST_QUERY });
  const municipalitiesList = Array.isArray(municipalitiesResult?.data) ? municipalitiesResult.data : [];

  const currentMunicipality = municipalitiesList.find((m: any) => {
    const slugStr = typeof m.slug === "string" ? m.slug : m.slug?.current || "";
    return slugStr === selectedMuniSlug;
  });
  const currentMuniName = currentMunicipality?.name || "";

  let featuredBusinesses = [];
  let hasMore = false;

  try {
    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    if (selectedMuniSlug) {
      const allBusinesses = await client.fetch(
        `*[_type == "business" && isFeatured == true && municipality->slug.current == $muniSlug] | order(createdAt desc) {
          _id,
          _type,
          name,
          "slug": slug,
          "logo": logo { asset, alt },
          description,
          status,
          rating,
          address,
          municipality->{ _id, name, "slug": slug },
          category->{ _id, name, "slug": slug, icon },
          isFeatured,
          createdAt
        }`,
        { muniSlug: selectedMuniSlug }
      );
      featuredBusinesses = allBusinesses.slice(start, end);
      hasMore = end < allBusinesses.length;
    } else {
      const allBusinesses = await client.fetch(
        `*[_type == "business" && isFeatured == true] | order(createdAt desc) {
          _id,
          _type,
          name,
          "slug": slug,
          "logo": logo { asset, alt },
          description,
          status,
          rating,
          address,
          municipality->{ _id, name, "slug": slug },
          category->{ _id, name, "slug": slug, icon },
          isFeatured,
          createdAt
        }`
      );
      featuredBusinesses = allBusinesses.slice(start, end);
      hasMore = end < allBusinesses.length;
    }
  } catch (error) {
    console.error("Error al consultar negocios en Sanity:", error);
  }

  const features = [
    {
      icon: <Gift className="h-5 w-5" aria-hidden="true" />,
      title: "Regalos y Compras Navideñas",
      description: "Apoya el comercio local encontrando detalles, moda y promociones de diciembre sin salir de la región.",
    },
    {
      icon: <TreePine className="h-5 w-5" aria-hidden="true" />,
      title: "Fincas y Turismo de Fin de Año",
      description: "Alojamientos verificados, restaurantes y planes navideños para disfrutar en familia o con amigos.",
    },
    {
      icon: <Clock className="h-5 w-5" aria-hidden="true" />,
      title: "Horarios Especiales de Diciembre",
      description: "Consulta horarios festivos, novenas, alumbrados y disponibilidad actualizada en tiempo real.",
    },
    {
      icon: <Users className="h-5 w-5" aria-hidden="true" />,
      title: "Reserva Directa por WhatsApp",
      description: "Cotiza cenas navideñas, hospedaje o domicilios directamente con cada establecimiento sin comisiones.",
    },
  ];

  const currentSearchParams: Record<string, string | undefined> = {};
  if (selectedMuniSlug) currentSearchParams.municipality = selectedMuniSlug;

  // Datos estructurados JSON-LD para reforzar posicionamiento SEO local y navideño
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ooasys · Guía Comercial y Navideña del Occidente Antioqueño",
    url: APP_URL,
    description:
      "Directorio comercial y turístico especial de Navidad 2026 en Sopetrán, Santa Fe de Antioquia, San Jerónimo, Liborina y Olaya.",
    inLanguage: "es-CO",
    potentialAction: {
      "@type": "SearchAction",
      target: `${APP_URL}/business?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  // Copos decorativos ligeros (CSS puro, sin JS extra en cliente)
  const snowflakes = [
    { left: "6%", delay: "0s", dur: "14s", size: "text-sm" },
    { left: "18%", delay: "3s", dur: "18s", size: "text-base" },
    { left: "31%", delay: "6s", dur: "15s", size: "text-xs" },
    { left: "47%", delay: "1.5s", dur: "19s", size: "text-sm" },
    { left: "63%", delay: "4.5s", dur: "16s", size: "text-base" },
    { left: "78%", delay: "2s", dur: "17s", size: "text-xs" },
    { left: "91%", delay: "5.5s", dur: "15s", size: "text-sm" },
  ];

  return (
    <div
      className="relative min-h-screen bg-linear-to-b from-[#FFFDF9] via-[#FDF6EC] to-[#F7EFE4] dark:from-[#120D0D] dark:via-[#191312] dark:to-[#111614]"
      suppressHydrationWarning
    >
      {/* JSON-LD SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Franja superior festiva de temporada */}
      <div className="bg-linear-to-r from-[#991B1B] via-[#B91C1C] to-[#065F46] px-4 py-2 text-center text-xs sm:text-sm font-medium text-white shadow-sm">
        <span className="inline-flex flex-wrap items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-[#FDE047] shrink-0" aria-hidden="true" />
          <span>
            🎄 <strong>Especial Navidad 2026:</strong> Encuentra restaurantes, hoteles, fincas, licoreras, regalos y mucho más en el Occidente Antioqueño
          </span>
          <Link
            href={selectedMuniSlug ? `/business?municipality=${selectedMuniSlug}` : "/business"}
            className="underline decoration-[#FDE047] underline-offset-2 font-bold text-[#FEF08A] hover:text-white transition-colors"
          >
            Explorar ofertas →
          </Link>
        </span>
      </div>

      {/* Capa sutil de nieve navideña (no bloquea clics) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {snowflakes.map((flake, i) => (
          <span
            key={i}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.dur,
            }}
            className={`xmas-snow absolute -top-6 select-none text-[#DC2626]/25 dark:text-[#FDE68A]/30 ${flake.size}`}
          >
            ❄
          </span>
        ))}
      </div>

      <Navbar municipalities={municipalitiesList} />

      <main id="main">
        {/* Hero Section Navideño */}
        <section className="relative overflow-hidden py-14 md:py-22 lg:py-28" aria-labelledby="hero-heading">
          {/* Luces navideñas difuminadas (Rojo festivo, Dorado y Verde pino) */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-[#DC2626]/15 dark:bg-[#DC2626]/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 hidden lg:block" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D97706]/20 dark:bg-[#F59E0B]/15 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 hidden lg:block" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-[#059669]/10 rounded-full blur-3xl" />

          <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-[#DC2626]/25 bg-linear-to-r from-[#DC2626]/10 via-[#F59E0B]/15 to-[#059669]/10 dark:border-[#F59E0B]/30 dark:from-[#991B1B]/40 dark:to-[#065F46]/40 px-4 py-2 text-sm font-semibold text-[#991B1B] dark:text-[#FDE68A] shadow-sm backdrop-blur-sm">
                <Snowflake className="h-4 w-4 text-[#DC2626] dark:text-[#FBBF24]" aria-hidden="true" />
                Guía Navideña y Turística 2026 — Occidente Antioqueño
              </div>

              <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading tracking-tight text-[#1C1917] dark:text-white">
                {selectedMuniSlug && currentMuniName ? (
                  <>
                    Vive la Navidad en{" "}
                    <span className="bg-linear-to-r from-[#DC2626] via-[#D97706] to-[#059669] bg-clip-text text-transparent">
                      {currentMuniName}
                    </span>
                  </>
                ) : (
                  <>
                    Tu guía de Navidad y turismo{" "}
                    <span className="bg-linear-to-r from-[#DC2626] via-[#D97706] to-[#059669] bg-clip-text text-transparent">
                      cerca de ti
                    </span>
                  </>
                )}
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-[#44403C] dark:text-[#E7E5E4]">
                {selectedMuniSlug && currentMuniName
                  ? `Encuentra fincas para diciembre, cenas navideñas, alumbrados, regalos y los mejores comercios de ${currentMuniName}.`
                  : "Descubre fincas disponibles, restaurantes para cenas navideñas, alumbrados, regalos y comercio local en Sopetrán, Santa Fe de Antioquia, San Jerónimo, Liborina y Olaya."}
              </p>

              <div className="mt-8 md:mt-10 max-w-3xl mx-auto">
                <HomeSearch municipalities={municipalitiesList} />
              </div>

              {/* Banner de festividades si está disponible */}
              <div className="mt-6">
                <FestivalsBanner />
              </div>

              <div className="mt-12 md:mt-14 flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16 text-center">
                <div className="group cursor-default min-w-25">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#DC2626] dark:text-[#F87171] transition-all group-hover:scale-105">+110</p>
                  <p className="text-xs sm:text-sm text-[#78716C] dark:text-[#A8A29E]">Comercios en Navidad</p>
                </div>
                <div className="group cursor-default min-w-25">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#D97706] dark:text-[#FBBF24] transition-all group-hover:scale-105">+5</p>
                  <p className="text-xs sm:text-sm text-[#78716C] dark:text-[#A8A29E]">Destinos con Alumbrado</p>
                </div>
                <div className="group cursor-default min-w-25">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#059669] dark:text-[#34D399] transition-all group-hover:scale-105">+8k</p>
                  <p className="text-xs sm:text-sm text-[#78716C] dark:text-[#A8A29E]">Turistas y Compradores</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section Navideña */}
        <section className="py-12 md:py-16 lg:py-20 bg-white/70 dark:bg-[#191312]/80 border-y border-[#FDE68A]/40 dark:border-[#7F1D1D]/30" aria-labelledby="features-heading">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 md:mb-12 lg:mb-16">
              <h2 id="features-heading" className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-[#1C1917] dark:text-white">
                Todo para tus compras y vacaciones de diciembre en Ooasys
              </h2>
              <p className="mt-3 text-base text-[#78716C] dark:text-[#A8A29E] max-w-2xl mx-auto">
                Conectamos a turistas y familias de la región con los mejores planes, regalos y servicios de fin de año.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, idx) => (
                <article
                  key={idx}
                  className="group rounded-2xl border border-[#E7E5E4] dark:border-[#44403C] bg-white dark:bg-[#231B1A] p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-[#DC2626]/40 dark:hover:border-[#F59E0B]/40"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-[#DC2626]/15 to-[#F59E0B]/15 text-[#DC2626] dark:text-[#FBBF24] transition-all duration-300 group-hover:from-[#DC2626] group-hover:to-[#B91C1C] group-hover:text-white">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold font-heading text-[#1C1917] dark:text-white text-lg">{feature.title}</h3>
                  <p className="mt-2 text-sm text-[#78716C] dark:text-[#A8A29E]">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de Negocios Destacados en Navidad */}
        <section className="py-12 md:py-16 lg:py-20 bg-linear-to-br from-[#FDF6EC] to-white dark:from-[#1F1716] dark:to-[#120D0D]" aria-labelledby="featured-heading">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 md:mb-10 lg:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#DC2626]/10 dark:bg-[#DC2626]/25 px-3 py-1 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] mb-4">
                  <Award className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" /> Recomendados de Navidad y Fin de Año
                </div>
                <h2 id="featured-heading" className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-[#1C1917] dark:text-white">
                  {selectedMuniSlug
                    ? `Favoritos de Navidad en ${currentMuniName || "la zona"}`
                    : "Comercios y Planes Destacados esta Navidad"}
                </h2>
                <p className="mt-2 text-sm md:text-base text-[#78716C] dark:text-[#A8A29E] max-w-2xl">
                  {selectedMuniSlug
                    ? `Restaurantes, fincas, tiendas de regalos y servicios más recomendados en ${currentMuniName} para diciembre.`
                    : "Los establecimientos comerciales y turísticos más buscados del Occidente Antioqueño en temporada navideña."}
                </p>
              </div>
              <Button
                variant="outline"
                asChild
                className="group border-[#DC2626]/40 text-[#B91C1C] dark:border-[#F59E0B]/40 dark:text-[#FBBF24] hover:bg-[#DC2626]/10 hover:border-[#DC2626] w-fit"
              >
                <Link href={selectedMuniSlug ? `/business?municipality=${selectedMuniSlug}` : "/business"}>
                  Ver todos los comercios
                  <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {featuredBusinesses.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                  {featuredBusinesses.map((business: any) => (
                    <BusinessCard key={business._id} business={business} />
                  ))}
                </div>

                <div className="mt-10">
                  <Pagination
                    page={currentPage}
                    hasMore={hasMore}
                    basePath="/"
                    searchParams={currentSearchParams}
                  />
                </div>
              </>
            ) : (
              <EmptyBlock
                icon={<Gift className="h-8 w-8" aria-hidden="true" />}
                title={
                  selectedMuniSlug && currentMuniName
                    ? `No hay comercios inscritos aún en ${currentMuniName}`
                    : "No se encontraron comercios registrados"
                }
                description="Muy pronto verás nuevas recomendaciones navideñas y locales publicadas para esta zona."
              />
            )}
          </div>
        </section>

        {/* CTA Section Navideño */}
        <section className="py-16 md:py-20 lg:py-24" aria-labelledby="cta-heading">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-linear-to-br from-[#991B1B] via-[#7F1D1D] to-[#064E3B] p-8 md:p-12 lg:p-16 shadow-2xl border border-[#F59E0B]/30">
              <div className="absolute top-0 right-0 w-56 md:w-72 h-56 md:h-72 bg-[#F59E0B]/25 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-56 md:w-72 h-56 md:h-72 bg-[#10B981]/25 rounded-full blur-3xl" />

              <div className="relative z-10 max-w-2xl lg:max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/25 backdrop-blur-sm px-3 md:px-4 py-1.5 text-xs md:text-sm font-semibold text-[#FDE68A] mb-4 md:mb-6">
                  <Zap className="h-3.5 w-3.5 md:h-4 md:w-4 text-[#FDE047]" aria-hidden="true" /> Aprovecha la temporada alta de diciembre
                </div>
                <h2 id="cta-heading" className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-white">
                  ¿Tienes un negocio, finca o emprendimiento esta Navidad?
                </h2>
                <p className="mt-3 md:mt-4 text-base md:text-lg text-[#FEF3C7]">
                  Miles de turistas y familias buscan dónde comer, hospedarse y comprar regalos en diciembre. Publica tu negocio y recibe clientes directo a tu WhatsApp.
                </p>
                <Button size="lg" className="mt-6 md:mt-8 shadow-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1C1917] font-bold" asChild>
                  <Link href="/dashboard">
                    Registrar negocio gratis
                    <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes xmasFall {
          0% {
            transform: translateY(-5vh) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateY(105vh) rotate(360deg);
            opacity: 0;
          }
        }
        .xmas-snow {
          animation-name: xmasFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-snow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

function EmptyBlock({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-[#E7E5E4] dark:border-[#44403C] bg-white dark:bg-[#231B1A] p-8 md:p-12 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDF6EC] dark:bg-[#44403C] text-[#DC2626] dark:text-[#FBBF24]">
        {icon}
      </div>
      <h3 className="text-lg md:text-xl font-semibold font-heading text-[#1C1917] dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-[#78716C] dark:text-[#A8A29E] max-w-md mx-auto">{description}</p>
    </div>
  );
}