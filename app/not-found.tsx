import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#fff7ed_0%,_#fffdfb_35%,_#f5f0eb_100%)] px-4">
      <div className="max-w-md rounded-[28px] border border-stone-200 bg-white p-8 text-center shadow-[0_20px_60px_rgba(38,24,12,0.08)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">404</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-stone-900">Página no encontrada</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Este negocio o categoría todavía no está disponible en la guía.
        </p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-800">
          Volver a Guía Cafayate
        </Link>
      </div>
    </main>
  );
}
