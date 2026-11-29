import { cn } from "@/lib/cn";

/** Label kecil dengan garis diagonal merah — elemen identitas Metaforma */
export function SectionLabel({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em]",
        tone === "dark" ? "text-brand-700" : "text-white/90",
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-block h-[18px] w-[3px] -skew-x-[24deg] bg-accent"
      />
      {children}
    </p>
  );
}
