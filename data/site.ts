/**
 * Sumber tunggal informasi perusahaan. Ubah di sini, seluruh website ikut berubah.
 */

const address =
  "Ruko Madani Regency, Jl. Cijambe No. 12, Pasir Endah, Ujungberung, Kota Bandung, 40619";

export const site = {
  name: "PT Metaforma Consultants",
  shortName: "Metaforma",
  slogan: "Building a More Sustainable Future",
  tagline: "Planning, Design, Engineering and Management",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://id-metaforma.com",
  description:
    "PT Metaforma Consultants adalah perusahaan jasa konsultansi multidisiplin di bidang perencanaan, rekayasa teknik, lingkungan, dan pengembangan wilayah.",
  about: [
    "PT Metaforma Consultants merupakan perusahaan jasa konsultansi multidisiplin yang berkomitmen menghadirkan solusi profesional dalam bidang perencanaan, rekayasa teknik, lingkungan, dan pengembangan wilayah.",
    "Dengan mengintegrasikan kompetensi tenaga ahli dari berbagai disiplin ilmu, kami mengembangkan pendekatan kerja yang sistematis, analitis, dan berorientasi pada kebutuhan klien.",
    "Kami percaya bahwa setiap proyek membutuhkan lebih dari sekadar perencanaan. Dibutuhkan pemahaman menyeluruh, ketepatan analisis, koordinasi yang efektif, serta komitmen terhadap kualitas hasil pekerjaan.",
    "Melalui kolaborasi profesional dan pengembangan kompetensi berkelanjutan, Metaforma berupaya menjadi mitra terpercaya dalam mendukung pembangunan yang terencana, efektif, dan berkelanjutan.",
  ],
  contact: {
    email: "info@id-metaforma.com",
    emailUrl: "mailto:info@id-metaforma.com",
    address,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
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

export const copyright = "© 2026 PT Metaforma Consultants. All rights reserved.";
