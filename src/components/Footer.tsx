import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#07111d] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              {SITE_NAME}
              <span className="text-[#38bdf8]">.com</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Guía especializada en español sobre cámaras de seguridad, videovigilancia doméstica,
              grabadores NVR/DVR y cálculo exacto de almacenamiento en discos duros y tarjetas
              microSD High Endurance.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              {LEGAL_OWNER.city} · {LEGAL_OWNER.email}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Cámaras y Sistemas
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/guias/${c.id}/`} className="transition-colors hover:text-white">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Almacenamiento y Respaldo
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/guias/${c.id}/`} className="transition-colors hover:text-white">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              Herramientas y Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/calculadora/"
                  className="font-semibold text-sky-300 transition-colors hover:text-white"
                >
                  Calculadora de Grabación
                </Link>
              </li>
              <li>
                <Link href="/buscador/" className="transition-colors hover:text-white">
                  Buscador de Guías
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="transition-colors hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="transition-colors hover:text-white">
                  Aviso de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="transition-colors hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="transition-colors hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="transition-colors hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/90 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. En calidad de Afiliado de Amazon, obtenemos
            ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>
          <p className="font-medium text-slate-200">
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-[#38bdf8] underline decoration-sky-400/50 underline-offset-4 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
