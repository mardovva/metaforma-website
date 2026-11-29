import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "white";

const base =
  "group inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-out focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 hover:shadow-[0_10px_30px_-10px_rgba(1,65,255,0.7)]",
  outline:
    "border border-brand-600 text-brand-700 hover:bg-brand-600 hover:text-white",
  white: "bg-white text-navy-900 hover:bg-brand-50 hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.5)]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const external = /^https?:\/\//.test(href);
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
