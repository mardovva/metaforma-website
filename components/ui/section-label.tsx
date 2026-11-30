import { cn } from "@/lib/cn";

/** Label kecil dengan garis diagonal merah — elemen identitas Metaforma */
export function SectionLabel({
  children,
  tone = "dark",
  size = "md",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  /** `lg` dipakai pada hero, tempat label perlu tampil lebih menonjol */
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-bold uppercase",
        size === "lg"
          ? "text-[14px] tracking-[0.2em] sm:text-base lg:text-lg"
          : "text-[12px] tracking-[0.22em]",
        tone === "dark" ? "text-brand-700" : "text-white/90",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block -skew-x-[24deg] bg-accent",
          size === "lg" ? "h-[22px] w-[4px] lg:h-[26px]" : "h-[18px] w-[3px]",
        )}
      />
      {children}
    </p>
  );
}
