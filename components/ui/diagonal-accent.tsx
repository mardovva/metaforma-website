import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Elemen diagonal merah–biru khas Metaforma.
 * Dibuat murni dengan CSS (skew), BUKAN bagian dari foto, dan dengan opacity rendah
 * agar tidak mengganggu keterbacaan konten.
 */

type Strip = {
  /** posisi horizontal: gunakan left ATAU right */
  right?: string;
  left?: string;
  width: string;
  color: string;
  opacity: number;
};

const BLUE = "var(--color-brand-600)";
const BLUE_BRIGHT = "var(--color-brand-500)";
const RED = "var(--color-accent-bright)";
const WHITE = "#ffffff";

const variants = {
  /** Di atas foto hero (gelap) */
  hero: [
    { right: "-3%", width: "11vw", color: WHITE, opacity: 0.06 },
    { right: "4%", width: "5vw", color: BLUE_BRIGHT, opacity: 0.3 },
    { right: "10.5%", width: "2.2vw", color: RED, opacity: 0.38 },
    { right: "14.5%", width: "0.7vw", color: WHITE, opacity: 0.2 },
  ],
  /** Di atas background putih / light blue */
  light: [
    { right: "-4%", width: "15vw", color: BLUE, opacity: 0.06 },
    { right: "8%", width: "3.5vw", color: BLUE, opacity: 0.07 },
  ],
  /** Di atas navy (CTA) */
  dark: [
    { left: "-13%", width: "10vw", color: BLUE_BRIGHT, opacity: 0.28 },
    { left: "-4%", width: "2vw", color: RED, opacity: 0.5 },
    { right: "-4%", width: "13vw", color: BLUE_BRIGHT, opacity: 0.3 },
    { right: "10%", width: "4vw", color: RED, opacity: 0.5 },
    { right: "16%", width: "1vw", color: WHITE, opacity: 0.18 },
  ],
  /** Sisi kanan footer */
  footer: [
    { right: "2%", width: "4.2vw", color: RED, opacity: 0.9 },
    { right: "7.5%", width: "4.2vw", color: BLUE, opacity: 0.85 },
  ],
} satisfies Record<string, Strip[]>;

export type DiagonalVariant = keyof typeof variants;

export function DiagonalAccent({
  variant,
  className,
}: {
  variant: DiagonalVariant;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {(variants[variant] as Strip[]).map((s, i) => {
        const style: CSSProperties = {
          top: "-10%",
          bottom: "-10%",
          width: s.width,
          background: s.color,
          opacity: s.opacity,
          transform: "skewX(-24deg)",
          ...(s.right !== undefined ? { right: s.right } : { left: s.left }),
        };
        return <span key={i} className="absolute block" style={style} />;
      })}
    </div>
  );
}
