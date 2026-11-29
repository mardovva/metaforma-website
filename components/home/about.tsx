import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "@/components/ui/container";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

export function About() {
  const [lead, ...rest] = site.about;
  return (
    <section id="tentang" className="relative overflow-hidden bg-sky-soft py-20 lg:py-28">
      <DiagonalAccent variant="light" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal x={-24} y={0}>
            <div className="relative">
              {/* Aksen diagonal di belakang foto */}
              <span
                aria-hidden
                className="absolute -bottom-5 -right-2 h-40 w-14 -skew-x-[24deg] bg-brand-600/90 sm:w-16"
              />
              <span
                aria-hidden
                className="absolute -bottom-5 right-9 h-40 w-2.5 -skew-x-[24deg] bg-accent sm:right-11"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-brand-100 shadow-[0_30px_60px_-30px_rgba(8,24,61,0.45)]">
                <Image
                  src="/images/hero/management.webp"
                  alt="Tim konsultan berdiskusi dan merencanakan proyek bersama"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  quality={75}
                  className="object-cover object-[55%_50%]"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionLabel>Tentang Kami</SectionLabel>
              <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.6rem] lg:text-[3rem]">
                Integrating Knowledge.
                <br />
                <span className="text-brand-600">Delivering Solutions.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-7 text-[1.05rem] font-medium leading-relaxed text-ink sm:text-lg">{lead}</p>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
                {rest.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link
                href="/#layanan"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
              >
                Lihat Layanan Kami
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
