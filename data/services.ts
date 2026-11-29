export type ServiceId = "planning" | "design" | "engineering" | "management";

export type Service = {
  id: ServiceId;
  slug: ServiceId;
  name: string;
  /** Deskripsi singkat (dipakai pada card, hero, dan metadata) */
  summary: string;
  /** Ikon ditentukan di components/ui/service-icon.tsx berdasarkan id */
  heroImage: string;
  /** Ruang lingkup umum, diturunkan dari deskripsi layanan pada brief */
  scope: string[];
  /** Rincian layanan (opsional) — ditampilkan sebagai kartu pada halaman detail layanan */
  details?: ServiceDetail[];
};

export type ServiceDetail = {
  title: string;
  description: string;
};

/**
 * Layanan survei & pendampingan di bawah Management.
 * Dipakai bersama oleh halaman layanan, slide hero, dan portofolio.
 * Deskripsi bersifat umum (penjelasan jenis layanan) — sesuaikan dengan
 * redaksi resmi perusahaan bila diperlukan.
 */
export const managementDetails: ServiceDetail[] = [
  {
    title: "Survei Pasar",
    description:
      "Pengumpulan dan analisis data tentang permintaan, pesaing, dan perilaku konsumen sebagai dasar pengambilan keputusan usaha maupun pengembangan kawasan.",
  },
  {
    title: "Survei Pariwisata",
    description:
      "Kajian potensi daya tarik wisata, profil dan preferensi wisatawan, serta kondisi fasilitas untuk mendukung perencanaan dan pengembangan destinasi.",
  },
  {
    title: "Asesmen",
    description:
      "Penilaian sistematis terhadap kondisi, kapasitas, atau kinerja suatu program, organisasi, maupun kawasan, disertai rekomendasi perbaikan.",
  },
  {
    title: "Pendampingan UMKM",
    description:
      "Pendampingan bagi pelaku usaha mikro, kecil, dan menengah untuk memperkuat pengelolaan usaha, pemasaran, dan pengembangan usahanya.",
  },
];

export const services: Service[] = [
  {
    id: "planning",
    slug: "planning",
    name: "Planning",
    summary: "Perencanaan wilayah, tata ruang, dan pengembangan kawasan.",
    heroImage: "/images/hero/planning.webp",
    scope: [
      "Perencanaan wilayah",
      "Perencanaan tata ruang",
      "Pengembangan kawasan",
    ],
  },
  {
    id: "design",
    slug: "design",
    name: "Design",
    summary: "Perancangan teknis dan desain infrastruktur serta bangunan.",
    heroImage: "/images/hero/main.webp",
    scope: [
      "Perancangan teknis",
      "Desain infrastruktur",
      "Desain bangunan",
    ],
  },
  {
    id: "engineering",
    slug: "engineering",
    name: "Engineering",
    summary: "Rekayasa teknik untuk infrastruktur dan lingkungan.",
    heroImage: "/images/hero/engineering.webp",
    scope: [
      "Rekayasa teknik infrastruktur",
      "Rekayasa teknik lingkungan",
    ],
  },
  {
    id: "management",
    slug: "management",
    name: "Management",
    summary: "Manajemen proyek, kajian strategis, survei, asesmen, dan pendampingan UMKM.",
    heroImage: "/images/hero/management.webp",
    scope: [
      "Manajemen proyek",
      "Kajian strategis",
      "Survei pasar",
      "Survei pariwisata",
      "Asesmen",
      "Pendampingan UMKM",
      "Layanan manajemen lainnya sesuai kebutuhan",
    ],
    details: managementDetails,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const serviceLabel: Record<ServiceId, string> = Object.fromEntries(
  services.map((s) => [s.id, s.name]),
) as Record<ServiceId, string>;
