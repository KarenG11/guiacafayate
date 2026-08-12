import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Globe, Camera, MessageCircle, Clock3 } from "lucide-react";
import { lugares } from "@/data/lugares";

export default async function NegocioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lugar = lugares.find((item) => item.id === Number(id));

  if (!lugar) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fffaf5_0%,#f8f4f0_100%)] text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:border-stone-300">
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-900">
            {lugar.categoria}
          </span>
        </header>

        <section className="overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-[0_24px_60px_rgba(67,46,19,0.08)]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[320px]">
              <img src={lugar.imagen} alt={lugar.nombre} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/65 via-stone-900/20 to-transparent" />
              <div className="absolute left-6 top-6 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-800 backdrop-blur-sm">
                {lugar.tipo}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">{lugar.categoria}</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">{lugar.nombre}</h1>
              <p className="mt-4 text-base leading-7 text-slate-600">{lugar.descripcion}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={lugar.maps} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800">
                  <MapPin className="h-4 w-4" />
                  Cómo llegar
                </a>
                <a href={`https://wa.me/${lugar.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a href={`https://instagram.com/${lugar.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-2.5 text-sm font-semibold text-pink-700 transition hover:bg-pink-100">
                  <Camera className="h-4 w-4" />
                  Instagram
                </a>
              </div>

              <div className="mt-8 space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <MapPin className="mt-0.5 h-4 w-4 text-amber-700" />
                  <span>{lugar.direccion}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <Phone className="mt-0.5 h-4 w-4 text-amber-700" />
                  <a href={`tel:${lugar.telefono}`} className="hover:text-amber-800">{lugar.telefono}</a>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <Clock3 className="mt-0.5 h-4 w-4 text-amber-700" />
                  <span>{lugar.horario ?? "Horario a confirmar"}</span>
                </div>
                {lugar.web && (
                  <div className="flex items-start gap-3 text-sm text-slate-700">
                    <Globe className="mt-0.5 h-4 w-4 text-amber-700" />
                    <a href={lugar.web} target="_blank" rel="noreferrer" className="text-amber-800 hover:underline">{lugar.web}</a>
                  </div>
                )}
                {lugar.instagram && (
                  <div className="flex items-start gap-3 text-sm text-slate-700">
                    <Camera className="mt-0.5 h-4 w-4 text-amber-700" />
                    <a href={`https://instagram.com/${lugar.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="text-amber-800 hover:underline">{lugar.instagram}</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
