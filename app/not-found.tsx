import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

export default function NotFound() {
  return (
    <section className="bg-sky-soft pb-24 pt-44">
      <Container>
        <SectionLabel>404</SectionLabel>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Halaman yang Anda cari mungkin telah dipindahkan atau tidak tersedia.
        </p>
        <div className="mt-8">
          <ButtonLink href="/">Kembali ke Beranda</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
