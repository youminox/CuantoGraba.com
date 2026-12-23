import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}` },
  description:
    "Información transparente sobre la participación de CuantoGraba.com en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.",
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="tech-card p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
        <p>
          <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.fullName}</strong>{" "}
          (domiciliado en {LEGAL_OWNER.city}, correo electrónico {LEGAL_OWNER.email}), participa en
          el <strong>Programa de Afiliados de Amazon EU (Amazon.es)</strong> y en el{" "}
          <strong>Amazon Services LLC Associates Program (Amazon.com)</strong>, programas de
          publicidad para afiliados diseñados para ofrecer a sitios web un modo de obtener
          comisiones por publicidad, publicitando e incluyendo enlaces a Amazon.es y Amazon.com.
        </p>
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-950">
          En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen
          los requisitos aplicables.
        </p>
        <p>
          Hacer clic en nuestros botones o tarjetas hacia Amazon no incrementa en absoluto el precio
          que pagas por tus cámaras de seguridad, grabadores NVR, discos duros o tarjetas microSD.
          Los precios, disponibilidad, garantías y envíos dependen exclusivamente de Amazon o del
          vendedor correspondiente en el momento de la compra.
        </p>
        <p>
          Todas las recomendaciones editoriales se elaboran de forma independiente siguiendo nuestra{" "}
          <Link href="/sobre-nosotros/" className="font-semibold text-[#0284c7] underline">
            metodología técnica de evaluación
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
