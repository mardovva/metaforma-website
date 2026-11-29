"use client";

import { useEffect, useRef } from "react";
import { MapPin, X, CalendarDays } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/data/site";
import { CategoryLabels } from "./category-labels";
import { ProjectVisual } from "./project-visual";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!project && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="project-dialog m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-[4px] bg-white p-0 text-ink shadow-[0_40px_100px_-20px_rgba(5,15,40,0.6)] backdrop:bg-navy-950/70"
    >
      {project && (
        <div className="relative flex max-h-[92vh] flex-col overflow-y-auto">
          <ProjectVisual category={project.category} className="h-28 w-full shrink-0" iconClassName="h-11 w-11" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy-900 transition-colors hover:bg-brand-50"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
              <CategoryLabels project={project} />
            </p>
            <h2 id="project-title" className="mt-2 text-2xl font-bold leading-tight text-navy-900">
              {project.title}
            </h2>

            <dl className="mt-5 grid gap-3 text-[14px] text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                <dt className="sr-only">Lokasi</dt>
                <dd>{project.location}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                <dt className="sr-only">Tahun</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>

            {project.summary && <p className="mt-6 text-[15px] leading-relaxed text-ink/85">{project.summary}</p>}

            <div className="mt-8">
              <ButtonLink href={site.contact.whatsappUrl} className="w-full sm:w-auto">
                Diskusikan Proyek Serupa
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
