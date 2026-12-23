import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Aviso Legal y Contacto | ${SITE_DOMAIN}` },
  description:
    "Datos identificativos del titular legal de CuantoGraba.com y canales oficiales de contacto.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso Legal y Contacto
      </h1>
      <div className="tech-card p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
        <p>
          En cumplimiento de los deberes de transparencia e información digital, se comunica que el
          dominio <strong>{SITE_DOMAIN}</strong> es propiedad exclusiva de:
        </p>
        <ul className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs sm:text-sm">
          <li>
            <strong>Titular:</strong> {LEGAL_OWNER.fullName}
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.city}
          </li>
          <li>
            <strong>Correo electrónico:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li>
            <strong>Dominio:</strong> {SITE_URL}
          </li>
        </ul>
        <p>
          Para consultas editoriales, solicitudes de rectificación, propuestas comerciales o
          cuestiones legales, escríbenos directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          o consulta la{" "}
          <Link
            href="/carlos-eden-lingan-borja/"
            className="font-semibold text-[#0284c7] underline"
          >
            página oficial del propietario
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
