import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { serviceLabel } from "@/data/services";
import { cn } from "@/lib/cn";

type Common = { project: Project; className?: string; priority?: boolean; sizes?: string };

type Props = Common & ({ href: string; onSelect?: never } | { onSelect: () => void; href?: never });

export function ProjectCard({ project, className, priority, sizes, href, onSelect }: Props) {
  const body = (
    <>
      <span className="relative block aspect-[4/3] overflow-hidden bg-brand-100">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 320px, 80vw"}
          quality={75}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {project.isDummy && (
          <span className="absolute left-3 top-3 rounded-[3px] bg-white/95 px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-navy-800">
            Data Contoh
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
          {serviceLabel[project.category]}
        </span>
        <span className="mt-2 block text-[17px] font-bold leading-snug text-navy-900 group-hover:text-brand-700">
          {project.title}
        </span>
        <span className="mt-2 line-clamp-2 block flex-1 text-[14px] leading-relaxed text-muted">
          {project.summary}
        </span>
        <span className="mt-4 flex items-center gap-1.5 border-t border-sky-line pt-4 text-[12.5px] text-muted">
          <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          {project.location}
          <span aria-hidden className="mx-1">•</span>
          {project.year}
        </span>
      </span>
    </>
  );

  const classes = cn(
    "group flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-sky-line bg-white text-left transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(8,24,61,0.45)]",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onSelect} className={classes}>
      {body}
    </button>
  );
}
