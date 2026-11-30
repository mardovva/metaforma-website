"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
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
  const [inView, setInView] = useState(true);
  const paused = !inView;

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
  /** Varian masuk: naik dari bawah sambil memudar (tanpa gerak bila pengguna memilih reduced motion). */
  const fadeUp = (offset: number, duration: number) => ({
    hidden: { opacity: 0, y: reduce ? 0 : offset },
    show: { opacity: 1, y: 0, transition: { duration, ease } },
  });

  return (
    <section
      ref={sectionRef}
      id="beranda"
      aria-roledescription="carousel"
      aria-label="Layanan PT. Metaforma Consultans"
      className="relative isolate h-svh min-h-[620px] w-full overflow-hidden bg-navy-950 text-white"
    >
      <h1 className="sr-only">{site.name}</h1>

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
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-40 bg-gradient-to-b from-navy-950/60 to-transparent" />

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
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp(16, 0.7)}>
              <SectionLabel tone="light" size="lg">
                {active.label}
              </SectionLabel>
            </motion.div>
            {"fields" in active ? (
              <motion.div variants={fadeUp(28, 0.9)} className="mt-6">
                <p className="max-w-[40ch] text-balance text-base font-medium leading-snug text-white/90 sm:text-lg lg:text-xl">
                  {active.lead}
                </p>
                <p className="mt-3 text-[2rem] font-semibold leading-[1.08] tracking-tight [text-shadow:0_2px_22px_rgba(5,15,40,0.6)] sm:text-[2.7rem] lg:text-[3.3rem] xl:text-[3.6rem]">
                  {active.fields.map((field, i) => {
                    const isLast = i === active.fields.length - 1;
                    return (
                      <span key={field.text} className="block">
                        {isLast && <span className="text-white">dan </span>}
                        <span className={field.color}>
                          {field.text}
                          {isLast ? "." : ","}
                        </span>
                      </span>
                    );
                  })}
                </p>
              </motion.div>
            ) : (
              <motion.p
                variants={fadeUp(28, 0.9)}
                className="mt-6 max-w-[34ch] text-balance text-[2.1rem] font-semibold leading-[1.12] tracking-tight text-white sm:max-w-[30ch] sm:text-[3rem] lg:max-w-[28ch] lg:text-[3.6rem] xl:text-[4rem]"
              >
                {active.description}
              </motion.p>
            )}
            {active.href && (
              <motion.div variants={fadeUp(20, 0.8)} className="mt-7 md:mt-9">
                <Link
                  href={active.href}
                  aria-label={`Pelajari layanan ${active.navLabel}`}
                  className="group inline-flex items-center gap-4 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white outline-offset-8 md:text-[13.5px]"
                >
                  Pelajari lebih lanjut
                  <svg
                    aria-hidden
                    viewBox="0 0 44 12"
                    className="h-3 w-11 overflow-visible transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                  >
                    <line x1="0" y1="6" x2="34" y2="6" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M32 0.5 L44 6 L32 11.5 Z" fill="currentColor" />
                  </svg>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigasi slide */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-x pb-5 md:pb-8">
          {/* Mobile: label slide aktif */}
          <div className="mb-3 flex items-center md:hidden">
            <p className="text-sm font-semibold text-white">
              <span className="mr-2 text-white/50">
                {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
              {active.navLabel}
            </p>
          </div>

          <div>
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

          </div>
        </div>
      </div>

      {/* Tombol gulir: di sisi kanan layar, sejajar dengan label slide */}
      <a
        href="#tentang"
        aria-label="Gulir ke bawah"
        className="absolute bottom-6 right-[var(--pad)] z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-navy-900 md:flex"
      >
        <ArrowDown className="h-5 w-5" aria-hidden />
      </a>
    </section>
  );
}
