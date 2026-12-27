export interface PillarItem {
  id: string;
  title: string;
  description: string;
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  linkLabel: string;
}

export interface RegistrationStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const homeData = {
  hero: {
    badge: "SPMB T.A. 2027/2028 Dibuka (Gelombang 1: 1 Januari - 1 April 2027)",
    motto: "Beriman, Berakhlak, Berprestasi",
    headline: "Sekolah Menengah Atas Islami yang Membimbing Siswa Lebih Dekat",
    subheadline:
      "Di SMAS Mamiyai Al Ittihadiyah Medan, siswa belajar mata pelajaran akademik secara terarah sambil membiasakan adab dan ibadah harian. Guru mengenal siswa satu per satu sehingga perkembangan belajar dan sikap mereka terpantau langsung.",
    primaryCta: {
      label: "Daftar SPMB 2027/2028",
      href: "/#spmb",
    },
    secondaryCta: {
      label: "Lihat Alur Pendaftaran",
      href: "/#spmb",
    },
    imageSrc: "/images/hero-banner.png",
    imageAlt:
      "Banner resmi SPMB SMAS Mamiyai Al Ittihadiyah Medan Tahun Ajaran 2027-2028",
  },
  pillars: [
    {
      id: "akhlak",
      title: "Pembinaan Akhlak Islami",
      description:
        "Pembiasaan ibadah, adab, dan nilai Al Ittihadiyah dijalani siswa setiap hari di lingkungan sekolah.",
    },
    {
      id: "akademik",
      title: "Bimbingan Akademik Terarah",
      description:
        "Guru mendampingi persiapan ujian dan evaluasi belajar siswa, termasuk pembinaan untuk meraih hasil TKA terbaik.",
    },
    {
      id: "kedekatan",
      title: "Guru Dekat dengan Siswa",
      description:
        "Suasana kelas yang tertib memudahkan guru memantau pemahaman, kehadiran, dan kebutuhan belajar tiap siswa.",
    },
    {
      id: "lokasi",
      title: "Lokasi Strategis di Medan",
      description:
        "Berada di Jl. Bromo No. 25, Kec. Medan Area, yang mudah dijangkau orang tua dan siswa setiap hari.",
    },
  ] as PillarItem[],
  about: {
    eyebrow: "Sambutan & Profil Singkat",
    headline: "Mengapa Orang Tua Memilih SMAS Mamiyai?",
    body: "Memilih SMA berarti memilih lingkungan tempat anak menghabiskan sebagian besar harinya selama tiga tahun ke depan. Di Jl. Bromo No. 25, kegiatan belajar SMAS Mamiyai Al Ittihadiyah berjalan dari pukul 07.15 hingga 15.00 WIB dengan suasana yang tertib dan kekeluargaan. Guru mengenal karakter siswanya secara langsung, berkomunikasi terbuka dengan orang tua, dan membiasakan siswa disiplin dalam ibadah maupun pelajaran.",
    quote:
      "Kami ingin orang tua merasa tenang saat melepas anaknya berangkat ke sekolah setiap pagi. Tugas kami di Mamiyai adalah mendampingi mereka belajar dengan sungguh-sungguh, menjaga adabnya, dan memastikan mereka siap melangkah ke jenjang berikutnya.",
    principalName: "[ISI: Nama Kepala Sekolah]",
    principalTitle: "Kepala SMAS Mamiyai Al Ittihadiyah Medan",
    imageSrc: "/images/kegiatan-bersama-1.jpeg",
    imageAlt:
      "Suasana kebersamaan siswa dan pendidik SMAS Mamiyai Al Ittihadiyah Medan",
    staffLinkLabel: "Kenali Pimpinan & Dewan Guru",
    staffLinkHref: "/struktur-organisasi",
    coreValues: [
      {
        title: "Adab Sebelum Ilmu",
        description:
          "Siswa dibiasakan menghormati guru, orang tua, dan sesama teman dalam percakapan maupun sikap sehari-hari.",
      },
      {
        title: "Disiplin dan Tanggung Jawab",
        description:
          "Ketepatan waktu hadir, kerapian berpakaian, dan penyelesaian tugas menjadi bagian dari latihan kemandirian siswa.",
      },
      {
        title: "Kebersamaan di Sekolah",
        description:
          "Hubungan hangat antara guru, siswa, dan orang tua membuat persoalan belajar bisa dibahas dan diselesaikan lebih cepat.",
      },
      {
        title: "Belajar dengan Target Jelas",
        description:
          "Setiap siswa didorong memahami materi pelajaran secara bertahap sesuai kemampuan dan tujuan lanjutannya setelah lulus.",
      },
    ] as CoreValueItem[],
    vision:
      "Terwujudnya Siswa SMA Mamiyai Al Ittihadiyah yang Beriman, Berakhlak Mulia, Berprestasi dan Berwawasan Global.",
    missions: [
      "Meningkatkan keimanan dan ketakwaan melalui pembinaan agama Islam.",
      "Meningkatkan prestasi akademik dan non-akademik siswa.",
      "Mewujudkan lingkungan sekolah yang disiplin, bersih, dan nyaman.",
      "Meningkatkan profesionalisme guru dan tenaga kependidikan.",
    ],
  },
  showcase: {
    eyebrow: "Kehidupan Siswa",
    headline: "Pembinaan & Kegiatan Siswa",
    body: "Di luar jam pelajaran kelas, siswa SMAS Mamiyai menyalurkan bakat dan melatih kedisiplinan melalui empat ekstrakurikuler inti yang dibimbing langsung oleh pembina.",
    ctaLabel: "Lihat Semua Ekstrakurikuler",
    ctaHref: "/ekstrakurikuler",
  },
  news: {
    headline: "Kabar & Kegiatan Terbaru",
    subheadline:
      "Catatan aktivitas harian, pembinaan akademik, dan agenda siswa di lingkungan SMAS Mamiyai Al Ittihadiyah.",
    instagramCtaLabel: "Lihat kegiatan harian di @osissmas_mamiyai",
    items: [
      {
        id: "tka-terbaik",
        category: "Akademik",
        date: "[ISI: Tanggal Publikasi]",
        title: "Apresiasi Peraih Nilai TKA Terbaik SMAS Mamiyai Al Ittihadiyah",
        summary:
          "Sekolah memberikan apresiasi kepada siswa yang meraih nilai Tes Kemampuan Akademik (TKA) terbaik pada tahun ajaran berjalan. Capaian ini lahir dari latihan rutin di kelas serta pendampingan langsung dari guru mata pelajaran.",
        imageSrc: "/images/kegiatan-bersama-2.jpeg",
        imageAlt: "Kegiatan apresiasi akademik siswa SMAS Mamiyai Al Ittihadiyah",
        href: "/prestasi#highlight-tka",
        linkLabel: "Lihat catatan prestasi",
      },
      {
        id: "mpls-ibadah",
        category: "Kegiatan Sekolah",
        date: "[ISI: Tanggal Publikasi]",
        title:
          "Pengenalan Lingkungan Sekolah (MPLS) dan Pembiasaan Ibadah Siswa Baru",
        summary:
          "Siswa baru mengikuti rangkaian MPLS untuk mengenal guru, tata tertib sekolah, serta pilihan ekstrakurikuler yang tersedia. Kegiatan diisi dengan pembinaan karakter Islami dan pengenalan budaya belajar di SMAS Mamiyai.",
        imageSrc: "/images/kegiatan-bersama-3.jpeg",
        imageAlt:
          "Kegiatan pengenalan lingkungan sekolah dan kebersamaan siswa SMAS Mamiyai",
        href: "/ekstrakurikuler",
        linkLabel: "Lihat kegiatan siswa",
      },
      {
        id: "spmb-gelombang-1",
        category: "SPMB 2027/2028",
        date: "[ISI: Tanggal Publikasi]",
        title:
          "Pendaftaran Siswa Baru Gelombang 1 T.A. 2027/2028 Resmi Dibuka",
        summary:
          "Orang tua dan calon siswa kelas X kini sudah dapat mendaftar melalui formulir online maupun langsung di sekolah. Sepuluh pendaftar pertama pada Gelombang 1 berhak mendapatkan promo bebas SPP selama 1 bulan.",
        imageSrc: "/images/hero-sekolah.jpeg",
        imageAlt: "Halaman depan SMAS Mamiyai Al Ittihadiyah Medan",
        href: "/#spmb",
        linkLabel: "Lihat alur pendaftaran",
      },
    ] as NewsItem[],
  },
  spmbSection: {
    headline: "Alur Pendaftaran SPMB T.A. 2027/2028",
    subheadline:
      "Proses pendaftaran dibuat ringkas agar orang tua dan calon siswa mudah melengkapinya.",
    steps: [
      {
        stepNumber: "Langkah 1",
        title: "Siapkan & Serahkan Berkas Persyaratan",
        description:
          "Siapkan dan bawa dokumen persyaratan pendaftaran saat berkunjung ke ruang panitia SPMB di Jl. Bromo No. 25.",
      },
      {
        stepNumber: "Langkah 2",
        title: "Isi Formulir Pendaftaran di Sekolah",
        description:
          "Lengkapi formulir pendaftaran secara offline bersama panitia SPMB agar data calon siswa dapat langsung diverifikasi.",
      },
      {
        stepNumber: "Langkah 3",
        title: "Konfirmasi & Daftar Ulang",
        description:
          "Setelah verifikasi selesai, panitia menghubungi orang tua melalui WhatsApp untuk jadwal daftar ulang dan pengambilan seragam.",
      },
    ] as RegistrationStep[],
    requirements: [
      "Fotokopi Ijazah / Surat Keterangan Lulus (SKL) SMP/MTs sederajat: [ISI: Jumlah lembar]",
      "Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran: [ISI: Jumlah lembar]",
      "Pas foto terbaru calon siswa: [ISI: Ukuran dan jumlah lembar]",
      "[ISI: Berkas tambahan jika ada, misal fotokopi KIP/rapor]",
    ],
    qrCaption:
      "Pindai QR Code di samping untuk langsung membuka formulir pendaftaran online SPMB 2027/2028 dari ponsel Anda.",
    onlineCtaLabel: "Daftar Online",
    whatsappCtaLabel: "Tanya Panitia via WhatsApp",
    brochureCtaLabel: "Unduh Brosur SPMB (PDF)",
  },
} as const;
