"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectCard } from "@/components/portfolio/project-card";

export function PortfolioPreview() {
  const scroller = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.clientWidth ?? 320) + 20;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="portofolio" className="relative overflow-x-clip bg-white pb-20 lg:pb-28">
      <Container>
        <div className="border-t border-sky-line pt-20 lg:pt-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
            <Reveal>
              <SectionLabel>Portofolio</SectionLabel>
              <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.4rem]">
                Pengalaman Kami dalam Berbagai Proyek
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Rekam jejak pekerjaan kami mencerminkan kompetensi dan komitmen dalam memberikan solusi
                terbaik bagi klien.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href="/portofolio" variant="outline">
                  Lihat Portofolio
                </ButtonLink>
                <div className="flex gap-2">
                  <CarouselButton label="Sebelumnya" disabled={!canPrev} onClick={() => scrollByCard(-1)}>
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </CarouselButton>
                  <CarouselButton label="Berikutnya" disabled={!canNext} onClick={() => scrollByCard(1)}>
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </CarouselButton>
                </div>
              </div>
            </Reveal>

            <div className="min-w-0">
              <Reveal delay={0.1}>
                <ul
                  ref={scroller}
                  onScroll={update}
                  aria-label="Contoh portofolio"
                  className="bleed-right no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pr-[var(--pad)]"
                >
                  {projects.map((project, i) => (
                    <li key={project.slug} className="w-[78vw] shrink-0 snap-start sm:w-[320px]">
                      <ProjectCard
                        project={project}
                        href={`/portofolio?proyek=${project.slug}`}
                        priority={false}
                        sizes="(min-width: 640px) 320px, 78vw"
                        className={i === 0 ? "" : ""}
                      />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-line bg-white text-navy-900 transition-all duration-300 hover:border-brand-600 hover:bg-brand-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-sky-line disabled:hover:bg-white disabled:hover:text-navy-900"
    >
      {children}
    </button>
  );
}
