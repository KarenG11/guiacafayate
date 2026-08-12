"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, MapPin, MessageSquareText, Phone, Store } from "lucide-react";

const initialForm = {
  nombre: "",
  categoria: "Alojamientos",
  tipo: "",
  descripcion: "",
  direccion: "",
  telefono: "",
  whatsapp: "",
  instagram: "",
  web: "",
  horario: "",
  email: "",
};

export default function AgregarNegocioPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Hola, quiero solicitar que mi negocio aparezca en Guía Cafayate.",
      `Nombre: ${form.nombre || "[sin completar]"}`,
      `Categoría: ${form.categoria}`,
      `Tipo: ${form.tipo || "[sin completar]"}`,
      `Descripción: ${form.descripcion || "[sin completar]"}`,
      `Dirección: ${form.direccion || "[sin completar]"}`,
      `Teléfono: ${form.telefono || "[sin completar]"}`,
      `WhatsApp: ${form.whatsapp || "[sin completar]"}`,
      `Instagram: ${form.instagram || "[sin completar]"}`,
      `Web: ${form.web || "[sin completar]"}`,
      `Horarios: ${form.horario || "[sin completar]"}`,
      `Email: ${form.email || "[sin completar]"}`,
    ];

    return encodeURIComponent(lines.join("\n"));
  }, [form]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    window.open(`https://wa.me/5493870000000?text=${whatsappMessage}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff7ed_0%,_#fefcfb_35%,_#f5f0eb_100%)] text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900">
            <ArrowLeft className="h-4 w-4" />
            Volver a inicio
          </Link>
          <span className="rounded-full border border-amber-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900 shadow-sm">
            Guía Cafayate
          </span>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-amber-100 bg-white/80 p-6 shadow-[0_20px_60px_rgba(66,40,17,0.08)] backdrop-blur-sm sm:p-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
              <Store className="h-4 w-4" />
              Agregar mi negocio
            </div>

            <h1 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
              Sumá tu comercio a la guía
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Este formulario prepara un mensaje para enviar por WhatsApp o por correo, sin backend ni pagos. La primera versión funciona como una solicitud simple para presentar tu negocio.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Nombre del negocio
                  <input name="nombre" value={form.nombre} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="Mi negocio" required />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Categoría
                  <select name="categoria" value={form.categoria} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white">
                    <option>Alojamientos</option>
                    <option>Gastronomía</option>
                    <option>Turismo</option>
                    <option>Comercios</option>
                    <option>Servicios</option>
                    <option>Salud</option>
                    <option>Información útil</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Tipo
                  <input name="tipo" value={form.tipo} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="Hotel, restaurante, farmacia..." required />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Horarios
                  <input name="horario" value={form.horario} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="Lun a Dom, 09:00 - 18:00" />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Descripción
                <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows={4} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="Contanos brevemente qué ofrece tu negocio, servicios y estilo." required />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Dirección
                  <input name="direccion" value={form.direccion} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="Calle, número, barrio" required />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Email
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="hola@negocio.com" required />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Teléfono
                  <input name="telefono" value={form.telefono} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="+54 9 387 ..." required />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  WhatsApp
                  <input name="whatsapp" value={form.whatsapp} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="549387..." required />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Instagram
                  <input name="instagram" value={form.instagram} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="@negocio" />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Web
                  <input name="web" value={form.web} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white" placeholder="https://..." />
                </label>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-800">
                  <MessageSquareText className="h-4 w-4" />
                  Enviar solicitud
                </button>
                <a href={`mailto:hola@guia-cafayate.com?subject=Solicitud%20de%20inclusion&body=${whatsappMessage}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400">
                  <Mail className="h-4 w-4" />
                  Enviar por email
                </a>
              </div>
            </form>
          </div>

          <aside className="rounded-[32px] border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 p-6 text-white shadow-[0_20px_60px_rgba(22,18,15,0.18)] sm:p-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-100">
              <MapPin className="h-4 w-4" />
              Proceso simple
            </div>

            <h2 className="text-2xl font-bold tracking-tight">¿Cómo funciona?</h2>
            <ul className="mt-6 space-y-4 text-sm text-stone-200">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-amber-300" />
                Completás los datos básicos y la información de tu negocio.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-amber-300" />
                Preparamos un mensaje listo para enviar a la administración o por WhatsApp.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-amber-300" />
                Después, se revisa y se decide si entra en la próxima edición de la guía.
              </li>
            </ul>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-100">
                <Phone className="h-4 w-4" />
                Contacto admin
              </div>
              <p className="text-sm text-stone-200">+54 9 387 000-0000</p>
              <p className="text-sm text-stone-200">hola@guia-cafayate.com</p>
            </div>

            {submitted && (
              <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                El mensaje quedó listo para enviarse. Revisá la ventana de WhatsApp o de correo para terminar el envío.
              </div>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}
