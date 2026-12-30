export type EkskulCategory =
  | "Semua"
  | "Kepanduan & Karakter"
  | "Olahraga"
  | "Seni & Budaya";

export interface ExtracurricularItem {
  slug: string;
  name: string;
  category: Exclude<EkskulCategory, "Semua">;
  description: string;
  schedule: string;
  coach: string;
  imageSrc: string;
  secondaryImageSrc?: string;
  imageAlt: string;
  orientation: "landscape" | "portrait";
}

export interface GalleryPhoto {
  id: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  category: Exclude<EkskulCategory, "Semua">;
  orientation: "landscape" | "portrait";
}

export const extracurricularData = {
  header: {
    title: "Ekstrakurikuler SMAS Mamiyai",
    subtitle:
      "Ruang bagi siswa melatih keterampilan, kedisiplinan, dan kerja sama di luar jam pelajaran kelas.",
    breadcrumbLabel: "Ekstrakurikuler",
  },
  intro: {
    headline: "Belajar di Luar Kelas, Terpantau Pembina",
    body: "Pelajaran di kelas melatih cara berpikir, sementara kegiatan ekstrakurikuler melatih siswa menghadapi situasi nyata bersama teman-temannya. Di SMAS Mamiyai Al Ittihadiyah, kegiatan sepulang sekolah dibimbing langsung oleh pembina agar siswa punya aktivitas yang terarah, sehat, dan bermanfaat. Dari latihan baris-berbaris hingga pementasan seni, siswa belajar mengatur waktu antara tugas sekolah dan minat pribadinya.",
    imageSrc: "/images/ekskul-pramuka.jpeg",
    imageAlt: "Kegiatan latihan Pramuka siswa SMAS Mamiyai Al Ittihadiyah",
    benefits: [
      "Melatih disiplin, tanggung jawab, dan kerja sama tim sejak di bangku SMA.",
      "Menyalurkan minat kepanduan, olahraga, seni tari, dan teater di lingkungan yang terpantau pembina.",
      "Membangun kepercayaan diri siswa saat tampil, berdiskusi, atau mewakili sekolah dalam kegiatan antarsekolah.",
    ],
  },
  categories: [
    "Semua",
    "Kepanduan & Karakter",
    "Olahraga",
    "Seni & Budaya",
  ] as EkskulCategory[],
  items: [
    {
      slug: "pramuka",
      name: "Pramuka",
      category: "Kepanduan & Karakter",
      description:
        "Siswa berlatih tali-temali, baris-berbaris, manajemen regu, dan kegiatan lapangan untuk membangun kemandirian. Latihan rutin juga membiasakan siswa sigap bekerja sama dan peduli pada lingkungan sekitar.",
      schedule: "Kamis, 15.30 - 17.00 WIB", // Data sementara
      coach: "Madun", // Data sementara
      imageSrc: "/images/ekskul-pramuka.jpeg",
      imageAlt: "Anggota Pramuka SMAS Mamiyai berlatih keterampilan regu",
      orientation: "landscape",
    },
    {
      slug: "futsal",
      name: "Futsal",
      category: "Olahraga",
      description:
        "Latihan rutin mencakup pemanasan fisik, penguasaan bola, pola kerja sama tim, dan latih tanding persahabatan. Siswa dibiasakan menjaga kekompakan dan sportivitas di lapangan.",
      schedule: "Rabu, 15.00 - 16.30 WIB", // Data sementara
      coach: "Coach Juanda Sinambela", // Data sementara
      imageSrc: "/images/ekskul-futsal-1.jpeg",
      secondaryImageSrc: "/images/ekskul-futsal-2.jpeg",
      imageAlt: "Tim Futsal SMAS Mamiyai saat latihan rutin bersama",
      orientation: "portrait",
    },
    {
      slug: "seni-tari",
      name: "Seni & Tari",
      category: "Seni & Budaya",
      description:
        "Siswa mempelajari gerak tari tradisional maupun kreasi untuk mengisi acara resmi sekolah. Setiap latihan mengasah kekompakan gerak, ekspresi, dan kecintaan pada budaya daerah.",
      schedule: "Jumat, 13.00 - 15.00 WIB", // Data sementara
      coach: "virliza syahwa putri sofiandy, S.Pd", // Data sementara
      imageSrc: "/images/ekskul-tari-3.jpeg",
      secondaryImageSrc: "/images/ekskul-tari-1.jpeg",
      imageAlt: "Kelompok Seni & Tari SMAS Mamiyai tampil membawakan tari daerah",
      orientation: "landscape",
    },
    {
      slug: "drama",
      name: "Drama",
      category: "Seni & Budaya",
      description:
        "Siswa berlatih olah vokal, membaca naskah, penghayatan peran, hingga pementasan teater bersama tim. Kegiatan ini melatih keberanian berbicara di depan umum dan kekompakan saat menyiapkan pertunjukan.",
      schedule: "Selasa, 15.30 - 17.00 WIB", // Data sementara
      coach: "Mona Murnita Sari, S.Pd.", // Data sementara
      imageSrc: "/images/ekskul-drama.jpeg",
      imageAlt: "Anggota ekstrakurikuler Drama SMAS Mamiyai saat pementasan",
      orientation: "landscape",
    },
  ] as ExtracurricularItem[],
  gallery: {
    headline: "Keseruan Kegiatan di Lapangan",
    subheadline:
      "Dokumentasi latihan dan penampilan siswa dalam empat kegiatan ekstrakurikuler SMAS Mamiyai. Klik foto untuk memperbesar.",
    photos: [
      {
        id: "galeri-pramuka",
        imageSrc: "/images/ekskul-pramuka.jpeg",
        imageAlt: "Latihan sore anggota Pramuka SMAS Mamiyai",
        caption:
          "Anggota Pramuka merapikan barisan dan berlatih kerja sama regu saat latihan sore di halaman SMAS Mamiyai.",
        category: "Kepanduan & Karakter",
        orientation: "landscape",
      },
      {
        id: "galeri-futsal",
        imageSrc: "/images/ekskul-futsal-2.jpeg",
        imageAlt:
          "Tim Futsal SMAS Mamiyai melakukan pemanasan sebelum latih tanding",
        caption:
          "Tim Futsal SMAS Mamiyai juara turnamen futsal antar sekolah",
        category: "Olahraga",
        orientation: "portrait",
      },
      {
        id: "galeri-tari",
        imageSrc: "/images/ekskul-tari-2.jpeg",
        imageAlt: "Kelompok Seni & Tari SMAS Mamiyai mempersiapkan penampilan",
        caption:
          "Kelompok Seni & Tari mematangkan kekompakan gerak menjelang penampilan pada acara peringatan hari besar di sekolah.",
        category: "Seni & Budaya",
        orientation: "portrait",
      },
      {
        id: "galeri-drama",
        imageSrc: "/images/ekskul-drama.jpeg",
        imageAlt: "Anggota ekstrakurikuler Drama berlatih panggung bersama pembina",
        caption:
          "Anggota ekstrakurikuler Drama berlatih dialog dan ekspresi panggung bersama pembina sebelum pementasan sekolah.",
        category: "Seni & Budaya",
        orientation: "landscape",
      },
    ] as GalleryPhoto[],
  },
} as const;
