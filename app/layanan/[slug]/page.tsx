import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { site } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ServiceIcon } from "@/components/ui/service-icon";
import { CallToAction } from "@/components/home/cta";
import { ProjectCard } from "@/components/portfolio/project-card";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} — Layanan`,
    description: `${service.summary} Layanan ${service.name} dari ${site.name}.`,
    alternates: { canonical: `/layanan/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((p) => p.category === service.id).slice(0, 6);
  const others = services.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHeader
        label="Layanan Kami"
        title={service.name}
        description={service.summary}
        image={service.heroImage}
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: service.name },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
            <Reveal>
              <SectionLabel>Ruang Lingkup</SectionLabel>
              <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.4rem]">
                {service.summary}
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-sky-line pt-4 text-[15px] text-ink">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink href={site.contact.whatsappUrl}>Konsultasikan Proyek Anda</ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <aside aria-label="Layanan lainnya" className="rounded-[4px] border border-sky-line bg-sky-soft p-6">
                <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-navy-900">Layanan Lainnya</h2>
                <ul className="mt-4 divide-y divide-sky-line">
                  {others.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/layanan/${s.slug}`}
                        className="group flex items-center gap-4 py-4 transition-colors hover:text-brand-700"
                      >
                        <ServiceIcon id={s.id} className="h-8 w-8 shrink-0 text-brand-600" />
                        <span className="flex-1">
                          <span className="block font-semibold text-navy-900 group-hover:text-brand-700">{s.name}</span>
                          <span className="block text-[13px] leading-snug text-muted">{s.summary}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>

      {service.details && (
        <section className="bg-sky-soft py-16 lg:py-24">
          <Container>
            <Reveal>
              <SectionLabel>Rincian Layanan</SectionLabel>
              <h2 className="mt-5 max-w-2xl text-[1.8rem] font-bold leading-tight tracking-tight text-navy-900 sm:text-[2.2rem]">
                Survei, asesmen, dan pendampingan
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {service.details.map((d, i) => (
                <li key={d.title}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <article className="h-full rounded-[4px] border border-sky-line bg-white p-7">
                      <h3 className="text-lg font-bold text-navy-900">{d.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-muted">{d.description}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14.5px] text-muted">
              Layanan manajemen lainnya tersedia sesuai kebutuhan proyek — silakan konsultasikan dengan kami.
            </p>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section className={service.details ? "bg-white py-16 lg:py-24" : "bg-sky-soft py-16 lg:py-24"}>
          <Container>
            <Reveal>
              <SectionLabel>Portofolio</SectionLabel>
              <h2 className="mt-5 text-[1.8rem] font-bold leading-tight tracking-tight text-navy-900 sm:text-[2.2rem]">
                Proyek {service.name}
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((project) => (
                <li key={project.slug}>
                  <ProjectCard
                    project={project}
                    href={`/portofolio?proyek=${project.slug}`}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CallToAction />
    </>
  );
}
