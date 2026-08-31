"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Building2,
  ChevronDown,
  Compass,
  Filter,
  ListFilter,
  Landmark,
  MapPin,
  Menu,
  Pill,
  Search,
  ShieldCheck,
  ShieldPlus,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Store,
  UtensilsCrossed,
  Wrench,
  X,
} from "lucide-react";
import { categorias, lugares } from "@/data/lugares";

const categoryIcons = {
  Alojamientos: BedDouble,
  Gastronomía: UtensilsCrossed,
  Turismo: Compass,
  "Agencias de turismo": Compass,
  Museos: Landmark,
  Farmacias: Pill,
  Supermercados: ShoppingCart,
  Bodegas: Sparkles,
  Comercios: ShoppingBag,
  Servicios: Wrench,
  Salud: ShieldPlus,
  "Información útil": Building2,
};

type SortOption = "relevancia" | "nombre" | "categoria";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState("Todas");
  const [selectedTipo, setSelectedTipo] = useState("Todos");
  const [sort, setSort] = useState<SortOption>("relevancia");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const tiposDisponibles = useMemo(
    () => ["Todos", ...new Set(lugares.map((lugar) => lugar.tipo))],
    [],
  );

  const filteredLugares = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("es");
    const results = lugares.filter((lugar) => {
      const matchesCategoria = selectedCategoria === "Todas" || lugar.categoria === selectedCategoria;
      const matchesTipo = selectedTipo === "Todos" || lugar.tipo === selectedTipo;
      const searchable = [lugar.nombre, lugar.categoria, lugar.tipo, lugar.descripcion, lugar.direccion]
        .join(" ")
        .toLocaleLowerCase("es");

      return matchesCategoria && matchesTipo && (!term || searchable.includes(term));
    });

    return [...results].sort((a, b) => {
      if (sort === "nombre") return a.nombre.localeCompare(b.nombre, "es");
      if (sort === "categoria") return a.categoria.localeCompare(b.categoria, "es");
      return a.id - b.id;
    });
  }, [query, selectedCategoria, selectedTipo, sort]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategoria("Todas");
    setSelectedTipo("Todos");
    setSort("relevancia");
  };

  const filterContent = (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d88a5d]">Explorar</p>
          <h2 className="mt-1 text-base font-semibold text-[#fff7ef]">Categorías</h2>
        </div>
        <Filter className="h-4 w-4 text-[#d88a5d]" />
      </div>

      <div className="space-y-1.5">
        <button
          type="button"
          onClick={() => setSelectedCategoria("Todas")}
          className={`filter-category ${selectedCategoria === "Todas" ? "filter-category-active" : ""}`}
        >
          <Store className="h-4 w-4" />
          Todos los negocios
        </button>
        {categorias.map((categoria) => {
          const Icon = categoryIcons[categoria.nombre];
          const selected = selectedCategoria === categoria.nombre;
          return (
            <button
              key={categoria.slug}
              type="button"
              onClick={() => setSelectedCategoria(categoria.nombre)}
              className={`filter-category ${selected ? "filter-category-active" : ""}`}
            >
              <Icon className="h-4 w-4" />
              {categoria.nombre}
            </button>
          );
        })}
      </div>

      <div className="mt-7 border-t border-white/10 pt-5">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9e8d82]">Tipo de lugar</p>
        <div className="flex flex-wrap gap-2">
          {tiposDisponibles.map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => setSelectedTipo(tipo)}
              className={`rounded-md border px-2.5 py-1.5 text-xs transition ${
                selectedTipo === tipo
                  ? "border-[#bc6843] bg-[#bc6843]/20 text-[#ffd5bd]"
                  : "border-white/10 bg-white/[0.03] text-[#c3b4aa] hover:border-white/20 hover:text-white"
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <main className="min-h-screen bg-[#15110f] text-[#f7efe9]">
      <header className="sticky top-0 z-20 border-b border-white/[0.09] bg-[#191411]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Guía Cafayate, inicio">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#bd6540] text-sm font-black text-white shadow-lg shadow-[#bd6540]/20">GC</span>
            <span className="hidden sm:block">
              <strong className="block text-sm leading-none tracking-tight text-[#fff8f2]">Guía Cafayate</strong>
              <small className="mt-1 block text-[9px] font-medium uppercase tracking-[0.18em] text-[#bd9d89]">Directorio local</small>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-6 text-sm text-[#c5b6ad] md:flex">
            <Link href="/" className="text-white">Explorar</Link>
            <a href="#categorias" className="transition hover:text-white">Categorías</a>
            <Link href="/agregar" className="transition hover:text-white">Cómo aparecer</Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link href="/agregar" className="inline-flex items-center gap-2 rounded-lg bg-[#c86e48] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#dc7950] sm:px-4">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sumar mi negocio</span>
              <span className="sm:hidden">Sumar</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#d17c55]">Cafayate, Salta</p>
            <h1 className="text-2xl font-semibold tracking-tight text-[#fff8f2] sm:text-3xl">Encontrá lo que necesitás</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#a99b92]">Alojamientos, sabores, experiencias y servicios locales en un mismo lugar.</p>
          </div>
          <p className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#bdafa6]"><span className="font-semibold text-[#f4e7de]">{lugares.length}</span> lugares para descubrir</p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#201915] shadow-2xl shadow-black/20">
          <div className="grid lg:grid-cols-[252px_minmax(0,1fr)]">
            <aside id="categorias" className="hidden border-r border-white/[0.08] bg-[#1b1512] p-5 lg:block">
              {filterContent}
            </aside>

            <div className="min-w-0 p-4 sm:p-5 lg:p-6">
              <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
                <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#171210] px-3.5 py-3 transition focus-within:border-[#bc6843]">
                  <Search className="h-4 w-4 shrink-0 text-[#cf7e58]" />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Buscar por nombre, categoría o servicio..." aria-label="Buscar negocios" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#796c64]" />
                  {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="text-[#b8a89d] hover:text-white"><X className="h-4 w-4" /></button>}
                </label>

                <button type="button" onClick={() => setMobileFiltersOpen((open) => !open)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#29201c] px-3.5 py-3 text-sm font-medium text-[#eadcd2] lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 text-[#d98258]" /> Filtros <ChevronDown className={`h-4 w-4 transition ${mobileFiltersOpen ? "rotate-180" : ""}`} />
                </button>

                <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#29201c] px-3.5 py-3 text-sm text-[#cfc0b6]">
                  <ListFilter className="h-4 w-4 text-[#d98258]" />
                  <span className="hidden sm:inline">Ordenar:</span>
                  <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} aria-label="Ordenar resultados" className="bg-transparent text-sm font-medium text-[#f2e7df] outline-none">
                    <option value="relevancia">Relevancia</option>
                    <option value="nombre">Nombre A–Z</option>
                    <option value="categoria">Categoría</option>
                  </select>
                </label>
              </div>

              {mobileFiltersOpen && <aside className="mt-3 rounded-xl border border-white/10 bg-[#1b1512] p-4 lg:hidden">{filterContent}</aside>}

              <div className="mt-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#f5e9e1]">{filteredLugares.length} {filteredLugares.length === 1 ? "resultado encontrado" : "resultados encontrados"}</p>
                  <p className="mt-1 text-xs text-[#95867d]">{selectedCategoria === "Todas" ? "Todas las categorías" : selectedCategoria}{selectedTipo !== "Todos" ? ` · ${selectedTipo}` : ""}</p>
                </div>
                {(query || selectedCategoria !== "Todas" || selectedTipo !== "Todos") && <button type="button" onClick={clearFilters} className="text-xs font-semibold text-[#e59066] transition hover:text-[#ffc4a4]">Limpiar filtros</button>}
              </div>

              {filteredLugares.length ? (
                <div className="mt-5 grid gap-4 min-[540px]:grid-cols-2 2xl:grid-cols-3">
                  {filteredLugares.map((lugar) => (
                    <article key={lugar.id} className="group overflow-hidden rounded-xl border border-white/[0.09] bg-[#28201c] transition duration-200 hover:-translate-y-0.5 hover:border-[#a95839]/70 hover:shadow-xl hover:shadow-black/20">
                        <div className="relative h-36 overflow-hidden sm:h-40">
                        <img src={lugar.imagen} alt={lugar.nombre} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#211914]/70 via-transparent" />
                        <span className="absolute bottom-2.5 left-2.5 rounded-md border border-white/15 bg-[#211914]/85 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#fce9dd] backdrop-blur">{lugar.categoria}</span>
                        </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#da8259]">{lugar.tipo}</p>
                              {lugar.registroMunicipal && <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-200"><ShieldCheck className="h-2.5 w-2.5" /> Registro municipal</span>}
                            </div>
                            <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-[#fff7f0]">{lugar.nombre}</h2>
                          </div>
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#b7a89f]">{lugar.descripcion}</p>
                        {lugar.servicios && <div className="mt-3 flex flex-wrap gap-1.5">{lugar.servicios.slice(0, 3).map((servicio) => <span key={servicio} className="rounded bg-white/[0.05] px-1.5 py-1 text-[10px] text-[#c7b6ac]">{servicio}</span>)}</div>}
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#aa9a91]"><MapPin className="h-3.5 w-3.5 shrink-0 text-[#d47a53]" /><span className="truncate">{lugar.localidad ?? lugar.direccion}</span></div>
                        <Link href={`/negocio/${lugar.id}`} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f1a077] transition hover:text-[#ffd0b5]">Ver más <ArrowRight className="h-3.5 w-3.5" /></Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-[#181310] px-5 py-14 text-center">
                  <Menu className="mx-auto h-5 w-5 text-[#d98258]" />
                  <h2 className="mt-3 text-lg font-semibold text-[#fff5ed]">No encontramos coincidencias</h2>
                  <p className="mt-2 text-sm text-[#9f9087]">Probá con otra búsqueda o eliminá alguno de los filtros.</p>
                  <button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-[#bd6540] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d8784f]">Ver todos los negocios</button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
