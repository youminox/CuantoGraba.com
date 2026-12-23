import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}` },
  description:
    "Conoce cómo investigamos, calculamos el almacenamiento de vídeo y evaluamos cámaras de seguridad, grabadores NVR, discos duros CMR y tarjetas microSD en CuantoGraba.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="pb-20">
      <header className="cg-stage border-b border-slate-800 py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Sobre Nosotros y Cómo Evaluamos los Equipos en {SITE_DOMAIN}
          </h1>
          <p className="mt-4 text-slate-300">
            Rigurosidad técnica en español para calcular retención de grabaciones y comparar hardware
            real de videovigilancia sin sesgos comerciales.
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6">
        <section className="tech-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            1. Criterios reales de evaluación técnica
          </h2>
          <p>
            En <strong>{SITE_DOMAIN}</strong> analizamos cada cámara de seguridad, grabador NVR,
            disco duro y tarjeta microSD con foco práctico en lo que importa tras meses de uso
            continuo:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Consumo real de almacenamiento y códecs:</strong> Verificamos tasas de bits
              reales (CBR/VBR) en H.264, H.265 y H.265+, aplicando el factor de capacidad útil real
              (~90,5% tras conversión GiB/TiB y formato).
            </li>
            <li>
              <strong>Independencia de suscripciones mensuales:</strong> Destacamos claramente qué
              modelos graban en local (microSD, NVR, NAS RTSP/ONVIF o HomeBase) y cuáles requieren
              plan en la nube para funciones clave.
            </li>
            <li>
              <strong>Durabilidad 24/7 del soporte:</strong> Diferenciamos discos duros CMR de
              videovigilancia frente a discos SMR domésticos, y tarjetas NAND High/MAX Endurance
              frente a tarjetas estándar que se corrompen bajo escritura continua.
            </li>
            <li>
              <strong>Visión nocturna, conectividad y respaldo eléctrico:</strong> Contrastamos IR
              clásico (850/940 nm) frente a sensores Starlight y ColorX F1.0, así como consumo PoE y
              autonomía ante cortes eléctricos con Mini UPS y SAI.
            </li>
          </ul>
        </section>

        <section className="tech-card p-6 sm:p-8 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            2. Responsable legal y editorial
          </h2>
          <p>
            {SITE_DOMAIN} es propiedad de <strong>{LEGAL_OWNER.fullName}</strong>, domiciliado en{" "}
            {LEGAL_OWNER.city}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
            . Puedes consultar la ficha completa de titularidad en{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#0284c7] underline"
            >
              nuestra página oficial del propietario
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
