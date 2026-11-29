import type { Metadata } from "next";
import { Info } from "lucide-react";
import { hasDummyProjects } from "@/data/portfolio";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Rekam jejak pekerjaan PT Metaforma Consultants dalam perencanaan, desain, rekayasa teknik, dan manajemen proyek.",
  alternates: { canonical: "/portofolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        label="Portofolio"
        title="Portofolio Proyek"
        description="Rekam jejak pekerjaan kami mencerminkan kompetensi dan komitmen dalam memberikan solusi terbaik bagi klien."
        image="/images/hero/planning.webp"
        imagePosition="50% 40%"
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Portofolio" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-end lg:gap-16">
              <div>
                <SectionLabel>Pengalaman Kami</SectionLabel>
                <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.4rem]">
                  Pengalaman Kami dalam Berbagai Proyek
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-muted">
                Jelajahi proyek berdasarkan kategori layanan: perencanaan, desain, rekayasa teknik, dan manajemen.
              </p>
            </div>

            {hasDummyProjects && (
              <p className="mt-8 flex items-start gap-3 rounded-[4px] border border-brand-200 bg-brand-50 p-4 text-[13.5px] leading-relaxed text-navy-800">
                <Info className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" aria-hidden />
                <span>
                  Proyek yang ditampilkan saat ini adalah <strong>data contoh (placeholder)</strong> dan bukan
                  proyek nyata PT Metaforma Consultants. Data akan diganti dengan proyek asli.
                </span>
              </p>
            )}
          </Reveal>

          <div className="mt-10">
            <PortfolioBrowser />
          </div>
        </Container>
      </section>
    </>
  );
}
