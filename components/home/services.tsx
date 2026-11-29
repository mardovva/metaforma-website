import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ServiceIcon } from "@/components/ui/service-icon";

export function Services() {
  return (
    <section id="layanan" className="relative bg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end lg:gap-16">
            <div>
              <SectionLabel>Layanan Kami</SectionLabel>
              <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.6rem] lg:text-[3rem]">
                Solusi Konsultansi Multidisiplin
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-muted lg:pb-1.5">
              Kami menghadirkan layanan konsultansi yang komprehensif untuk mendukung perencanaan dan
              pengembangan di berbagai bidang.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.id} className="flex">
              <Reveal delay={i * 0.08} className="flex w-full">
                <Link
                  href={`/layanan/${service.slug}`}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[4px] border border-sky-line bg-sky-soft p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-[0_28px_50px_-28px_rgba(1,65,255,0.45)] focus-visible:-translate-y-1.5"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-brand-600 to-brand-600 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-6 top-0 h-full w-12 -skew-x-[24deg] bg-brand-600/0 transition-colors duration-500 group-hover:bg-brand-600/[0.04]"
                  />
                  <div className="flex items-start justify-between">
                    <ServiceIcon
                      id={service.id}
                      className="h-12 w-12 text-brand-600 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="text-xs font-bold tabular-nums tracking-widest text-brand-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-bold text-navy-900">{service.name}</h3>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{service.summary}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
                    <span className="sr-only">Selengkapnya tentang {service.name}</span>
                    <ArrowRight
                      aria-hidden
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
