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
};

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
    summary: "Manajemen proyek dan kajian strategis.",
    heroImage: "/images/hero/management.webp",
    scope: ["Manajemen proyek", "Kajian strategis"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const serviceLabel: Record<ServiceId, string> = Object.fromEntries(
  services.map((s) => [s.id, s.name]),
) as Record<ServiceId, string>;
