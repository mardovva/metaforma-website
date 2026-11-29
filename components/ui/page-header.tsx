import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { SectionLabel } from "@/components/ui/section-label";

export function PageHeader({
  label,
  title,
  description,
  image,
  imagePosition = "50% 50%",
  crumbs,
}: {
  label: string;
  title: string;
  description?: string;
  image: string;
  imagePosition?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="-z-10 object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/92 via-navy-950/70 to-navy-950/35" />
      <DiagonalAccent variant="hero" className="-z-10 opacity-80" />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/70">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
              </li>
            ))}
          </ol>
        </nav>
        <SectionLabel tone="light">{label}</SectionLabel>
        <h1 className="mt-5 max-w-3xl text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>
        )}
      </Container>
    </section>
  );
}
