import { pageMetadata } from "@/lib/metadata";
import { featuredProjects, projects, projectYears } from "@/data/portfolio";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";
import { ProjectCard } from "@/components/portfolio/project-card";

export const metadata = pageMetadata({
  title: "Portofolio",
  description:
    "Rekam jejak pekerjaan PT. Metaforma Consultans dalam perencanaan, desain, rekayasa teknik, dan manajemen proyek.",
  path: "/portofolio",
});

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

      {featuredProjects.length > 0 && (
        <section aria-labelledby="proyek-pilihan" className="bg-sky-soft py-16 lg:py-24">
          <Container>
            <Reveal>
              <SectionLabel>Proyek Pilihan</SectionLabel>
              <h2
                id="proyek-pilihan"
                className="mt-5 text-[1.8rem] font-bold leading-tight tracking-tight text-navy-900 sm:text-[2.2rem]"
              >
                Beberapa Proyek Kami
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} href={`/portofolio?proyek=${project.slug}`} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section id="semua-proyek" className="scroll-mt-20 bg-white py-16 lg:py-24">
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
                Jelajahi {projects.length} proyek tahun {projectYears[projectYears.length - 1]}–{projectYears[0]} berdasarkan
                kategori layanan, tahun, dan lokasi.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <PortfolioBrowser />
          </div>
        </Container>
      </section>
    </>
  );
}
