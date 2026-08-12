import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { categorias, lugares } from "@/data/lugares";

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoria = categorias.find((item) => item.slug === slug);

  if (!categoria) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="text-lg text-slate-700">Categoría no encontrada.</p>
        <Link href="/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800">
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>
      </main>
    );
  }

  const items = lugares.filter((item) => item.categoria === categoria.nombre);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff7ed_0%,_#fffdfb_35%,_#f5f0eb_100%)] text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm">
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-900">
            {categoria.nombre}
          </span>
        </header>

        <section className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Categoría</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">{categoria.nombre}</h1>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-[26px] border border-stone-200 bg-white shadow-[0_15px_35px_rgba(35,25,15,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(35,25,15,0.08)]">
              <img src={item.imagen} alt={item.nombre} className="h-48 w-full object-cover" />
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-900">{item.tipo}</span>
                  <span className="text-xs text-slate-500">#{item.id}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">{item.nombre}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.descripcion}</p>
                </div>
                <Link href={`/negocio/${item.id}`} className="inline-flex items-center rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700">
                  Ver detalle
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
