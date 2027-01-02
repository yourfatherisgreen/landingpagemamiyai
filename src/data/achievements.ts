import prestasiItems from "./prestasi.json";

export type AchievementCategory =
  | "Semua"
  | "Akademik"
  | "Keagamaan & Karakter"
  | "Minat & Bakat";

export interface AchievementItem {
  id: string;
  category: Exclude<AchievementCategory, "Semua">;
  title: string;
  level: string;
  year: string;
  description: string;
  imageSrc: string;
  images?: string[];
  videoSrc?: string;
  videos?: string[];
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  verified: boolean;
}

export const achievementsData = {
  header: {
    title: "Prestasi & Jejak Siswa",
    subtitle:
      "Catatan capaian akademik, pembinaan karakter, dan kegiatan yang diraih siswa SMAS Mamiyai Al Ittihadiyah.",
    breadcrumbLabel: "Prestasi & Jejak Siswa",
  },
  highlight: {
    id: "highlight-tka",
    badge: "Capaian Akademik",
    title: "Peraih Nilai TKA Terbaik SMAS Mamiyai Al Ittihadiyah",
    body: "Siswa SMAS Mamiyai Al Ittihadiyah mencatatkan hasil terbaik dalam Tes Kemampuan Akademik (TKA) melalui belajar rutin dan bimbingan guru mata pelajaran. Capaian ini menjadi bukti bahwa pendampingan kelas yang konsisten membantu siswa siap menghadapi evaluasi akademik.",
    note: "Daftar 10 nama siswa/i peraih nilai rata rata TKA tertinggi di SMAS Mamiyai Al Itthihadiyah",
    imageSrc: "/images/tka.jpeg",
    imageAlt: "Siswa SMAS Mamiyai Al Ittihadiyah dalam pembinaan akademik",
  },
  categories: [
    "Semua",
    "Akademik",
    "Keagamaan & Karakter",
    "Minat & Bakat",
  ] as AchievementCategory[],
  directory: {
    headline: "Daftar Prestasi & Jejak Siswa",
    subheadline:
      "Rekam jejak pembinaan akademik, keagamaan, serta pengembangan minat dan bakat siswa di dalam maupun luar sekolah.",
    items: prestasiItems as AchievementItem[],
  },
  // Antislop R-18: kosongkan array sampai kutipan asli dari siswa/alumni dikonfirmasi.
  // Section Kata Siswa & Alumni otomatis tidak ditampilkan selama array ini kosong.
  testimonialsSection: {
    headline: "Kata Siswa & Alumni",
    subheadline:
      "Pengalaman belajar sehari-hari langsung dari mereka yang pernah dan sedang bersekolah di SMAS Mamiyai.",
    items: [] as TestimonialItem[],
  },
} as const;
