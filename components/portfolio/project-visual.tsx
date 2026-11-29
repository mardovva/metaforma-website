import { Shapes } from "lucide-react";
import type { ProjectCategory } from "@/data/portfolio";
import { ServiceIcon } from "@/components/ui/service-icon";
import { cn } from "@/lib/cn";

/**
 * Panel visual proyek TANPA foto: ikon kategori + aksen diagonal CSS.
 * Dipakai karena dokumen sumber belum memuat dokumentasi/foto proyek.
 */
export function ProjectVisual({
  category,
  className,
  iconClassName,
}: {
  category: ProjectCategory;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("relative block overflow-hidden bg-navy-900", className)}
      style={{ backgroundImage: "linear-gradient(120deg, var(--color-navy-900) 0%, var(--color-navy-700) 100%)" }}
    >
      <span className="absolute -right-3 top-0 h-full w-10 -skew-x-[24deg] bg-brand-500/45" />
      <span className="absolute right-10 top-0 h-full w-3 -skew-x-[24deg] bg-accent-bright/70" />
      <span className="absolute inset-0 flex items-center pl-5">
        {category === "other" ? (
          <Shapes strokeWidth={1.5} className={cn("h-9 w-9 text-white/90", iconClassName)} />
        ) : (
          <ServiceIcon id={category} className={cn("h-9 w-9 text-white/90", iconClassName)} />
        )}
      </span>
    </span>
  );
}
