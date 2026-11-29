export type ServiceId = "planning" | "design" | "engineering" | "management";

export type Service = {
  id: ServiceId;
  slug: ServiceId;
  name: string;
  /** Deskripsi singkat (dipakai pada card, hero, dan metadata) */
  summary: string;
  /** Ikon ditentukan di components/ui/service-icon.tsx berdasarkan id */
  heroImage: string;
  /**
   * Ruang lingkup layanan. Diturunkan dari jenis pekerjaan yang tercatat pada dokumen
   * pengalaman perusahaan (2016–2025) dan tambahan dari klien (survei, asesmen, pendampingan UMKM).
   */
  scope: string[];
};

export const services: Service[] = [
  {
    id: "planning",
    slug: "planning",
    name: "Planning",
    summary: "Perencanaan wilayah, tata ruang, dan pengembangan kawasan.",
    heroImage: "/images/hero/planning.webp",
    scope: [
      "Rencana Tata Ruang Wilayah (RTRW) dan peninjauan kembalinya",
      "Rencana Detail Tata Ruang (RDTR) dan peraturan zonasi",
      "Kajian Lingkungan Hidup Strategis (KLHS)",
      "Masterplan dan rencana induk kawasan",
      "Rencana tata ruang kawasan strategis",
      "Perencanaan kawasan permukiman (RP3KP dan Community Action Plan)",
      "Penetapan dan penegasan batas wilayah",
      "Pengendalian pemanfaatan ruang",
      "Rencana zonasi wilayah pesisir dan pulau-pulau kecil",
    ],
  },
  {
    id: "design",
    slug: "design",
    name: "Design",
    summary: "Perancangan teknis dan desain infrastruktur serta bangunan.",
    heroImage: "/images/hero/design.webp",
    scope: [
      "Perencanaan teknis detail (Detail Engineering Design / DED)",
      "Rencana Tata Bangunan dan Lingkungan (RTBL)",
      "Perencanaan gedung dan bangunan, termasuk rehabilitasi",
      "Perencanaan landscape dan ruang terbuka publik",
      "Perancangan koridor jalan dan penataan kawasan",
      "DED sarana air minum, air limbah, dan permukiman",
    ],
  },
  {
    id: "engineering",
    slug: "engineering",
    name: "Engineering",
    summary: "Rekayasa teknik untuk infrastruktur dan lingkungan.",
    heroImage: "/images/hero/engineering.webp",
    scope: [
      "Studi kelayakan (feasibility study)",
      "Sistem penyediaan air minum (SPAM)",
      "Air limbah domestik, sanitasi, dan persampahan",
      "Drainase dan penanganan banjir",
      "Sumber daya air: irigasi, embung, sungai, dan pantai",
      "Jalan, jembatan, dan transportasi",
      "Survei pengukuran topografi, batimetri, dan pemetaan",
      "Inventarisasi dan mitigasi risiko bencana",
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
      "Perencanaan pengadaan tanah dan survei sosial ekonomi",
      "Survei indeks dan persepsi masyarakat",
      "Kajian daya saing daerah dan pengembangan ekonomi",
      "Evaluasi dan penilaian lingkungan hidup",
      "Naskah akademik dan kajian regulasi",
      "Bimbingan teknis dan pelatihan",
      "Kajian risiko bencana dan rencana kontinjensi",
      "Layanan manajemen lainnya sesuai kebutuhan",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
