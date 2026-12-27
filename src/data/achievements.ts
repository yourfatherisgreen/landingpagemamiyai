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
    note: "[ISI: Nama siswa peraih nilai TKA terbaik dan tahun ajaran setelah dikonfirmasi sekolah]",
    imageSrc: "/images/kegiatan-bersama-2.jpeg",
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
    items: [
      {
        id: "tka-sekolah",
        category: "Akademik",
        title: "Peraih Nilai TKA Terbaik Tingkat Sekolah",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun Ajaran]",
        description:
          "[ISI: Nama Siswa] meraih nilai tertinggi pada evaluasi TKA setelah mengikuti program pendampingan belajar rutin bersama guru mata pelajaran.",
        imageSrc: "/images/kegiatan-bersama-2.jpeg",
        imageAlt: "Capaian akademik nilai TKA terbaik SMAS Mamiyai",
      },
      {
        id: "akademik-lanjutan",
        category: "Akademik",
        title: "[ISI: Nama Capaian Akademik / Olimpiade / Kelulusan PTN]",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun]",
        description:
          "[ISI: 1 kalimat deskripsi capaian akademik nyata yang diraih siswa SMAS Mamiyai.]",
        imageSrc: "/images/kegiatan-bersama-1.jpeg",
        imageAlt: "Kegiatan belajar siswa SMAS Mamiyai Al Ittihadiyah",
      },
      {
        id: "keagamaan-tahfidz",
        category: "Keagamaan & Karakter",
        title: "[ISI: Nama Kegiatan/Capaian Keagamaan, misal Tahfidz / MTQ]",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun]",
        description:
          "[ISI: 1 kalimat deskripsi capaian siswa dalam kegiatan pembinaan keagamaan atau tahfidz.]",
        imageSrc: "/images/kegiatan-bersama-3.jpeg",
        imageAlt: "Pembinaan keagamaan dan karakter siswa SMAS Mamiyai",
      },
      {
        id: "keagamaan-osis",
        category: "Keagamaan & Karakter",
        title: "[ISI: Nama Kegiatan Karakter / OSIS Sekolah]",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun]",
        description:
          "[ISI: 1 kalimat deskripsi peran aktif siswa dalam kegiatan keagamaan atau sosial sekolah.]",
        imageSrc: "/images/hero-sekolah.jpeg",
        imageAlt: "Kegiatan pembinaan karakter siswa di lingkungan sekolah",
      },
      {
        id: "minat-futsal",
        category: "Minat & Bakat",
        title: "[ISI: Nama Capaian Ekskul Olahraga / Futsal]",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun]",
        description:
          "[ISI: 1 kalimat deskripsi capaian tim atau siswa dalam lomba maupun kegiatan antarsekolah.]",
        imageSrc: "/images/ekskul-futsal-1.jpeg",
        imageAlt: "Tim Futsal SMAS Mamiyai Al Ittihadiyah",
      },
      {
        id: "minat-seni-pramuka",
        category: "Minat & Bakat",
        title: "[ISI: Nama Capaian Seni, Tari, Drama, atau Pramuka]",
        level: "[ISI: Tingkat]",
        year: "[ISI: Tahun]",
        description:
          "[ISI: 1 kalimat deskripsi penampilan atau capaian siswa di bidang seni, budaya, atau kepanduan.]",
        imageSrc: "/images/ekskul-tari-3.jpeg",
        imageAlt: "Penampilan seni dan budaya siswa SMAS Mamiyai",
      },
    ] as AchievementItem[],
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
