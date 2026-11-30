import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Gambar pratinjau untuk media sosial dan WhatsApp (logo di atas latar putih, 1200x630).
 * Memakai PNG karena WebP belum didukung semua platform pratinjau.
 */
export const ogImage = {
  url: "/images/og.png",
  width: 1200,
  height: 630,
  alt: "Logo PT. Metaforma Consultans — Planning, Design, Engineering and Management",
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
