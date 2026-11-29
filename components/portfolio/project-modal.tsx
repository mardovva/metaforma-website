"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { MapPin, X, CalendarDays, Building2 } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { serviceLabel } from "@/data/services";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/data/site";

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
      className="project-dialog m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-4xl overflow-hidden rounded-[4px] bg-white p-0 text-ink shadow-[0_40px_100px_-20px_rgba(5,15,40,0.6)] backdrop:bg-navy-950/70"
    >
      {project && (
        <div className="flex max-h-[92vh] flex-col overflow-y-auto md:grid md:grid-cols-[1.05fr_1fr] md:overflow-hidden">
          <div className="relative aspect-[4/3] shrink-0 md:aspect-auto md:min-h-[460px]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              quality={80}
              className="object-cover"
            />
            {project.isDummy && (
              <span className="absolute left-4 top-4 rounded-[3px] bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-800">
                Data Contoh
              </span>
            )}
          </div>

          <div className="relative flex flex-col p-6 sm:p-8 md:max-h-[92vh] md:overflow-y-auto">
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-navy-900 transition-colors hover:bg-brand-50"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <p className="pr-10 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
              {serviceLabel[project.category]}
            </p>
            <h2 id="project-title" className="mt-2 pr-8 text-2xl font-bold leading-tight text-navy-900">
              {project.title}
            </h2>

            <dl className="mt-5 grid gap-3 text-[14px] text-muted">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-brand-600" aria-hidden />
                <dt className="sr-only">Lokasi</dt>
                <dd>{project.location}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 text-brand-600" aria-hidden />
                <dt className="sr-only">Tahun</dt>
                <dd>{project.year}</dd>
              </div>
              {project.client && (
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-brand-600" aria-hidden />
                  <dt className="sr-only">Klien</dt>
                  <dd>{project.client}</dd>
                </div>
              )}
            </dl>

            <p className="mt-6 text-[15px] leading-relaxed text-ink/85">{project.description}</p>

            {project.scope && project.scope.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-bold text-navy-900">Ruang Lingkup</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-muted">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-3 w-[3px] shrink-0 -skew-x-[24deg] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.isDummy && (
              <p className="mt-6 rounded-[3px] border border-sky-line bg-sky-soft p-3 text-[12.5px] leading-relaxed text-muted">
                Ini adalah data contoh (placeholder) dan bukan proyek nyata {site.name}.
              </p>
            )}

            <div className="mt-8 md:mt-auto md:pt-8">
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
