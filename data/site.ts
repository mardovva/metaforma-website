/**
 * Sumber tunggal informasi perusahaan. Ubah di sini, seluruh website ikut berubah.
 */

const address =
  "Ruko Madani Regency, Jl. Cijambe No. 12, Pasir Endah, Ujungberung, Kota Bandung, 40619";

export const site = {
  name: "PT. Metaforma Consultans",
  shortName: "Metaforma",
  tagline: "Konsultansi Multidisiplin",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://id-metaforma.com",
  description:
    "PT. Metaforma Consultans adalah perusahaan jasa konsultansi multidisiplin di bidang perencanaan, rekayasa teknik, lingkungan, dan pengembangan wilayah.",
  about: [
    "PT. Metaforma Consultans adalah perusahaan jasa konsultansi multidisiplin di bidang perencanaan, rekayasa teknik, lingkungan, dan pengembangan wilayah.",
    "Dengan tenaga ahli dari berbagai disiplin ilmu, kami bekerja secara sistematis dan analitis, sesuai kebutuhan klien.",
  ],
  contact: {
    email: "info@id-metaforma.com",
    emailUrl: "mailto:info@id-metaforma.com",
    address,
    // Lokasi kantor di Google Maps (PT. Metaforma Consultans)
    mapsUrl: "https://maps.app.goo.gl/65kL1uk8YgkKfZPi8",
    // Nomor sementara
    whatsappDisplay: "0812-1408-6973",
    whatsappUrl: "https://wa.me/6281214086973",
    instagramHandle: "@metaforma.consultans",
    instagramUrl: "https://www.instagram.com/metaforma.consultans/",
  },
} as const;

export type NavItem = {
  label: string;
  /** Anchor section di homepage (tanpa #), atau path halaman lain */
  href: string;
  /** id section untuk scroll-spy */
  sectionId?: string;
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/", sectionId: "beranda" },
  { label: "Tentang Kami", href: "/#tentang", sectionId: "tentang" },
  { label: "Layanan", href: "/#layanan", sectionId: "layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Kontak", href: "/#kontak", sectionId: "kontak" },
];

export const copyright = "© 2026 PT. Metaforma Consultans. All rights reserved.";
