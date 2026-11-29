import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { DiagonalAccent } from "@/components/ui/diagonal-accent";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

export function CallToAction() {
  return (
    <section
      id="cta"
      className="relative isolate overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-20 text-white lg:py-24"
    >
      <DiagonalAccent variant="dark" />
      <Container className="relative">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="max-w-2xl">
              <h2 className="text-[1.9rem] font-bold leading-tight tracking-tight sm:text-[2.4rem] lg:text-[2.8rem]">
                Mari Wujudkan Proyek Anda Bersama Metaforma.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                Diskusikan kebutuhan konsultansi Anda dengan tim kami untuk mendapatkan solusi terbaik.
              </p>
            </div>
            <div className="shrink-0">
              <ButtonLink href={site.contact.whatsappUrl} variant="white" className="px-8 py-4 text-base">
                Hubungi Kami
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
