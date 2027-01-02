export interface NavItem {
  label: string;
  href: string;
}

export interface SpmbWave {
  id: string;
  label: string;
  period: string;
  promo: string;
}

export const siteConfig = {
  name: "SMAS Mamiyai Al Ittihadiyah Medan",
  shortName: "SMAS Mamiyai",
  subName: "Al Ittihadiyah Medan",
  accreditation: "Terakreditasi B",
  address: "Jl. Bromo No. 25, Kec. Medan Area, Kota Medan, Sumatera Utara",
  shortAddress: "Jl. Bromo No. 25, Medan Area",
  logoSrc: "/images/logo.png",
  brochurePdfHref: "/downloads/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf",
  contact: {
    whatsappDisplay: "0882-0153-87274 (Ibu Julistati)",
    whatsappNumber: "62882015387274",
    whatsappHref:
      "https://wa.me/62882015387274?text=Assalamu'alaikum%2C%20saya%20ingin%20bertanya%20mengenai%20SPMB%20SMAS%20Mamiyai%20Al%20Ittihadiyah%20Medan%20T.A.%202027%2F2028.",
    instagramHandle: "@osissmas_mamiyai",
    instagramHref: "https://www.instagram.com/osissmas_mamiyai/",
    tiktokHandle: "@smasmamiyaialittihadiyah",
    tiktokHref: "https://www.tiktok.com/@smasmamiyaialittihadiyah",
  },
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=SMAS+Mamiyai+Al+Ittihadiyah+Jl.+Bromo+No.+25+Medan+Area+Medan&t=&z=16&ie=UTF8&iwloc=&output=embed",
    externalUrl:
      "https://www.google.com/maps/search/?api=1&query=SMAS+Mamiyai+Al+Ittihadiyah+Jl.+Bromo+No.+25+Medan+Area+Medan",
    iframeTitle:
      "Peta Lokasi SMAS Mamiyai Al Ittihadiyah Medan, Jl. Bromo No. 25, Medan Area",
  },
  spmb: {
    academicYear: "2027/2028",
    topBarNotice:
      "SPMB T.A. 2027/2028 Dibuka | Jl. Bromo No. 25, Medan | Senin-Sabtu, 07.15-15.00 WIB",
    navbarCtaLabel: "Daftar SPMB",
    navbarCtaHref: "/#spmb",
    onlineFormUrl: "", // [ISI: URL resmi formulir pendaftaran online SPMB 2027/2028]
    waves: [
      {
        id: "gelombang-1",
        label: "Gelombang 1",
        period: "1 Januari - 1 April 2027",
        promo: "Bebas SPP 1 bulan untuk 10 pendaftar pertama.",
      },
      {
        id: "gelombang-2",
        label: "Gelombang 2",
        period: "2 April - 1 Juli 2027",
        promo: "Gratis baju olahraga untuk 15 pendaftar pertama.",
      },
    ] as SpmbWave[],
    reusableBanner: {
      headline: "Pendaftaran Siswa Baru T.A. 2027/2028 Sudah Dibuka",
      body: "Orang tua dan calon siswa dapat mendaftar secara online atau datang langsung ke sekolah untuk berkonsultasi dengan panitia SPMB.",
      ctaLabel: "Daftar SPMB 2027/2028",
      ctaHref: "/#spmb",
    },
  },
  navLinks: [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/#tentang" },
    { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
    { label: "Pendidik", href: "/struktur-organisasi" },
    { label: "Prestasi", href: "/prestasi" },
    { label: "Kegiatan", href: "/kegiatan" },
  ] as NavItem[],
  footer: {
    description:
      "SMAS Mamiyai Al Ittihadiyah Medan adalah sekolah menengah atas swasta di bawah naungan Al Ittihadiyah yang memadukan pembelajaran akademik dengan pembinaan akhlak Islami. Kami mendampingi siswa belajar dengan tertib, dekat dengan guru, dan aktif dalam kegiatan sekolah sehari-hari.",
    quickLinks: [
      { label: "Beranda", href: "/" },
      { label: "Kabar & Kegiatan", href: "/kegiatan" },
      { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
      { label: "Pimpinan & Tenaga Pendidik", href: "/struktur-organisasi" },
      { label: "Prestasi & Jejak Siswa", href: "/prestasi" },
      { label: "Info SPMB 2027/2028", href: "/#spmb" },
    ] as NavItem[],
    copyright:
      "2026-2027 SMAS Mamiyai Al Ittihadiyah Medan. Seluruh hak cipta dilindungi.",
  },
} as const;
