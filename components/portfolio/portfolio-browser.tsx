"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioCategories, projects, type Project } from "@/data/portfolio";
import type { ServiceId } from "@/data/services";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";

type Filter = "all" | ServiceId;

export function PortfolioBrowser() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  // Deep-link: /portofolio?proyek=<slug> membuka detail proyek
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("proyek");
    const found = slug ? projects.find((p) => p.slug === slug) : null;
    if (found) setSelected(found);
  }, []);

  const open = useCallback((project: Project) => {
    setSelected(project);
    window.history.replaceState(null, "", `?proyek=${project.slug}`);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const countFor = (id: Filter) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);

  return (
    <>
      <div role="group" aria-label="Filter kategori layanan" className="flex flex-wrap gap-2">
        {portfolioCategories.map((c) => {
          const isActive = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(c.id)}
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

      <p className="sr-only" role="status" aria-live="polite">
        Menampilkan {visible.length} proyek
      </p>

      {visible.length === 0 ? (
        <p className="mt-12 rounded border border-dashed border-sky-line p-10 text-center text-muted">
          Belum ada proyek pada kategori ini.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard
                  project={project}
                  onSelect={() => open(project)}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <ProjectModal project={selected} onClose={close} />
    </>
  );
}
