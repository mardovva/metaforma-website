import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { copyright, navItems, site } from "@/data/site";
import { Container } from "@/components/ui/container";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/brand-icons";

const linkClass = "flex items-start gap-3 text-[14px] leading-relaxed text-muted transition-colors hover:text-brand-700";

export function Footer() {
  const { contact } = site;
  return (
    <footer id="kontak" className="relative">
      <div className="relative overflow-hidden bg-sky-soft">
        <DiagonalAccent variant="footer" className="hidden md:block [mask-image:linear-gradient(to_top,black_30%,transparent_70%)]" />
        <Container className="relative py-16 md:pr-[18vw] lg:py-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.5fr] lg:gap-14">
            <div>
              <Link href="/" aria-label={`${site.name} — Beranda`}>
                <Image
                  src="/images/logo/logo-horizontal.png"
                  alt={site.name}
                  width={970}
                  height={141}
                  sizes="280px"
                  className="h-auto w-[240px] sm:w-[280px]"
                />
              </Link>
              <p className="mt-6 text-lg font-semibold italic leading-snug text-navy-800">
                {site.slogan}
              </p>
            </div>

            <nav aria-label="Navigasi footer">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-navy-900">Navigasi</h2>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-[14px] text-muted transition-colors hover:text-brand-700">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-navy-900">Informasi</h2>
              <ul className="mt-5 space-y-4">
                <li>
                  <a href={contact.emailUrl} className={linkClass}>
                    <Mail className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" aria-hidden />
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" aria-hidden />
                    {contact.address}
                  </a>
                </li>
                <li>
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <WhatsAppIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" />
                    {contact.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <InstagramIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" />
                    {contact.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-navy-900 text-white/80">
        <Container className="py-5 text-[13px]">{copyright}</Container>
      </div>
    </footer>
  );
}
