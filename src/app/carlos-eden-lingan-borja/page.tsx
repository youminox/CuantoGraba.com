import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: {
    absolute: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  },
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador, propietario legal y responsable editorial de CuantoGraba.com, guía especializada en cámaras de seguridad, NVR y almacenamiento de vídeo.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
    description:
      "Titularidad legal, transparencia editorial y trayectoria del fundador de CuantoGraba.com.",
    siteName: SITE_DOMAIN,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${CANONICAL_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Fundador, Propietario Legal y Responsable Editorial de ${SITE_DOMAIN}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      knowsAbout: [
        "Cámaras de seguridad domésticas Wi-Fi, PoE y solares",
        "Grabadores NVR, DVR y sistemas de videovigilancia sin cuotas",
        "Cálculo de almacenamiento de vídeo H.264 y H.265",
        "Discos duros CMR 24/7 y tarjetas microSD High Endurance",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <section className="cg-stage py-14 sm:py-18">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-300">
            <Link href="/" className="transition-colors hover:text-white">
              Inicio
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-emerald-300">Propietario y Dirección Editorial</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                Transparencia Editorial E-E-A-T · {SITE_DOMAIN}
              </span>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {LEGAL_OWNER.fullName}{" "}
                <span className="text-[#38bdf8]">({LEGAL_OWNER.publicName})</span>
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Propietario legal, fundador y responsable editorial de{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong>, plataforma independiente en
                español diseñada para ayudarte a calcular exactamente cuánto graban tus cámaras de
                seguridad y elegir el hardware adecuado sin pagar cuotas innecesarias.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                  Ficha Oficial de Titularidad
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Titular legal</dt>
                    <dd className="text-right font-semibold text-white">{LEGAL_OWNER.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Nombre público</dt>
                    <dd className="text-right font-semibold text-sky-300">
                      {LEGAL_OWNER.publicName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Domicilio</dt>
                    <dd className="text-right text-slate-200">{LEGAL_OWNER.city}</dd>
                  </div>
                  <div className="flex justify-between gap-3 pt-0.5">
                    <dt className="text-slate-400">Contacto directo</dt>
                    <dd className="text-right font-mono text-xs text-emerald-300">
                      <a
                        href={`mailto:${LEGAL_OWNER.email}`}
                        className="underline decoration-emerald-400/60 underline-offset-4 hover:text-white"
                      >
                        {LEGAL_OWNER.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="tech-card space-y-4 p-6 sm:p-8">
              <span className="eyebrow">Por qué creamos {SITE_DOMAIN}</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Ayudarte a resolver tus dudas de videovigilancia y almacenamiento con honestidad
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Al instalar cámaras de seguridad en casa, en una finca o en un pequeño negocio, casi
                siempre aparecen las mismas frustraciones: tarjetas microSD normales que dejan de
                grabar a los dos meses, discos duros que pierden fotogramas en un NVR, suscripciones
                mensuales inesperadas o cálculos poco realistas sobre cuántos días caben realmente en
                128 GB o 4 TB.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Creé <strong>{SITE_DOMAIN}</strong> con el propósito real de ofrecer herramientas
                claras y comparativas honestas para cualquier lector hispanohablante. Con nuestra
                calculadora interactiva y nuestras guías paso a paso sobre cámaras Reolink, TP-Link
                Tapo, EZVIZ, Eufy, Xiaomi y Ring, además de discos duros WD Purple, Seagate SkyHawk
                y memorias High Endurance, queremos que tomes mejores decisiones de compra y montes
                un sistema fiable desde el primer día.
              </p>
            </section>

            <section className="tech-card space-y-4 p-6 sm:p-8">
              <span className="eyebrow">Respaldo y Experiencia Empresarial</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Trayectoria profesional y proyectos liderados por Charlie Lingan
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Mi labor como emprendedor digital y gestor de proyectos especializados me ha llevado
                a impulsar iniciativas empresariales sólidas en distintos sectores, entre ellas{" "}
                <strong>You Minox</strong>, <strong>Venzzio</strong> y <strong>Proflimsa</strong>,
                proyectos que reflejan un compromiso sostenido con la calidad operativa, la atención
                transparente al cliente y la creación de soluciones útiles a largo plazo.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Esa misma filosofía rige en {SITE_DOMAIN}: transparencia total en el cumplimiento de
                las normas de <strong>Google AdSense</strong>, el{" "}
                <strong>Acuerdo Operativo de Amazon Afiliados</strong> y los criterios de calidad{" "}
                <strong>E-E-A-T</strong> de Google. Si deseas conocer más sobre mi trayectoria,
                artículos y portafolio de proyectos digitales, puedes visitar mi sitio web oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-[#0284c7] underline decoration-[#0ea5e9]/60 underline-offset-4 transition-colors hover:text-[#07111d]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </section>

            <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/40 p-6 sm:p-8 space-y-4">
              <span className="eyebrow">Compromiso y Contacto Directo</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                ¿Tienes dudas, sugerencias o consultas sobre {SITE_DOMAIN}?
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Si necesitas aclarar cualquier dato técnico, reportar una actualización de firmware
                en algún modelo de cámara o consultar cualquier aspecto editorial o legal del sitio,
                puedes escribirme directamente al correo{" "}
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-bold text-[#0284c7] underline underline-offset-4 hover:text-[#07111d]"
                >
                  {LEGAL_OWNER.email}
                </a>
                . Leo y respondo personalmente las consultas relevantes.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/calculadora/" className="btn btn-cyan text-sm">
                  Abrir Calculadora de Grabación
                </Link>
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-[#0ea5e9]"
                >
                  Ver Metodología Editorial
                </Link>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="tech-card p-6 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Referencias Empresariales
              </p>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-display font-bold text-slate-900">You Minox</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Proyecto de comercio electrónico y marca especializada gestionada con foco en
                    experiencia de usuario.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-display font-bold text-slate-900">Venzzio</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Iniciativa comercial orientada a venta directa y posicionamiento digital.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-display font-bold text-slate-900">Proflimsa</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Empresa de trayectoria consolidada en servicios profesionales y operación
                    empresarial en Perú.
                  </p>
                </li>
              </ul>
            </div>

            <div className="tech-card p-6 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Documentación Legal de {SITE_DOMAIN}
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <Link href="/aviso-de-afiliados/" className="font-semibold text-[#0284c7] hover:underline">
                  Aviso de Afiliados de Amazon →
                </Link>
                <Link href="/politica-de-privacidad/" className="font-semibold text-[#0284c7] hover:underline">
                  Política de Privacidad →
                </Link>
                <Link href="/terminos-y-condiciones/" className="font-semibold text-[#0284c7] hover:underline">
                  Términos y Condiciones →
                </Link>
                <Link href="/aviso-legal/" className="font-semibold text-[#0284c7] hover:underline">
                  Aviso Legal y Contacto →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
