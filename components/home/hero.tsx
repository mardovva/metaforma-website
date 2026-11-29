"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { HERO_INTERVAL_MS, heroSlides } from "@/data/hero";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { SectionLabel } from "@/components/ui/section-label";

type SlideState = { index: number; prev: number | null };

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsed = useRef(0);

  const [slide, setSlide] = useState<SlideState>({ index: 0, prev: null });
  const [cycle, setCycle] = useState(0); // memicu restart progress
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const paused = userPaused || !inView;
  const { index } = slide;
  const active = heroSlides[index];

  const goTo = useCallback((next: number) => {
    elapsed.current = 0;
    setSlide((s) => ({ index: next, prev: s.index === next ? s.prev : s.index }));
    setCycle((c) => c + 1);
  }, []);

  // Hentikan auto-play saat hero tidak terlihat (hemat performa)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Progress indicator + auto-advance dengan satu loop rAF agar selalu sinkron
  useEffect(() => {
    fillRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.transform = `scaleX(${i === index ? elapsed.current / HERO_INTERVAL_MS : 0})`;
    });
    if (paused) return;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += Math.min(now - last, 100);
      last = now;
      const p = Math.min(elapsed.current / HERO_INTERVAL_MS, 1);
      const fill = fillRefs.current[index];
      if (fill) fill.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        goTo((index + 1) % heroSlides.length);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, cycle, paused, goTo]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      ref={sectionRef}
      id="beranda"
      aria-roledescription="carousel"
      aria-label="Layanan PT Metaforma Consultants"
      className="relative isolate h-svh min-h-[620px] w-full overflow-hidden bg-navy-950 text-white"
    >
      <h1 className="sr-only">
        {site.name} — {site.slogan}
      </h1>

      {/* Background slides */}
      <div className="absolute inset-0">
        {heroSlides.map((s, i) => {
          const isActive = i === index;
          const isPrev = i === slide.prev;
          return (
            <div
              key={s.id}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out",
                isActive ? "z-[1] opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={s.image}
                alt={isActive ? s.alt : ""}
                fill
                priority={i === 0}
                sizes="100vw"
                quality={75}
                style={{ "--pm": s.positionMobile, "--pd": s.position } as CSSProperties}
                className={cn(
                  "object-cover [object-position:var(--pm)] md:[object-position:var(--pd)]",
                  (isActive || isPrev) && !reduce && "hero-zoom",
                )}
              />
            </div>
          );
        })}
      </div>

      {/* Overlay untuk keterbacaan teks */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-navy-950/85 via-navy-950/50 to-navy-950/10 max-md:bg-navy-950/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-2/5 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-navy-950/30 to-transparent" />

      {/* Diagonal signature (CSS, bukan bagian foto) */}
      <DiagonalAccent
        variant="hero"
        className="z-[3] opacity-70 [mask-image:linear-gradient(to_bottom,black_45%,transparent_82%)] sm:opacity-100"
      />

      {/* Konten teks */}
      <div className="container-x relative z-10 flex h-full flex-col justify-center pb-40 pt-28 md:pb-44">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
              exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.35 } },
            }}
            className="max-w-3xl"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
              }}
            >
              <SectionLabel tone="light">{active.label}</SectionLabel>
            </motion.div>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
              }}
              className={cn(
                "mt-6 max-w-[34ch] text-balance font-semibold leading-[1.12] tracking-tight text-white sm:max-w-[30ch] lg:max-w-[28ch]",
                active.description.length > 100
                  ? "text-[1.55rem] sm:text-[2.1rem] lg:text-[2.6rem] xl:text-[2.9rem]"
                  : "text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] xl:text-[4rem]",
              )}
            >
              {active.description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigasi slide */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-x pb-5 md:pb-8">
          {/* Mobile: label aktif + kontrol */}
          <div className="mb-3 flex items-center justify-between md:hidden">
            <p className="text-sm font-semibold text-white">
              <span className="mr-2 text-white/50">
                {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
              {active.navLabel}
            </p>
            <PauseButton paused={userPaused} onToggle={() => setUserPaused((p) => !p)} />
          </div>

          <div className="flex items-end gap-6 lg:gap-10">
            <div role="tablist" aria-label="Pilih slide" className="grid flex-1 grid-cols-5 gap-2 sm:gap-4 lg:gap-6">
              {heroSlides.map((s, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={s.navLabel}
                    onClick={() => goTo(i)}
                    className="group flex flex-col items-stretch justify-start text-left outline-offset-4"
                  >
                    <span className="block py-3 md:py-0">
                      <span className="relative block h-[3px] overflow-hidden bg-white/25 transition-colors group-hover:bg-white/40">
                        <span
                          ref={(el) => {
                            fillRefs.current[i] = el;
                          }}
                          className="absolute inset-0 origin-left bg-brand-500"
                          style={{ transform: "scaleX(0)" }}
                        />
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-4 hidden text-[13px] font-semibold leading-snug transition-colors duration-300 md:block lg:text-base",
                        isActive ? "text-white" : "text-white/55 group-hover:text-white/90",
                      )}
                    >
                      {s.navLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden shrink-0 items-center gap-3 md:flex">
              <PauseButton paused={userPaused} onToggle={() => setUserPaused((p) => !p)} />
              <a
                href="#tentang"
                aria-label="Gulir ke bawah"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-navy-900"
              >
                <ArrowDown className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Putar slide otomatis" : "Jeda slide otomatis"}
      className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
    >
      {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
    </button>
  );
}
