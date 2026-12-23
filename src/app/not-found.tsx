import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
        Error 404 · CuantoGraba.com
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        No encontramos esa guía o página
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        Prueba nuestra calculadora de horas de grabación o busca el modelo de cámara, NVR o disco
        duro que necesitas.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn btn-cyan text-sm">
          Ir al Inicio
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800"
        >
          Calculadora
        </Link>
      </div>
    </div>
  );
}
