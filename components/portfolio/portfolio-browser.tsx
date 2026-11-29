"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronRight, MapPin, Search, X } from "lucide-react";
import {
  isInCategory,
  portfolioCategories,
  projects,
  projectYears,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CategoryLabels } from "./category-labels";
import { ProjectModal } from "./project-modal";

type CategoryFilter = "all" | ProjectCategory;

/** Lokasi baru muncul di filter bila punya cukup proyek; lokasi lain tetap bisa dicari lewat kolom pencarian. */
const MIN_PROJECTS_FOR_LOCATION_FILTER = 5;
const PAGE_SIZE = 40;

const field =
  "h-11 w-full rounded border border-sky-line bg-white px-3 text-sm text-navy-900 transition-colors hover:border-brand-400 focus-visible:border-brand-600";

export function PortfolioBrowser() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [year, setYear] = useState("all");
  const [location, setLocation] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<Project | null>(null);

  // Deep-link: /portofolio?proyek=<slug> membuka detail; ?kategori=<id> memilih kategori
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("proyek");
    const found = slug ? projects.find((p) => p.slug === slug) : null;
    if (found) setSelected(found);
    const cat = params.get("kategori");
    if (cat && portfolioCategories.some((c) => c.id === cat)) setCategory(cat as CategoryFilter);
  }, []);

  const open = useCallback((project: Project) => {
    setSelected(project);
    window.history.replaceState(null, "", `?proyek=${project.slug}`);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const locations = useMemo(() => {
    const count = new Map<string, number>();
    for (const p of projects) count.set(p.location, (count.get(p.location) ?? 0) + 1);
    return [...count.entries()]
      .filter(([, n]) => n >= MIN_PROJECTS_FOR_LOCATION_FILTER)
      .sort((a, b) => a[0].localeCompare(b[0], "id"));
  }, []);

  const q = query.trim().toLowerCase();
  // Semua filter selain kategori, agar angka di tombol kategori ikut menyesuaikan
  const base = useMemo(
    () =>
      projects.filter(
        (p) =>
          (year === "all" || p.year === year) &&
          (location === "all" || p.location === location) &&
          (!q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)),
      ),
    [year, location, q],
  );
  const visible = useMemo(
    () => (category === "all" ? base : base.filter((p) => isInCategory(p, category))),
    [base, category],
  );
  const countFor = (id: CategoryFilter) => (id === "all" ? base.length : base.filter((p) => isInCategory(p, id)).length);

  const shown = visible.slice(0, limit);
  const filtered = category !== "all" || year !== "all" || location !== "all" || q !== "";
  const reset = () => {
    setCategory("all");
    setYear("all");
    setLocation("all");
    setQuery("");
    setLimit(PAGE_SIZE);
  };
  /** Setiap perubahan filter mengembalikan daftar ke halaman pertama. */
  const withReset =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setLimit(PAGE_SIZE);
    };
  const changeCategory = withReset(setCategory);
  const changeQuery = withReset(setQuery);
  const changeYear = withReset(setYear);
  const changeLocation = withReset(setLocation);

  // Kelompokkan per tahun (data sudah urut dari terbaru)
  const groups: { year: string; items: Project[] }[] = [];
  for (const p of shown) {
    const last = groups[groups.length - 1];
    if (last && last.year === p.year) last.items.push(p);
    else groups.push({ year: p.year, items: [p] });
  }

  return (
    <>
      <div role="group" aria-label="Filter kategori layanan" className="flex flex-wrap gap-2">
        {portfolioCategories.map((c) => {
          const isActive = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => changeCategory(c.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded border px-4 py-2.5 text-sm font-semibold transition-all duration-300",
                isActive
                  ? "border-brand-600 bg-brand-600 text-white shadow-[0_10px_24px_-12px_rgba(1,65,255,0.8)]"
                  : "border-sky-line bg-white text-navy-900 hover:border-brand-600 hover:text-brand-700",
              )}
            >
              {c.label}
              <span className={cn("text-xs tabular-nums", isActive ? "text-white/75" : "text-muted")}>
                {countFor(c.id)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <label className="relative block">
          <span className="sr-only">Cari nama proyek atau lokasi</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            placeholder="Cari nama proyek atau lokasi"
            className={cn(field, "pl-9")}
          />
        </label>
        <label className="block">
          <span className="sr-only">Tahun</span>
          <select value={year} onChange={(e) => changeYear(e.target.value)} className={field}>
            <option value="all">Semua tahun</option>
            {projectYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Lokasi</span>
          <select value={location} onChange={(e) => changeLocation(e.target.value)} className={field}>
            <option value="all">Semua lokasi</option>
            {locations.map(([loc, n]) => (
              <option key={loc} value={loc}>
                {loc} ({n})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3 text-[13.5px] text-muted">
        <p role="status" aria-live="polite">
          Menampilkan <strong className="text-navy-900">{visible.length}</strong> dari {projects.length} proyek
        </p>
        {filtered && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-600"
          >
            <X className="h-4 w-4" aria-hidden />
            Atur ulang filter
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded border border-dashed border-sky-line p-10 text-center text-muted">
          Tidak ada proyek yang sesuai dengan filter.
        </p>
      ) : (
        <div className="mt-4 space-y-8">
          {groups.map((g) => (
            <section key={g.year} aria-label={`Proyek tahun ${g.year}`}>
              <h3 className="flex items-baseline gap-3 border-b-2 border-navy-900 pb-2 text-xl font-bold text-navy-900">
                {g.year}
                <span className="text-xs font-semibold text-muted">
                  {visible.filter((p) => p.year === g.year).length} proyek
                </span>
              </h3>
              <ul className="divide-y divide-sky-line">
                {g.items.map((project) => (
                  <li key={project.slug}>
                    <button
                      type="button"
                      onClick={() => open(project)}
                      className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 px-1 py-4 text-left transition-colors hover:bg-sky-soft sm:px-3"
                    >
                      <span className="min-w-0">
                        <span className="block text-[15.5px] font-semibold leading-snug text-navy-900 group-hover:text-brand-700">
                          {project.title}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
                            {project.location}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
                            <CategoryLabels project={project} />
                          </span>
                        </span>
                      </span>
                      <ChevronRight
                        className="h-5 w-5 text-sky-line transition-all group-hover:translate-x-0.5 group-hover:text-brand-600"
                        aria-hidden
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {visible.length > shown.length && (
        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="rounded border border-brand-600 px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white"
          >
            Tampilkan {Math.min(PAGE_SIZE, visible.length - shown.length)} proyek lagi
          </button>
          <p className="text-xs text-muted">
            {shown.length} dari {visible.length} proyek ditampilkan
          </p>
        </div>
      )}

      <ProjectModal project={selected} onClose={close} />
    </>
  );
}
