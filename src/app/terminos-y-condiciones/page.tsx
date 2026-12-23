import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Términos y Condiciones de Uso | ${SITE_DOMAIN}` },
  description:
    "Condiciones generales de acceso, uso de la calculadora de almacenamiento y propiedad intelectual de CuantoGraba.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="tech-card p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
        <p>
          El acceso y uso del portal <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <strong>{LEGAL_OWNER.fullName}</strong> ({LEGAL_OWNER.city}, contacto:{" "}
          {LEGAL_OWNER.email}), implica la aceptación plena de los presentes Términos y Condiciones.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          1. Carácter orientativo de los cálculos y guías
        </h2>
        <p>
          Los resultados generados por nuestra Calculadora de Grabación son estimaciones técnicas
          precisas basadas en tasas de bits, compresión H.264/H.265 y capacidad real formateada. No
          obstante, la duración exacta puede variar según la complejidad visual de la escena, el
          ruido nocturno, el firmware del fabricante y la configuración VBR de cada cámara.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          2. Normativa de videovigilancia y privacidad
        </h2>
        <p>
          La información relativa a plazos de conservación de grabaciones (como el límite general de
          30 días bajo RGPD/AEPD) y colocación de carteles informativos tiene fines estrictamente
          divulgativos y no sustituye el asesoramiento jurídico profesional personalizado.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          3. Propiedad intelectual
        </h2>
        <p>
          Todos los textos, tablas comparativas, diseño, código de la calculadora y fotografías
          editoriales publicadas en {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.fullName}. Las marcas y
          nombres de modelos comerciales mencionados pertenecen a sus respectivos fabricantes.
        </p>
      </div>
    </div>
  );
}
