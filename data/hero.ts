/** Satu bidang yang disorot pada slide utama: tampil besar dengan warnanya sendiri. */
export type HeroField = {
  text: string;
  /** Kelas warna teks Tailwind: biru dan merah identitas Metaforma, selang-seling */
  color: string;
};

type HeroSlideBase = {
  id: string;
  /** Label di atas deskripsi */
  label: string;
  /** Teks pada navigasi bawah */
  navLabel: string;
  /** Tautan "Pelajari lebih lanjut" di bawah deskripsi (opsional) */
  href?: string;
  image: string;
  alt: string;
  /** object-position untuk layar lebar & layar kecil agar bagian penting tetap terlihat */
  position: string;
  positionMobile: string;
};

/**
 * Slide biasa memakai satu kalimat `description`. Slide utama memakai kalimat pembuka kecil (`lead`)
 * yang diikuti daftar `fields` berukuran besar dan berwarna berbeda-beda.
 */
export type HeroSlide = HeroSlideBase & ({ description: string } | { lead: string; fields: HeroField[] });

export const HERO_INTERVAL_MS = 4500;

export const heroSlides: HeroSlide[] = [
  {
    id: "main",
    label: "PT. METAFORMA CONSULTANS",
    navLabel: "PT. Metaforma Consultans",
    lead: "Menyediakan layanan konsultansi multidisiplin dalam bidang",
    fields: [
      { text: "Perencanaan", color: "text-brand-300" },
      { text: "Rekayasa Teknik", color: "text-accent-light" },
      { text: "Lingkungan", color: "text-brand-300" },
      { text: "Pengembangan Wilayah", color: "text-accent-light" },
    ],
    image: "/images/hero/main.webp",
    alt: "Jembatan dan gedung-gedung tinggi di tepi perairan",
    position: "65% 50%",
    positionMobile: "78% 50%",
  },
  {
    id: "planning",
    label: "PLANNING",
    navLabel: "Planning",
    description: "Perencanaan wilayah, tata ruang, dan pengembangan kawasan.",
    href: "/layanan/planning",
    image: "/images/hero/planning.webp",
    alt: "Pandangan udara kawasan perkotaan hijau yang terencana",
    position: "50% 50%",
    positionMobile: "55% 50%",
  },
  {
    id: "design",
    label: "DESIGN",
    navLabel: "Design",
    description: "Perancangan teknis dan desain infrastruktur serta bangunan.",
    href: "/layanan/design",
    image: "/images/hero/design.webp",
    alt: "Siluet profesional di ruang kaca dengan panorama kota",
    position: "60% 50%",
    positionMobile: "72% 50%",
  },
  {
    id: "engineering",
    label: "ENGINEERING",
    navLabel: "Engineering",
    description: "Rekayasa teknik untuk infrastruktur dan lingkungan.",
    href: "/layanan/engineering",
    image: "/images/hero/engineering.webp",
    alt: "Insinyur membaca gambar teknik di lokasi konstruksi",
    position: "58% 40%",
    positionMobile: "55% 40%",
  },
  {
    id: "management",
    label: "MANAGEMENT",
    navLabel: "Management",
    description: "Manajemen proyek dan kajian strategis.",
    href: "/layanan/management",
    image: "/images/hero/management.webp",
    alt: "Tim profesional berdiskusi di sekitar meja kerja",
    position: "60% 50%",
    positionMobile: "62% 50%",
  },
];
