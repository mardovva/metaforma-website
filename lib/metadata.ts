import type { Metadata } from "next";
import { site } from "@/data/site";

/** Gambar pratinjau untuk media sosial (sama dengan hero utama). */
export const ogImage = {
  url: "/images/hero/main.webp",
  width: 1672,
  height: 941,
  alt: "PT. Metaforma Consultans — jembatan dan kota yang terencana",
};

/**
 * Metadata halaman dalam (selain beranda). Open Graph dan Twitter ikut diisi lengkap karena
 * Next.js tidak menggabungkan objek `openGraph` halaman dengan milik layout, sehingga `og:url`
 * dan judul beranda tidak terbawa ke halaman lain.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}
