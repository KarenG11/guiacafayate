"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Building2,
  Compass,
  Filter,
  Heart,
  MapPin,
  Search,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { categorias, lugares } from "@/data/lugares";

const categoryIcons = {
  Alojamientos: BedDouble,
  Gastronomía: UtensilsCrossed,
  Turismo: Compass,
  Comercios: ShoppingBag,
  Servicios: Wrench,
  Salud: ShieldPlus,
  "Información útil": Building2,
};

const categoryButtons = [
  { name: "Todos", icon: Star },
  { name: "Alojamientos", icon: BedDouble },
  { name: "Gastronomía", icon: UtensilsCrossed },
  { name: "Turismo", icon: Compass },
  { name: "Servicios", icon: Wrench },
  { name: "Bodegas", icon: Sparkles },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState("Todas");
  const [selectedTipo, setSelectedTipo] = useState("Todos");

  const tiposDisponibles = useMemo(
    () => ["Todos", ...new Set(lugares.map((lugar) => lugar.tipo))],
    [],
  );

  const filteredLugares = useMemo(() => {
    const term = query.trim().toLowerCase();

    return lugares.filter((lugar) => {
      const matchesCategoria =
        selectedCategoria === "Todas" || lugar.categoria === selectedCategoria;
      const matchesTipo = selectedTipo === "Todos" || lugar.tipo === selectedTipo;
      const matchesQuery =
        !term ||
        lugar.nombre.toLowerCase().includes(term) ||
        lugar.categoria.toLowerCase().includes(term) ||
        lugar.tipo.toLowerCase().includes(term) ||
        lugar.descripcion.toLowerCase().includes(term);

      return matchesCategoria && matchesTipo && matchesQuery;
    });
  }, [query, selectedCategoria, selectedTipo]);

  const destacados = lugares.filter((lugar) => lugar.destacado);

  const visibleCategories = [
    "Todas",
    ...categorias.map((categoria) => categoria.nombre),
  ];

  return (
    <main className="min-h-screen bg-[#f3efe9] text-slate-800">
      <header className="border-b border-[#2f231e] bg-[#1f1714] text-white shadow-[0_10px_40px_rgba(25,18,15,0.22)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#b94d2b] via-[#7f2d32] to-[#3a1d19] text-lg font-black text-[#fff7ed] shadow-lg shadow-[#2b1814]/30">
              G
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8c8a2]">Cafayate</p>
              <h1 className="text-lg font-black tracking-tight">Guía Cafayate</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-[#f3e9df] md:flex">
            <Link href="#" className="transition hover:text-white">Inicio</Link>
            <Link href="#resultados" className="transition hover:text-white">Categorías</Link>
            <Link href="/agregar" className="transition hover:text-white">Agregar mi negocio</Link>
          </nav>

          <Link
            href="/agregar"
            className="inline-flex items-center gap-2 rounded-full border border-[#d8b291] bg-[#f9efe5] px-3 py-2 text-sm font-semibold text-[#371f18] transition hover:bg-white"
          >
            <Star className="h-4 w-4" />
            Agregar mi negocio
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[26px] border border-[#e2d7cc] bg-[linear-gradient(135deg,#f8f2eb_0%,#efe2d5_100%)] p-4 shadow-[0_18px_50px_rgba(83,58,34,0.08)] sm:p-6 lg:p-7">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7c4c39]">
            <Sparkles className="h-4 w-4" />
            Descubrí Cafayate
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-[#2a1b16] sm:text-4xl">
                Descubrí Cafayate
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#5a4336] sm:text-base">
                Lugares, servicios y experiencias en un solo lugar.
              </p>

              <div className="mt-5 rounded-[20px] border border-[#d9c5b5] bg-white/70 p-3 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-3 rounded-[16px] border border-[#e6d9cb] bg-white px-4 py-3">
                  <Search className="h-5 w-5 text-[#7f3e2f]" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    type="text"
                    aria-label="Buscador"
                    placeholder="Buscar alojamiento, restaurante, bodega, remis..."
                    className="w-full bg-transparent text-sm text-[#2d201c] placeholder:text-[#8d7b73] outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-3">
              <div className="rounded-[20px] border border-[#e4d4c6] bg-white/80 p-3 text-center shadow-sm">
                <p className="text-xl font-black text-[#2d201c]">120+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#7a665f]">Negocios</p>
              </div>
              <div className="rounded-[20px] border border-[#e4d4c6] bg-white/80 p-3 text-center shadow-sm">
                <p className="text-xl font-black text-[#2d201c]">7</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#7a665f]">Categorías</p>
              </div>
              <div className="rounded-[20px] border border-[#e4d4c6] bg-white/80 p-3 text-center shadow-sm">
                <p className="text-xl font-black text-[#2d201c]">24/7</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#7a665f]">Consulta</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="destacados" className="mx-auto max-w-7xl px-4 pb-4 pt-2 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a4d3a]">Destacados</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-[#221915]">Destacados de Cafayate</h3>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCategoria("Todas")}
            className="hidden text-sm font-semibold text-[#7f3e2f] hover:text-[#5b2f2b] sm:inline-flex"
          >
            Ver todos
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {destacados.map((lugar) => (
            <article key={lugar.id} className="overflow-hidden rounded-[24px] border border-[#e4d6ca] bg-white shadow-[0_12px_28px_rgba(54,36,26,0.06)]">
              <img src={lugar.imagen} alt={lugar.nombre} className="h-48 w-full object-cover" />
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f2d7c7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7d402b]">
                    {lugar.tipo}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7d402b]">
                    <Heart className="h-3.5 w-3.5" />
                    Destacado
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#201915]">{lugar.nombre}</h4>
                <p className="line-clamp-3 text-sm leading-6 text-[#5f4a43]">{lugar.descripcion}</p>
                <Link
                  href={`/negocio/${lugar.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2f231e] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#201915]"
                >
                  Ver más
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="resultados" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] border border-[#e7ddd2] bg-[#f8f3ee] shadow-[0_20px_60px_rgba(50,35,27,0.06)]">
          <div className="grid lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="border-b border-[#e7ddd2] bg-[#1f1714] p-4 text-[#f5eee7] lg:border-r lg:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e9caa8]">Categorías</p>
                <Filter className="h-4 w-4 text-[#e9caa8]" />
              </div>

              <div className="space-y-2 lg:space-y-3">
                {visibleCategories.map((categoria) => {
                  const Icon = categoria === "Todas" ? Star : categoryIcons[categoria as keyof typeof categoryIcons] ?? Building2;
                  const selected = selectedCategoria === categoria;

                  return (
                    <button
                      key={categoria}
                      type="button"
                      onClick={() => setSelectedCategoria(categoria)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[16px] border px-3 py-2.5 text-left text-sm font-medium transition ${
                        selected
                          ? "border-[#d7a884] bg-[#f5e4d3] text-[#2a1b16]"
                          : "border-transparent bg-[#2b201d] text-[#f1e6dc] hover:border-[#4d3934] hover:bg-[#2f2420]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {categoria}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div className="p-4 sm:p-5 lg:p-6">
              <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 rounded-[14px] border border-[#e4d6ca] bg-white px-3 py-2.5 shadow-sm">
                    <Search className="h-4 w-4 text-[#7f3e2f]" />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      type="text"
                      aria-label="Buscar resultados"
                      placeholder="Buscar alojamiento, restaurante, bodega, remis..."
                      className="w-full bg-transparent text-sm text-[#2b201d] placeholder:text-[#8f7d74] outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#e4d6ca] bg-white px-3 py-2 text-xs font-semibold text-[#4e3c36] shadow-sm">
                  <Store className="h-3.5 w-3.5 text-[#7f3e2f]" />
                  {filteredLugares.length} resultados
                </div>
              </div>

              <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
                {categoryButtons.map((button) => {
                  const Icon = button.icon;
                  const isActive = selectedCategoria === button.name || (button.name === "Todos" && selectedCategoria === "Todas");

                  return (
                    <button
                      key={button.name}
                      type="button"
                      onClick={() => setSelectedCategoria(button.name === "Todos" ? "Todas" : button.name)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isActive
                          ? "border-[#d7a884] bg-[#f3d7bd] text-[#2c201d]"
                          : "border-[#e4d6ca] bg-white text-[#5a4336]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {button.name}
                    </button>
                  );
                })}
              </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {tiposDisponibles.map((tipo) => (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => setSelectedTipo(tipo)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      selectedTipo === tipo
                        ? "bg-[#2f231e] text-white"
                        : "bg-[#efe5dc] text-[#4d3934]"
                    }`}
                  >
                    {tipo}
                  </button>
                ))}
              </div>

              {filteredLugares.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredLugares.map((lugar) => (
                    <article
                      key={lugar.id}
                      className="overflow-hidden rounded-[22px] border border-[#e5d9d0] bg-white shadow-[0_12px_28px_rgba(47,35,30,0.04)]"
                    >
                      <img src={lugar.imagen} alt={lugar.nombre} className="h-40 w-full object-cover" />
                      <div className="space-y-3 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#f4e7d6] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#774a38]">
                            {lugar.categoria}
                          </span>
                          <span className="text-[9px] uppercase tracking-[0.15em] text-[#7b6b62]">{lugar.tipo}</span>
                        </div>

                        <div>
                          <h4 className="text-xl font-bold text-[#201915]">{lugar.nombre}</h4>
                          <div className="mt-2 flex items-center gap-2 text-xs text-[#5d4840]">
                            <MapPin className="h-3.5 w-3.5 text-[#7f3e2f]" />
                            <span>{lugar.direccion}</span>
                          </div>
                        </div>

                        <p className="line-clamp-3 text-sm leading-6 text-[#5d4a44]">{lugar.descripcion}</p>

                        <Link
                          href={`/negocio/${lugar.id}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#7f3e2f] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#673827]"
                        >
                          Ver más
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[22px] border border-dashed border-[#d5c3b5] bg-white px-6 py-12 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a4d3a]">Sin resultados</p>
                  <h4 className="mt-3 text-2xl font-black text-[#221915]">No encontramos coincidencias</h4>
                  <p className="mt-2 text-sm text-[#5d4a44]">
                    Probá con otra palabra clave o cambiá la categoría para seguir buscando.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedCategoria("Todas");
                      setSelectedTipo("Todos");
                    }}
                    className="mt-5 inline-flex rounded-full bg-[#2d201d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c1412]"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
