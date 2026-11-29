import type { ServiceId } from "./services";

/**
 * =====================================================================
 *  DATA PORTOFOLIO — SUMBER TUNGGAL
 * =====================================================================
 *  Seluruh entri di bawah ini adalah DATA CONTOH (placeholder).
 *  Bukan proyek nyata PT. Metaforma Consultans.
 *
 *  Cara mengganti dengan proyek asli:
 *   1. Letakkan foto proyek di /public/images/portfolio/
 *   2. Ganti/tambahkan objek di array `projects` (struktur sama)
 *   3. Hapus properti `isDummy` (atau set ke false) pada proyek asli
 *  Komponen tidak perlu diubah. Label "Data Contoh" otomatis hilang
 *  untuk proyek yang `isDummy`-nya tidak true.
 * =====================================================================
 */

export type Project = {
  slug: string;
  title: string;
  category: ServiceId;
  location: string;
  year: string;
  /** Deskripsi singkat untuk card */
  summary: string;
  /** Deskripsi lengkap untuk detail proyek */
  description: string;
  client?: string;
  scope?: string[];
  image: string;
  imageAlt: string;
  /** true = data contoh/placeholder */
  isDummy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "contoh-rencana-tata-ruang-kawasan",
    title: "Contoh: Rencana Tata Ruang Kawasan",
    category: "planning",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek perencanaan tata ruang dan pengembangan kawasan.",
    description:
      "Ini adalah data contoh yang menunjukkan bagaimana proyek perencanaan wilayah dan tata ruang akan ditampilkan. Ganti dengan deskripsi proyek asli pada data/portfolio.ts.",
    client: "Klien contoh",
    scope: ["Analisis kawasan", "Perencanaan tata ruang", "Rekomendasi pengembangan"],
    image: "/images/portfolio/contoh-planning-1.webp",
    imageAlt: "Gambar placeholder: pandangan udara kawasan perkotaan",
    isDummy: true,
  },
  {
    slug: "contoh-pengembangan-wilayah-sungai",
    title: "Contoh: Pengembangan Wilayah Tepi Sungai",
    category: "planning",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek pengembangan wilayah dengan pendekatan berkelanjutan.",
    description:
      "Data contoh untuk proyek pengembangan wilayah. Struktur ini mendukung deskripsi panjang, klien, dan ruang lingkup pekerjaan.",
    client: "Klien contoh",
    scope: ["Kajian wilayah", "Konsep pengembangan"],
    image: "/images/portfolio/contoh-planning-2.webp",
    imageAlt: "Gambar placeholder: kawasan hijau dengan sungai",
    isDummy: true,
  },
  {
    slug: "contoh-desain-infrastruktur-jembatan",
    title: "Contoh: Desain Infrastruktur Jembatan",
    category: "design",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek perancangan teknis dan desain infrastruktur.",
    description:
      "Data contoh untuk proyek desain infrastruktur. Gunakan bagian ini untuk menjelaskan lingkup perancangan teknis pada proyek asli.",
    client: "Klien contoh",
    scope: ["Perancangan teknis", "Gambar desain"],
    image: "/images/portfolio/contoh-design-1.webp",
    imageAlt: "Gambar placeholder: jembatan di tepi kota",
    isDummy: true,
  },
  {
    slug: "contoh-desain-bangunan-kawasan",
    title: "Contoh: Desain Bangunan Kawasan Perkotaan",
    category: "design",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek desain bangunan dan kawasan.",
    description:
      "Data contoh untuk proyek desain bangunan. Ganti judul, lokasi, tahun, dan deskripsi dengan informasi proyek yang sebenarnya.",
    client: "Klien contoh",
    scope: ["Desain bangunan", "Koordinasi desain"],
    image: "/images/portfolio/contoh-design-2.webp",
    imageAlt: "Gambar placeholder: gedung tinggi di tepi perairan",
    isDummy: true,
  },
  {
    slug: "contoh-rekayasa-teknik-infrastruktur",
    title: "Contoh: Rekayasa Teknik Infrastruktur",
    category: "engineering",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek rekayasa teknik infrastruktur.",
    description:
      "Data contoh untuk proyek rekayasa teknik. Gunakan untuk menggambarkan lingkup dan keluaran pekerjaan pada proyek asli.",
    client: "Klien contoh",
    scope: ["Rekayasa teknik", "Pengawasan teknis"],
    image: "/images/portfolio/contoh-engineering-1.webp",
    imageAlt: "Gambar placeholder: lokasi konstruksi dengan crane",
    isDummy: true,
  },
  {
    slug: "contoh-rekayasa-teknik-lingkungan",
    title: "Contoh: Rekayasa Teknik Lingkungan",
    category: "engineering",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek rekayasa teknik untuk lingkungan.",
    description:
      "Data contoh untuk proyek rekayasa teknik lingkungan. Ganti dengan informasi proyek yang sebenarnya.",
    client: "Klien contoh",
    scope: ["Kajian teknis", "Rekayasa lingkungan"],
    image: "/images/portfolio/contoh-engineering-2.webp",
    imageAlt: "Gambar placeholder: struktur konstruksi baja",
    isDummy: true,
  },
  {
    slug: "contoh-manajemen-proyek",
    title: "Contoh: Manajemen Proyek",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek manajemen proyek.",
    description:
      "Data contoh untuk proyek manajemen proyek. Deskripsikan peran, tanggung jawab, dan hasil pada proyek asli.",
    client: "Klien contoh",
    scope: ["Manajemen proyek", "Koordinasi tim"],
    image: "/images/portfolio/contoh-management-1.webp",
    imageAlt: "Gambar placeholder: diskusi tim di meja kerja",
    isDummy: true,
  },
  {
    slug: "contoh-kajian-strategis",
    title: "Contoh: Kajian Strategis",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek kajian strategis.",
    description:
      "Data contoh untuk proyek kajian strategis. Ganti dengan ringkasan kajian pada proyek asli.",
    client: "Klien contoh",
    scope: ["Kajian strategis", "Rekomendasi"],
    image: "/images/portfolio/contoh-management-2.webp",
    imageAlt: "Gambar placeholder: siluet profesional dengan panorama kota",
    isDummy: true,
  },
  {
    slug: "contoh-survei-pasar",
    title: "Contoh: Survei Pasar",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek survei pasar: permintaan, pesaing, dan perilaku konsumen.",
    description:
      "Data contoh untuk proyek survei pasar. Survei pasar mengumpulkan dan menganalisis data tentang permintaan, pesaing, dan perilaku konsumen sebagai dasar keputusan usaha atau pengembangan kawasan. Ganti dengan deskripsi proyek asli.",
    client: "Klien contoh",
    scope: ["Perancangan survei", "Pengumpulan data lapangan", "Analisis dan rekomendasi"],
    image: "/images/portfolio/contoh-management-3.webp",
    imageAlt: "Gambar placeholder: diskusi analisis data pasar",
    isDummy: true,
  },
  {
    slug: "contoh-survei-pariwisata",
    title: "Contoh: Survei Pariwisata",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek survei pariwisata: potensi destinasi dan preferensi wisatawan.",
    description:
      "Data contoh untuk proyek survei pariwisata. Survei ini mengkaji potensi daya tarik wisata, profil dan preferensi wisatawan, serta kondisi fasilitas untuk mendukung pengembangan destinasi. Ganti dengan deskripsi proyek asli.",
    client: "Klien contoh",
    scope: ["Survei potensi destinasi", "Survei wisatawan", "Rekomendasi pengembangan"],
    image: "/images/portfolio/contoh-management-4.webp",
    imageAlt: "Gambar placeholder: tim berdiskusi untuk kajian destinasi wisata",
    isDummy: true,
  },
  {
    slug: "contoh-asesmen",
    title: "Contoh: Asesmen",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek asesmen kondisi, kapasitas, atau kinerja.",
    description:
      "Data contoh untuk proyek asesmen. Asesmen menilai secara sistematis kondisi, kapasitas, atau kinerja suatu program, organisasi, maupun kawasan, disertai rekomendasi perbaikan. Ganti dengan deskripsi proyek asli.",
    client: "Klien contoh",
    scope: ["Penilaian kondisi", "Analisis temuan", "Rekomendasi perbaikan"],
    image: "/images/portfolio/contoh-management-5.webp",
    imageAlt: "Gambar placeholder: profesional meninjau dokumen penilaian",
    isDummy: true,
  },
  {
    slug: "contoh-pendampingan-umkm",
    title: "Contoh: Pendampingan UMKM",
    category: "management",
    location: "Lokasi contoh",
    year: "20XX",
    summary: "Placeholder untuk proyek pendampingan pelaku usaha mikro, kecil, dan menengah.",
    description:
      "Data contoh untuk proyek pendampingan UMKM. Pendampingan membantu pelaku usaha memperkuat pengelolaan, pemasaran, dan pengembangan usahanya. Ganti dengan deskripsi proyek asli.",
    client: "Klien contoh",
    scope: ["Pemetaan kebutuhan pelaku usaha", "Pendampingan dan pelatihan", "Evaluasi hasil"],
    image: "/images/portfolio/contoh-management-6.webp",
    imageAlt: "Gambar placeholder: sesi pendampingan di sekitar meja kerja",
    isDummy: true,
  },
];

export const portfolioCategories: { id: "all" | ServiceId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "planning", label: "Planning" },
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
  { id: "management", label: "Management" },
];

export const hasDummyProjects = projects.some((p) => p.isDummy);
