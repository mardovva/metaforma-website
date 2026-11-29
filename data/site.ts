/**
 * Sumber tunggal informasi perusahaan. Ubah di sini, seluruh website ikut berubah.
 */

const address = {
  street: "Ruko Madani Regency, Jl. Cijambe No. 12, Pasir Endah, Ujungberung",
  city: "Kota Bandung",
  postalCode: "40619",
};

/** Nomor WhatsApp sementara, format internasional tanpa tanda "+". */
const whatsappNumber = "6281214086973";

export const site = {
  name: "PT. Metaforma Consultans",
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
    address: `${address.street}, ${address.city}, ${address.postalCode}`,
    addressParts: address,
    // Lokasi kantor di Google Maps (PT. Metaforma Consultans)
    mapsUrl: "https://maps.app.goo.gl/65kL1uk8YgkKfZPi8",
    // Nomor sementara
    whatsappDisplay: "0812-1408-6973",
    whatsappUrl: `https://wa.me/${whatsappNumber}`,
    telephone: `+${whatsappNumber}`,
    instagramHandle: "@metaforma.consultans",
    instagramUrl: "https://www.instagram.com/metaforma.consultans/",
  },
} as const;

export type NavItem = {
  label: string;
  /** Anchor section di homepage (mis. "/#tentang") atau path halaman lain */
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

export const copyright = `© ${new Date().getFullYear()} ${site.name}. Seluruh hak cipta dilindungi.`;
