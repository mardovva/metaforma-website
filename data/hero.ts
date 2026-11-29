export type HeroSlide = {
  id: string;
  /** Label kecil di atas deskripsi */
  label: string;
  /** Teks pada navigasi bawah */
  navLabel: string;
  description: string;
  image: string;
  alt: string;
  /** object-position untuk layar lebar & layar kecil agar bagian penting tetap terlihat */
  position: string;
  positionMobile: string;
};

export const HERO_INTERVAL_MS = 6500;

export const heroSlides: HeroSlide[] = [
  {
    id: "main",
    label: "PT. METAFORMA CONSULTANTS",
    navLabel: "PT. Metaforma Consultants",
    description:
      "Menyediakan layanan konsultansi multidisiplin yang berkomitmen menghadirkan solusi profesional dalam bidang perencanaan, rekayasa teknik, lingkungan, dan pengembangan wilayah.",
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
    image: "/images/hero/management.webp",
    alt: "Tim profesional berdiskusi di sekitar meja kerja",
    position: "60% 50%",
    positionMobile: "62% 50%",
  },
];
