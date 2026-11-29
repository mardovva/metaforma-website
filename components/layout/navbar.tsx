"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X, Mail } from "lucide-react";
import { navItems, site, type NavItem } from "@/data/site";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/brand-icons";

/** Urutan section di beranda (atas ke bawah) yang dipantau untuk menandai menu aktif. */
const OBSERVED_SECTIONS = ["beranda", "tentang", "layanan", "portofolio", "mengapa", "cta", "kontak"];
/** Section dianggap aktif setelah bagian atasnya melewati garis ini (fraksi tinggi layar dari atas). */
const SPY_LINE = 0.45;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  // Navbar berubah saat di-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy untuk indikator menu aktif (homepage).
  // Dihitung dari posisi scroll, bukan IntersectionObserver: footer (#kontak) pendek sehingga di
  // dasar halaman tidak pernah mencapai garis tengah layar dan menu "Kontak" tidak ikut aktif.
  useEffect(() => {
    if (!isHome) return;
    const sections = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveSection("kontak");
        return;
      }
      const line = window.innerHeight * SPY_LINE;
      let current = sections[0]?.id ?? "beranda";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  // Tutup menu mobile saat pindah halaman
  useEffect(() => setMobileOpen(false), [pathname]);

  // Kunci scroll & dukung tombol Escape ketika menu mobile terbuka
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Beranda paling atas: transparan menyatu dengan hero. Lainnya: putih.
  const transparent = isHome && !scrolled;

  const isActive = (item: NavItem) => {
    if (item.href === "/portofolio") {
      return pathname.startsWith("/portofolio") || (isHome && activeSection === "portofolio");
    }
    if (item.href === "/#layanan" && pathname.startsWith("/layanan")) return true;
    if (!isHome) return false;
    return item.sectionId === activeSection;
  };

  // Kembali ke puncak beranda sekaligus membersihkan hash (#tentang, dst.) dari URL.
  const goTop = (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const handleClick = (item: NavItem) => (e: React.MouseEvent) => {
    if (item.href === "/") goTop(e);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500",
          transparent
            ? "bg-transparent"
            : "bg-white shadow-[0_1px_0_rgba(1,65,255,0.08),0_10px_30px_-18px_rgba(8,24,61,0.3)]",
        )}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-6 lg:h-20">
          <Link href="/" onClick={goTop} aria-label={`${site.name} — Beranda`} className="relative shrink-0">
            {/* Logo asli (latar terang) */}
            <Image
              src="/images/logo/logo-horizontal.png"
              alt={site.name}
              width={970}
              height={141}
              priority
              sizes="(min-width: 1280px) 276px, 250px"
              className={cn(
                "h-[28px] w-auto transition-opacity duration-500 sm:h-9 xl:h-10",
                transparent ? "opacity-0" : "opacity-100",
              )}
            />
            {/* Versi reversed (teks putih, simbol tetap berwarna) untuk di atas foto hero */}
            <Image
              src="/images/logo/logo-horizontal-reversed.png"
              alt=""
              width={970}
              height={141}
              priority
              aria-hidden
              sizes="(min-width: 1280px) 276px, 250px"
              className={cn(
                "absolute inset-0 h-[28px] w-auto transition-opacity duration-500 sm:h-9 xl:h-10",
                transparent ? "opacity-100" : "opacity-0",
              )}
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {navItems.map((item) => {
                const active = isActive(item);
                const isServices = item.label === "Layanan";
                return (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      onClick={handleClick(item)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-1 py-2 text-[13.5px] font-semibold transition-colors",
                        transparent
                          ? active
                            ? "text-white"
                            : "text-white/85 hover:text-white"
                          : active
                            ? "text-brand-700"
                            : "text-ink/80 hover:text-brand-700",
                      )}
                    >
                      {item.label}
                      {isServices && (
                        <ChevronDown
                          aria-hidden
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                        />
                      )}
                      {active && (
                        <motion.span
                          layoutId="nav-indicator"
                          className={cn(
                            "absolute inset-x-0 -bottom-0.5 h-[2px]",
                            transparent ? "bg-white" : "bg-brand-600",
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                    </Link>

                    {isServices && (
                      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <div className="w-[340px] overflow-hidden rounded border border-sky-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(8,24,61,0.4)]">
                          {services.map((s) => (
                            <Link
                              key={s.id}
                              href={`/layanan/${s.slug}`}
                              className="flex items-start gap-3 rounded-sm p-3 transition-colors hover:bg-brand-50"
                            >
                              <ServiceIcon id={s.id} className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                              <span>
                                <span className="block text-sm font-semibold text-navy-900">{s.name}</span>
                                <span className="block text-[12.5px] leading-snug text-muted">{s.summary}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap rounded bg-brand-600 px-4 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-brand-700 hover:shadow-[0_10px_30px_-10px_rgba(1,65,255,0.7)] lg:inline-flex"
            >
              Konsultasikan Proyek Anda
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "-mr-2 flex h-11 w-11 items-center justify-center transition-colors lg:hidden",
                transparent ? "text-white" : "text-navy-900",
              )}
            >
              <Menu className="h-6 w-6" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
            initial={{ opacity: 0, x: reduce ? 0 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pointer-events-none absolute -right-10 top-24 opacity-[0.06]" aria-hidden>
              <Image src="/images/logo/logo-symbol.png" alt="" width={219} height={141} className="w-72" />
            </div>

            <div className="container-x flex h-[68px] shrink-0 items-center justify-between">
              <Link href="/" onClick={(e) => { goTop(e); setMobileOpen(false); }} aria-label={`${site.name} — Beranda`}>
                <Image
                  src="/images/logo/logo-horizontal.png"
                  alt={site.name}
                  width={970}
                  height={141}
                  className="h-[26px] w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="-mr-2 flex h-11 w-11 items-center justify-center text-navy-900"
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="container-x relative flex-1 pt-6">
              <ul className="divide-y divide-sky-line border-y border-sky-line">
                {navItems.map((item, i) => {
                  const active = isActive(item);
                  const isServices = item.label === "Layanan";
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClick(item)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 py-4 text-xl font-semibold",
                          active ? "text-brand-700" : "text-navy-900",
                        )}
                      >
                        {active && <span aria-hidden className="h-5 w-[3px] -skew-x-[24deg] bg-accent" />}
                        {item.label}
                      </Link>
                      {isServices && (
                        <ul className="mb-4 ml-1 space-y-1 border-l border-sky-line pl-4">
                          {services.map((s) => (
                            <li key={s.id}>
                              <Link
                                href={`/layanan/${s.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 py-2 text-[15px] text-muted"
                              >
                                <ServiceIcon id={s.id} className="h-5 w-5 text-brand-600" />
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <ButtonLink href={site.contact.whatsappUrl} className="w-full">
                  Konsultasikan Proyek Anda
                </ButtonLink>
              </div>
            </nav>

            <div className="container-x relative flex items-center gap-5 py-8 text-sm text-muted">
              <a href={site.contact.emailUrl} className="flex items-center gap-2 hover:text-brand-700">
                <Mail className="h-4 w-4" aria-hidden /> Email
              </a>
              <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand-700">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand-700">
                <InstagramIcon className="h-4 w-4" /> Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
