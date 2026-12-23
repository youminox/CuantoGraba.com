import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Política de Privacidad | ${SITE_DOMAIN}` },
  description:
    "Política de privacidad, protección de datos personales, cookies publicitarias de Google AdSense y uso del chat online en CuantoGraba.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Política de Privacidad
      </h1>
      <div className="tech-card p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
        <p>
          El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
          <strong>{LEGAL_OWNER.fullName}</strong>, con domicilio en {LEGAL_OWNER.city} y correo
          electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          1. Datos recopilados y finalidad
        </h2>
        <p>
          {SITE_DOMAIN} no exige registro de usuario para utilizar la calculadora de almacenamiento
          ni leer las guías. Únicamente almacenamos preferencias técnicas locales en tu navegador
          (como la tienda Amazon elegida entre España o USA/Latam) y, si decides utilizar nuestro
          chat de asesoría técnica, el historial de consulta anónimo asociado a un identificador de
          sesión temporal con el fin de responder tus dudas y mejorar la calidad del servicio.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          2. Publicidad de Google AdSense y Cookies de Terceros
        </h2>
        <p>
          Este sitio muestra anuncios gestionados mediante <strong>Google AdSense</strong>. Google y
          sus socios publicitarios pueden utilizar cookies para mostrar anuncios basados en visitas
          previas del usuario a este u otros sitios web. Puedes gestionar o desactivar la
          publicidad personalizada desde la configuración de anuncios de tu cuenta de Google o desde
          las preferencias de cookies de tu navegador.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          3. Enlaces de Afiliados de Amazon
        </h2>
        <p>
          Al hacer clic en enlaces salientes hacia Amazon.es o Amazon.com, Amazon puede registrar
          cookies técnicas de atribución de afiliado regidas por las políticas de privacidad propias
          de Amazon.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">
          4. Derechos del usuario
        </h2>
        <p>
          Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión u
          oposición escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
