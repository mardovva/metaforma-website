import Image from "next/image";
import { values, whyHeading, whySubheading } from "@/data/values";
import { Container } from "@/components/ui/container";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ValueIcon } from "@/components/ui/service-icon";

const clip = "polygon(22% 0, 100% 0, 100% 100%, 0 100%)";

export function WhyChoose() {
  return (
    <section id="mengapa" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <DiagonalAccent variant="light" className="opacity-60" />

      {/* Gambar sisi kanan (desktop) — dipotong diagonal dengan clip-path */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-[34%] lg:block"
        style={{ clipPath: clip }}
      >
        <Image
          src="/images/hero/planning.webp"
          alt=""
          fill
          sizes="34vw"
          quality={70}
          className="object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/25 via-transparent to-navy-900/40" />
      </div>
      <div
        aria-hidden
        className="absolute inset-y-0 right-[27%] hidden w-3 -skew-x-[24deg] bg-accent lg:block"
        style={{ right: "calc(34% - 2.6rem)" }}
      />

      <Container className="relative">
        <div className="lg:max-w-[62%]">
          <Reveal>
            <SectionLabel>{whyHeading.replace("?", "")}</SectionLabel>
            <h2 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-[2.6rem] lg:text-[3rem]">
              {whySubheading}
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-x-8 gap-y-0 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value, i) => (
              <li
                key={value.id}
                className="border-t border-sky-line py-7 xl:border-l xl:border-t-0 xl:py-1 xl:pl-6 xl:first:border-l-0 xl:first:pl-0"
              >
                <Reveal delay={i * 0.08}>
                  <ValueIcon id={value.id} className="h-10 w-10 text-brand-600" />
                  <h3 className="mt-5 text-[16px] font-bold leading-snug text-navy-900">{value.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{value.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* Gambar untuk tablet/mobile */}
        <Reveal className="mt-10 lg:hidden">
          <div className="relative aspect-[16/8] overflow-hidden" style={{ clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)" }}>
            <Image
              src="/images/hero/planning.webp"
              alt="Pandangan udara kawasan perkotaan hijau yang terencana"
              fill
              sizes="100vw"
              quality={70}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-600/25 via-transparent to-navy-900/40" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
