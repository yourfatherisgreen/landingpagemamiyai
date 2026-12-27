# Rencana Implementasi Website SMAS Mamiyai Al Ittihadiyah Medan

Dokumen ini menjadi panduan kerja untuk mengambil desain dari Figma, melakukan slicing ke Next.js 16 (App Router), meningkatkan kualitas visual secara terkendali tanpa berlebihan, dan menyusun relasi antar halaman beserta funnel pendaftaran SPMB T.A. 2027/2028.

---

## 1. Ringkasan Proyek & Design Read (`antislop`)

### Target Stack
- **Framework:** Next.js 16.5.3 (App Router, Cache Components & Partial Prefetching aktif)
- **UI Library:** React 19.3.1, TypeScript
- **Styling:** Tailwind CSS 4.3.3 (`@theme inline`)
- **Target Halaman:** 4 halaman utama (`/`, `/ekstrakurikuler`, `/struktur-organisasi`, `/prestasi`)

### Sumber Kebenaran (Single Source of Truth)
1. **Struktur Visual & Token:** Figma fileKey `LBRBu2fY8hQrdf32EVIC1H`, canvas `0:1` (`Page 1`).
2. **Teks & Placeholder Resmi:** `copywriting.md` dan `assets/school/ABOUTSCHOOL.md`.
3. **Referensi Identitas Cetak & Promo SPMB:** `assets/school/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf`.
4. **Foto Asli Sekolah:** Folder `assets/school/` dan `assets/extracullicular/`.

### Design Read & Dials
> Reading this as: Portal resmi sekolah menengah atas Islam (4 halaman) untuk orang tua dan calon siswa di Medan, dengan gaya Editorial Institusional yang hangat dan kredibel, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- **ENERGY 2 (Balanced):** Tampil berwibawa dan meyakinkan sebagai institusi pendidikan tanpa gaya promosi berlebihan ala startup.
- **RHYTHM 2 (Consistent with Varied Compositions):** Komposisi antar section berganti secara terarah (full-bleed hero, floating 4-pilar bar, editorial split, split photo-strip, news grid, dan kartu aksi SPMB), bukan pengulangan kotak seragam dari atas sampai bawah.
- **MOTION 1 (Restrained):** Transisi hover, active, dan focus halus (150-200ms), tanpa parallax, tanpa animasi loop, dan tanpa efek bounce.

---

## 2. Inventaris Node Figma & Strategi Fetch + Slicing (`figma-design-to-code`)

- **Figma File Key:** `LBRBu2fY8hQrdf32EVIC1H`
- **Canvas Node ID:** `0:1` (`Page 1`)

### Daftar Lengkap 4 Frame & Section Node ID

#### Page 1: Beranda (`/`) - Frame `1:3` (`1440 x 4460.5`)
| Node ID | Nama Section di Figma | Catatan Implementasi |
|---|---|---|
| `1:4` | `1. TOP UTILITY BAR (Institutional WordPress Tier 1)` | Disatukan menjadi `TopUtilityBar` global (`36px`, ikut ter-scroll) |
| `1:22` | `2A. INSTITUTIONAL BRAND BAR (WordPress Tier 2)` | Dilebur ke header 2 tingkat (lihat Bagian 3A) |
| `1:45` | `Header - 2B. STICKY EMERALD NAVIGATION STRIP (WordPress Tier 3)` | Diganti `SiteHeader` sticky putih konsisten |
| `1:124` | `Section - 3. FULL-BLEED PHOTOGRAPHIC HERO WITH EMERALD GRADIENT SCRIM` | Full-bleed hero dengan `next/image` `priority` + directional scrim |
| `1:325` | `Section - 4. OVERLAPPING FLOATING 4-PILAR IDENTITAS BAR` | Bar 4 pilar dengan `divide-x`, menumpuk tepi bawah hero |
| `1:60` | `Section - 5. EDITORIAL SAMBUTAN KEPALA SEKOLAH & MENGAPA MAMIYAI` | Anchor `/#tentang` (backstory, kutipan, 4 nilai dasar, visi misi) |
| `1:146` | `Section - 6. STUDENT DEVELOPMENT & EKSTRAKURIKULER SHOWCASE` | Split photo-strip interaktif ke 4 ekskul inti |
| `1:177` | `Section - 7. KABAR & KEGIATAN TERBARU` | Anchor `/#kabar` (3 kartu berita + CTA Instagram) |
| `1:219` | `Section - 8. ALUR & KARTU PENDAFTARAN SPMB 2027/2028` | Anchor `/#spmb` (3 langkah, Gelombang 1 & 2, syarat berkas, QR, CTA) |
| `1:363` | `Footer - 9. INSTITUTIONAL FOOTER` | `SiteFooter` global 3 kolom Dark Slate dengan `<iframe>` embed Google Maps |

#### Page 2: Ekstrakurikuler (`/ekstrakurikuler`) - Frame `1:409` (`1440 x 3609.75`)
| Node ID | Nama Section di Figma | Catatan Implementasi |
|---|---|---|
| `1:410` | `1. TOP UTILITY BAR` | Menggunakan `TopUtilityBar` global |
| `1:414` | `Header - 1B. STICKY NAVBAR ("Ekstrakurikuler" Active)` | Menggunakan `SiteHeader` global (active state otomatis via `usePathname`) |
| `1:441` | `Section - 2. PAGE HEADER BANNER` | `PageHeaderBanner` dengan breadcrumb `Beranda / Ekstrakurikuler` |
| `1:449` | `Section - 3. INTRO & FILOSOFI SINGKAT` | Split narasi + 3 manfaat utama + foto kegiatan asli |
| `1:480` | `Section - 4. FILTER & 2x2 EXTRACURRICULAR GRID` | Filter kategori nyata + 4 kartu (Pramuka, Futsal, Seni & Tari, Drama) |
| `1:564` | `Section - 5. GALERI "KESERUAN KEGIATAN DI LAPANGAN"` | Grid 4 foto + caption + lightbox `<dialog>` |
| `1:592` | `Section - 6. REUSABLE SPMB BANNER` | Komponen `ReusableSpmbBanner` |
| `1:602` | `7. INSTITUTIONAL FOOTER` | Menggunakan `SiteFooter` global |

#### Page 3: Pimpinan & Tenaga Pendidik (`/struktur-organisasi`) - Frame `1:648` (`1440 x 2757`)
| Node ID | Nama Section di Figma | Catatan Implementasi |
|---|---|---|
| `1:649` | `1. TOP UTILITY BAR` | Menggunakan `TopUtilityBar` global |
| `1:653` | `Header - 1B. STICKY NAVBAR ("Pendidik" Active)` | Menggunakan `SiteHeader` global |
| `1:680` | `Section - 2. PAGE HEADER BANNER` | `PageHeaderBanner` dengan breadcrumb `Beranda / Pimpinan & Tenaga Pendidik` |
| `1:688` | `Section - 3. INTRO PENDIDIK` | Backstory peran & kedekatan guru dengan siswa |
| `1:694` | `Section - 4. DIREKTORI PIMPINAN & DEWAN GURU` | 3 tab ARIA (`Pimpinan Sekolah`, `Dewan Guru`, `Staf Tata Usaha`) |
| `1:753` | `Section - 5. BAGAN STRUKTUR ORGANISASI` | Diletakkan di bawah direktori, HTML/CSS responsif |
| `1:795` | `Section - 6. REUSABLE SPMB BANNER` | Komponen `ReusableSpmbBanner` |
| `1:805` | `6B. INSTITUTIONAL FOOTER` | Menggunakan `SiteFooter` global |

#### Page 4: Prestasi & Jejak Siswa (`/prestasi`) - Frame `1:851` (`1280 x 3426.44`)
| Node ID | Nama Section di Figma | Catatan Implementasi |
|---|---|---|
| `1:852` | `1. TOP UTILITY BAR` | Menggunakan `TopUtilityBar` global |
| `1:856` | `Header - 1B. STICKY NAVBAR ("Prestasi" Active)` | Menggunakan `SiteHeader` global |
| `1:883` | `Section - 2. PAGE HEADER BANNER` | `PageHeaderBanner` dengan breadcrumb `Beranda / Prestasi & Jejak Siswa` |
| `1:891` | `Section - 3. HIGHLIGHT UTAMA` | Anchor `#highlight-tka` (Peraih Nilai TKA Terbaik) |
| `1:901` | `Section - 4. DAFTAR PRESTASI & JEJAK SISWA` | Filter kategori nyata + grid 3x2 responsif |
| `1:1004` | `Section - 5. MINI-SECTION "KATA SISWA & ALUMNI"` | Di-gate: hanya tampil jika data testimoni asli tersedia (`testimonials.length > 0`) |
| `1:1045` | `Section - 6. REUSABLE SPMB BANNER` | Komponen `ReusableSpmbBanner` |
| `1:1055` | `6B. INSTITUTIONAL FOOTER` | Menggunakan `SiteFooter` global |

### Protokol Fetch per Section (`figma-design-to-code`)
1. Panggil `create_session` sekali dengan `fileKey: "LBRBu2fY8hQrdf32EVIC1H"` dan gunakan `sessionId` yang sama untuk seluruh panggilan Figma MCP berikutnya.
2. Jangan memanggil `get_design_context` untuk satu frame halaman penuh (`1:3`, `1:409`, `1:648`, `1:851`) sekaligus karena output menjadi terlalu besar atau sparse. Panggil secara paralel **per section node ID** dengan parameter:
   - `skillNames: "figma-design-to-code"`
   - `clientFrameworks: "nextjs,react,tailwindcss"`
   - `clientLanguages: "typescript,css"`
3. Ubah posisi `absolute` dan lebar/tinggi statis dari output referensi Figma menjadi Flexbox/Grid semantik responsif dengan token Tailwind CSS v4 (`@theme inline`).
4. **Aturan Aset & Foto Lokal:**
   - Dilarang memakai URL aset sementara Figma (`figma.com/api/mcp/asset/...`) sebagai sumber gambar runtime karena kedaluwarsa dalam 7 hari.
   - Gunakan logo resmi sekolah `public/images/logo.png` (disalin dari `assets/school/logo.png`) pada `SiteHeader`, `SiteFooter`, dan favicon, menggantikan perisai sementara dari Figma. Unduh ikon/vektor SVG lain yang diperlukan dari Figma ke `public/icons/`.
   - Opsional: salin `assets/school/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf` ke `public/downloads/Brosur-SPMB-SMAS-Mamiyai-2027-2028.pdf` untuk tautan `Unduh Brosur SPMB (PDF)` pada section `/#spmb`.
   - Ganti foto stok/placeholder Figma dengan **foto asli sekolah** yang disalin dan dirapikan penamaannya ke `public/images/`:

| File Sumber (`assets/`) | Tujuan (`public/images/`) | Penggunaan Utama |
|---|---|---|
| `assets/school/logo.png` | `public/images/logo.png` | Logo resmi di `SiteHeader`, `SiteFooter`, dan favicon |
| `assets/school/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf` | `public/downloads/Brosur-SPMB-SMAS-Mamiyai-2027-2028.pdf` | Opsional: tautan `Unduh Brosur SPMB (PDF)` di `/#spmb` |
| `assets/school/fotodepansekolah.jpeg` | `public/images/hero-sekolah.jpeg` | Hero Beranda (`/`) |
| `assets/school/fotobersama1.jpeg` | `public/images/kegiatan-bersama-1.jpeg` | Editorial Mengapa Mamiyai / Berita |
| `assets/school/fotobersama2.jpeg` | `public/images/kegiatan-bersama-2.jpeg` | Highlight / Kegiatan Sekolah |
| `assets/school/fotobersama3.jpeg` | `public/images/kegiatan-bersama-3.jpeg` | Intro Pendidik / Berita |
| `assets/extracullicular/pramuka.jpeg` | `public/images/ekskul-pramuka.jpeg` | Kartu, Strip & Galeri Pramuka |
| `assets/extracullicular/futsal1.jpeg` | `public/images/ekskul-futsal-1.jpeg` | Kartu & Strip Futsal |
| `assets/extracullicular/futsal2.jpeg` | `public/images/ekskul-futsal-2.jpeg` | Galeri Futsal |
| `assets/extracullicular/tari1.jpeg` | `public/images/ekskul-tari-1.jpeg` | Kartu & Strip Seni & Tari |
| `assets/extracullicular/tari2.jpeg` | `public/images/ekskul-tari-2.jpeg` | Galeri Seni & Tari |
| `assets/extracullicular/tari3.jpeg` | `public/images/ekskul-tari-3.jpeg` | Cadangan Galeri / Highlight Kegiatan |
| `assets/extracullicular/drama.jpeg` | `public/images/ekskul-drama.jpeg` | Kartu, Strip & Galeri Drama |

---

## 3. Audit Ketidakkonsistenan Figma & Elevasi Visual "Premium Tanpa Berlebihan"

### A. Perbaikan Ketidakkonsistenan Figma (Wajib Sebelum Slicing)
1. **Penyatuan Header Shell:** Frame Beranda (`1:3`) memakai header 3 tingkat setinggi `166px`, sedangkan 3 subhalaman (`1:409`, `1:648`, `1:851`) memakai header 2 tingkat setinggi `105px`.
   - **Solusi:** Gunakan **satu komponen `SiteHeader` global** di `src/app/layout.tsx` berbasis shell 2 tingkat (`TopUtilityBar` setinggi `36px` yang ikut ter-scroll + `SiteHeader` sticky putih setinggi `72px` dengan indikator halaman aktif `#ECFDF5` / `#065F46` dan tombol CTA amber `#D97706`). Struktur ini menjaga konsistensi navigasi sekaligus mencegah sticky header memakan ruang layar ponsel (`antislop-layoutmobile`).
2. **Penyeragaman Lebar Kontainer:** Frame `1:851` berukuran `1280px`, sementara 3 frame lain berukuran `1440px`.
   - **Solusi:** Seragamkan seluruh halaman dengan kontainer `max-w-7xl` (`1280px`) dan padding responsif `px-4 sm:px-6 lg:px-8`.
3. **Penghapusan Data Fiktif Figma (`R-18`, `R-23`, `R-38`):** Desain Figma memuat nama staf/pembina/siswa contoh (seperti `Drs. H. Syamsul Bahri`, `Dra. Hj. Rahmawati, M.Pd.`, `Muhammad Ridwan, S.Pd.`, `Bpk. Ahmad Fauzi`, `Bpk. Rizky Pratama`, `Ibu Nurhayati`, `Ibu Siti Rahmah`, `Nabila Azzahra`, `Rizky Pratama`, `Siti Aisyah Lubis`) serta foto profil AI.
   - **Solusi:** Jangan memindahkan nama atau foto fiktif tersebut ke kode. Gunakan seluruh redaksi dan placeholder `[ISI: ...]` dari `copywriting.md`, serta avatar inisial/monogram sampai foto dan nama asli diterima dari pihak sekolah. Section `Kata Siswa & Alumni` di `/prestasi` hanya dirender jika `testimonials.length > 0`.
4. **Pembersihan Em Dash (`R-02`):** Hapus semua karakter em dash (`U+2014`) dari copy Figma (contoh: `Peta Lokasi` diikuti em dash `Jl. Bromo No. 25, Medan Area` diubah menjadi `Peta Lokasi: Jl. Bromo No. 25, Medan Area`; rentang tanggal `1 Januari – 1 April 2027` dan `© 2026–2027` menggunakan tanda hubung biasa `-`).

### B. Strategi Elevasi Visual "Premium Tanpa Berlebihan" (Restrained Editorial Craft)

1. **Tipografi Editorial Berwibawa (`Merriweather` + `Plus Jakarta Sans`)**
   - Alasan pemilihan (`R-06`): `Merriweather` (serif) memberi karakter akademik dan institusi pendidikan yang kredibel pada heading, sedangkan `Plus Jakarta Sans` menjaga keterbacaan bersih untuk teks antarmuka, jadwal, dan formulir bagi orang tua.
   - Muat kedua font via `next/font/google` di `src/app/layout.tsx`, sambungkan ke CSS variables `--font-serif` dan `--font-sans` pada `@theme inline` di `src/app/globals.css`.
   - Gunakan `clamp()` pada H1/H2 agar skala turun mulus di ponsel, `tracking-[-0.02em]` untuk heading serif, serta `leading-[1.7]` dan `max-w-[65ch]` pada paragraf narasi (`Mengapa Mamiyai`, `Intro Ekskul`, `Intro Pendidik`).

2. **Palet Terkendali & Kontras Terverifikasi WCAG AA (`R-01`, `R-25`, `R-29`)**
   - **2 Warna Inti:** Emerald Deep (`#064E3B`) dan Emerald Primary (`#065F46`) beserta tint lembut `#ECFDF5` / `#D1FAE5`.
   - **Netral Slate:** `#0F172A` (heading & footer), `#475569` (body text), `#E2E8F0` (border halus), `#F8FAFC` (surface sekunder), `#FFFFFF` (surface utama).
   - **1 Aksen Terarah:** Amber hangat (`#D97706` khusus primary CTA, `#FFFBEB` / `#FCD34D` khusus highlight SPMB).
   - **Hasil Pengukuran Kontras (`contrast-check.py`):**

| Pasangan Warna (Teks / Latar) | Rasio | Status Normal Text (4.5:1) | Status Large Text (3.0:1) |
|---|---|---|---|
| `#0F172A` pada `#D97706` (Tombol CTA) | `5.60:1` | PASS | PASS |
| `#FFFFFF` pada `#D97706` (Hindari) | `3.19:1` | FAIL | PASS |
| `#FFFFFF` pada `#065F46` (Tombol / Nav) | `7.68:1` | PASS | PASS |
| `#D1FAE5` pada `#064E3B` (Subjudul Hero) | `8.57:1` | PASS | PASS |
| `#475569` pada `#FFFFFF` (Body Text) | `7.58:1` | PASS | PASS |
| `#475569` pada `#FFFBEB` (SPMB Banner) | `7.31:1` | PASS | PASS |
| `#CBD5E1` pada `#0F172A` (Footer Text) | `12.02:1` | PASS | PASS |

   - Tanpa gradasi biru-ungu, tanpa glow dekoratif, dan tanpa glassmorphism berlapis (`R-01`, `R-10`, `R-13`).

3. **Kedalaman Permukaan & Anti Nested-Boxes (`R-12`, `R-14`)**
   - Bangun ritme visual dengan pergantian bidang permukaan tenang (`#FFFFFF`, `#F8FAFC`, dan blok jangkar `#064E3B` / `#FFFBEB`) serta garis `1px solid #E2E8F0`, bukan menumpuk shadow di setiap kartu atau membungkus kartu di dalam kartu.
   - Hanya **1 elemen signature** yang memakai shadow elevasi berlapis: Floating 4-Pilar Bar (`1:325`) yang menumpuk tepi bawah hero dengan pembatas `divide-y sm:divide-y-0 sm:divide-x divide-slate-200`.

4. **Art Direction Fotografi & Scrim Terkalibrasi (`R-25`, `R-40`)**
   - Pada Hero (`1:124`), render `public/images/hero-sekolah.jpeg` dengan `next/image` (`priority`, `fetchPriority="high"`, `sizes="100vw"`, `object-cover`).
   - Pasang directional scrim `#064E3B` (opacity 95% di sisi kiri area teks menuju 55% di sisi kanan foto) agar foto gedung sekolah tetap terlihat jelas sementara keterbacaan teks tetap aman di semua ukuran layar.
   - Seragamkan rasio foto: `aspect-[16/10]` untuk kartu ekskul dan berita, `aspect-[4/3]` untuk galeri kegiatan, serta `aspect-[3/2]` untuk kartu highlight TKA agar grid rapi dan mencegah Cumulative Layout Shift (CLS).
   - Pada peta lokasi di `SiteFooter`, gunakan `<iframe>` Google Maps embed (keyless query URL dari alamat `SMAS Mamiyai Al Ittihadiyah, Jl. Bromo No. 25, Kec. Medan Area, Kota Medan, Sumatera Utara`) dalam wrapper `aspect-[16/9]` (atau tinggi tetap `h-[180px]` dengan `width`/`height` eksplisit untuk nol CLS), `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, `title="Peta Lokasi SMAS Mamiyai Al Ittihadiyah Medan, Jl. Bromo No. 25, Medan Area"`, dan `rounded-lg border border-slate-700` (`R-39`, `R-40`).

5. **Interaktivitas Fungsional yang Berkelas (`MOTION 1`, `R-19`, `R-26`, `R-32`, `R-39`)**
   - **Filter Kategori Nyata:** Client-side state pada `/ekstrakurikuler`, `/struktur-organisasi` (ARIA `tablist` + navigasi panah keyboard), dan `/prestasi` lengkap dengan empty state informatif jika hasil filter kosong (`R-27`).
   - **Bagan Struktur Organisasi:** Dibangun dengan HTML/CSS semantik dan garis penghubung tajam (`border-slate-300`), otomatis berubah menjadi daftar hierarki bertingkat di layar ponsel agar tetap terbaca.
   - **Galeri Lightbox Native:** Menggunakan elemen `<dialog>` (`showModal()`), fokus terperangkap otomatis, tutup dengan `Escape`, tombol Sebelumnya/Berikutnya, dan fokus kembali ke pemicu saat ditutup.
   - **Split Photo-Strip Showcase (`1:146`):** Klik atau fokus pada salah satu strip ekskul di Beranda akan memperluas panel aktif dan menampilkan ringkasan beserta tautan ke halaman `/ekstrakurikuler#<slug>`.
   - **Aksesibilitas Interaksi:** Set `cursor: pointer` pada seluruh kontrol aktif di base layer CSS, ring `:focus-visible` kontras minimal `3:1`, tap target minimal `44x44px`, dan hormati `prefers-reduced-motion: reduce`.

6. **Radius Terukur (`R-11`)**
   - Tombol utama & kartu CTA: `rounded-lg` (`8px`).
   - Kartu konten (berita, ekskul, prestasi, profil): `rounded-xl` (`12px`).
   - Panel & banner section besar: `rounded-2xl` (`16px`).
   - `rounded-full` hanya dipakai untuk filter chip dan badge status fungsional.

---

## 4. Arsitektur Informasi & Relasi Antar Halaman

### Peta Navigasi & Funnel Pendaftaran SPMB

```mermaid
flowchart TD
    Shell["SiteHeader & TopUtilityBar (Global)"] --> Home["Beranda (/)"]
    Shell --> Ekskul["Ekstrakurikuler (/ekstrakurikuler)"]
    Shell --> Pendidik["Pimpinan & Tenaga Pendidik (/struktur-organisasi)"]
    Shell --> Prestasi["Prestasi & Jejak Siswa (/prestasi)"]
    Shell --> AnchorSPMB["Anchor Info SPMB (/#spmb)"]

    Home --> AnchorTentang["Section Mengapa Mamiyai (/#tentang)"]
    AnchorTentang -->|"Kenali Pimpinan & Dewan Guru"| Pendidik

    Home --> StripEkskul["Split Photo-Strip Ekskul"]
    StripEkskul -->|"Deep-link #pramuka, #futsal, #seni-tari, #drama"| Ekskul

    Home --> Kabar["Section Kabar & Kegiatan (/#kabar)"]
    Kabar -->|"Kartu Nilai TKA Terbaik"| TKA["Highlight TKA (/prestasi#highlight-tka)"]
    Kabar -->|"Kartu Pembukaan SPMB"| AnchorSPMB
    Kabar -->|"Lihat Kegiatan Harian"| IG["Instagram @osissmas_mamiyai"]

    Ekskul --> BannerSPMB["Reusable SPMB Banner"]
    Pendidik --> BannerSPMB
    Prestasi --> BannerSPMB
    BannerSPMB -->|"Daftar SPMB 2027/2028"| AnchorSPMB

    AnchorSPMB --> FormOnline["Formulir Pendaftaran Online"]
    AnchorSPMB --> WhatsApp["WhatsApp Panitia (0882-0153-87274)"]

    Footer["SiteFooter (Global)"] --> Home
    Footer --> Ekskul
    Footer --> Pendidik
    Footer --> Prestasi
    Footer --> AnchorSPMB
    Footer --> Maps["Embed Iframe Google Maps Jl. Bromo No. 25, Medan Area"]
```

### Matriks Relasi & Deep-Link

| Asal Halaman / Komponen | Elemen yang Diklik | Tujuan Route / Anchor / URL | Peran dalam Perjalanan Orang Tua |
|---|---|---|---|
| `SiteHeader` (Global) | `Beranda` | `/` | Kembali ke ringkasan utama sekolah |
| `SiteHeader` (Global) | `Tentang Kami` | `/#tentang` | Langsung ke backstory, kutipan, nilai dasar, dan visi misi |
| `SiteHeader` (Global) | `Ekstrakurikuler` | `/ekstrakurikuler` | Menjelajahi 4 ekskul inti dan galeri kegiatan |
| `SiteHeader` (Global) | `Pendidik` | `/struktur-organisasi` | Melihat pimpinan, dewan guru, dan struktur organisasi |
| `SiteHeader` (Global) | `Prestasi` | `/prestasi` | Memeriksa capaian TKA dan jejak kegiatan siswa |
| `SiteHeader` (Global) | `Info SPMB` / CTA `Daftar SPMB` | `/#spmb` | Akses 1 klik menuju informasi dan tombol pendaftaran |
| Beranda (`/`) | Hero Primary CTA (`Daftar SPMB 2027/2028`) | `/#spmb` (atau URL form saat tersedia) | Konversi cepat bagi orang tua yang sudah siap mendaftar |
| Beranda (`/`) | Hero Secondary CTA (`Lihat Alur Pendaftaran`) | `/#spmb` | Mengarahkan ke langkah pendaftaran dan syarat berkas |
| Beranda (`/#tentang`) | Link `Kenali Pimpinan & Dewan Guru` | `/struktur-organisasi` | Membangun kepercayaan terhadap sosok pendidik |
| Beranda (Split Photo-Strip) | Panel strip tiap ekskul | `/ekstrakurikuler#pramuka`, `#futsal`, `#seni-tari`, `#drama` | Deep-link langsung ke kartu ekskul terkait |
| Beranda (Split Photo-Strip) | CTA `Lihat Semua Ekstrakurikuler` | `/ekstrakurikuler` | Menuju katalog lengkap ekskul dan galeri |
| Beranda (`/#kabar`) | Kartu Kabar TKA | `/prestasi#highlight-tka` | Bukti lanjutan dari klaim pembinaan akademik |
| Beranda (`/#kabar`) | Kartu Kabar Gelombang 1 | `/#spmb` | Mengarahkan pembaca berita langsung ke alur daftar |
| Beranda (`/#kabar`) | CTA Instagram | `https://instagram.com/osissmas_mamiyai` | Bukti aktivitas harian siswa yang terus diperbarui |
| Beranda (`/#spmb`) | `Daftar Online` | URL Form SPMB (`[ISI]` sampai diterima) | Titik konversi utama pendaftaran daring |
| Beranda (`/#spmb`) | `Tanya Panitia via WhatsApp` | `https://wa.me/62882015387274?...` | Konsultasi langsung dengan panitia SPMB |
| 3 Subhalaman | Breadcrumb `Beranda / ...` | `/` | Navigasi balik cepat ke Beranda |
| 3 Subhalaman | `ReusableSpmbBanner` CTA | `/#spmb` | Menjaga funnel pendaftaran selalu tersedia di akhir halaman |
| `SiteFooter` (Global) | Quick Links (5 item) | `/`, `/ekstrakurikuler`, `/struktur-organisasi`, `/prestasi`, `/#spmb` | Akses lengkap dari bagian bawah halaman |
| `SiteFooter` (Global) | Embed `<iframe>` Google Maps + link `Buka di Google Maps` | `https://maps.google.com/maps?q=SMAS+Mamiyai+Al+Ittihadiyah+Jl.+Bromo+No.+25+Medan+Area+Medan&t=&z=16&ie=UTF8&iwloc=&output=embed` (plus tautan eksternal Google Maps) | Membantu orang tua melihat posisi sekolah langsung dan membuka navigasi saat berkunjung |

---

## 5. Arsitektur Folder Next.js & Pemetaan Data

```text
public/
  downloads/
    Brosur-SPMB-SMAS-Mamiyai-2027-2028.pdf
  images/
    logo.png
    hero-sekolah.jpeg
    kegiatan-bersama-1.jpeg
    kegiatan-bersama-2.jpeg
    kegiatan-bersama-3.jpeg
    ekskul-pramuka.jpeg
    ekskul-futsal-1.jpeg
    ekskul-futsal-2.jpeg
    ekskul-tari-1.jpeg
    ekskul-tari-2.jpeg
    ekskul-tari-3.jpeg
    ekskul-drama.jpeg
  icons/
    (SVG lokal hasil slicing Figma, tanpa URL sementara)

src/
  data/
    site.ts               # Identitas sekolah, kontak, sosmed, navLinks, footer, info gelombang SPMB
    home.ts               # Hero, 4 pilar, backstory, kutipan kepala sekolah, nilai dasar, visi misi, berita, langkah SPMB
    extracurriculars.ts   # Intro, 3 manfaat, 4 ekskul inti (dengan id/slug deep-link), 4 foto galeri
    staff.ts              # Intro pendidik, pimpinan, dewan guru, staf TU, node bagan organogram
    achievements.ts       # Highlight TKA, daftar prestasi per kategori, testimoni (flag verifikasi)

  components/
    layout/
      TopUtilityBar.tsx
      SiteHeader.tsx          # Desktop nav + mobile drawer aksesibel (Escape & focus restore)
      SiteFooter.tsx          # 3 kolom Dark Slate + embed iframe Google Maps alamat sekolah
      PageHeaderBanner.tsx
      ReusableSpmbBanner.tsx
    ui/
      Button.tsx
      FilterChips.tsx
      ImageLightbox.tsx       # Native <dialog> lightbox untuk galeri
      SectionHeading.tsx
    sections/
      home/
        HeroSection.tsx
        FourPillarsBar.tsx
        AboutAndQuoteSection.tsx
        ExtracurricularShowcase.tsx
        LatestNewsSection.tsx
        SpmbRegistrationSection.tsx
      ekstrakurikuler/
        EkskulIntroSection.tsx
        EkskulDirectorySection.tsx
        EkskulGallerySection.tsx
      struktur/
        StaffDirectorySection.tsx
        OrgChartSection.tsx
      prestasi/
        HighlightAchievementCard.tsx
        AchievementsDirectorySection.tsx
        TestimonialsSection.tsx

  app/
    layout.tsx                # html lang="id", font Merriweather & Plus Jakarta Sans, shell global
    globals.css               # Token @theme inline, base cursor pointer, focus-visible, reduced motion
    page.tsx                  # Page 1: Beranda (/)
    ekstrakurikuler/page.tsx  # Page 2: Ekstrakurikuler
    struktur-organisasi/page.tsx # Page 3: Pimpinan & Tenaga Pendidik
    prestasi/page.tsx         # Page 4: Prestasi & Jejak Siswa
```

---

## 6. Rencana Kerja Bertahap (Phase 0 - Phase 7)

### Phase 0: Fondasi Desain, Aset & `DESIGN.md`
- **Target:** Token desain, aset foto lokal, dan tipografi terpasang rapi.
- **Tugas:**
  1. Isi `assets/references/DESIGN.md` dengan palet warna, skala tipografi, radius, elevasi, dan dials (`ENERGY 2 / RHYTHM 2 / MOTION 1`) hasil audit Figma.
  2. Salin logo resmi `assets/school/logo.png` ke `public/images/logo.png`, brosur `assets/school/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf` ke `public/downloads/Brosur-SPMB-SMAS-Mamiyai-2027-2028.pdf` (opsional), serta seluruh foto asli sekolah dari `assets/school/` dan `assets/extracullicular/` ke `public/images/` sesuai tabel pemetaan Bagian 2. Catat dimensi asli gambar agar proporsi `aspect-*` tidak merusak komposisi.
  3. Konfigurasi `Merriweather` dan `Plus Jakarta Sans` via `next/font/google` di `src/app/layout.tsx` (`lang="id"`, metadata SEO dasar).
  4. Konfigurasi `@theme inline`, base `cursor: pointer`, ring `:focus-visible`, dan aturan `prefers-reduced-motion` di `src/app/globals.css`.
- **Definition of Done:** Semua aset berada di `public/images/`, font termuat tanpa error, dan `DESIGN.md` tidak lagi kosong.

### Phase 1: Data Layer Terstruktur (`src/data/*.ts`)
- **Target:** Seluruh konten dan placeholder dipisahkan dari komponen UI agar mudah diperbarui klien.
- **Tugas:**
  1. Buat 5 file data bertipe TypeScript ketat: `site.ts`, `home.ts`, `extracurriculars.ts`, `staff.ts`, dan `achievements.ts`.
  2. Migrasikan seluruh copy dari `copywriting.md` dan `ABOUTSCHOOL.md`.
  3. Pastikan nol karakter em dash (`U+2014`), nol nama fiktif Figma, dan setiap data yang belum tersedia memakai format placeholder eksplisit (`[ISI: ...]`).
  4. Tambahkan properti `isVerified` atau array kosong pada `testimonials` agar section testimoni tidak tampil sebelum data asli masuk.
- **Definition of Done:** Seluruh file data lolos pengecekan TypeScript (`tsc --noEmit`).

### Phase 2: Global Shell & UI Primitives
- **Target:** Kerangka navigasi, footer, dan komponen antarmuka dasar siap dipakai oleh keempat halaman.
- **Tugas:**
  1. Fetch detail Figma (`1:4`, `1:414`, `1:592`, `1:363`) sebagai referensi dimensi dan jarak.
  2. Bangun `TopUtilityBar`, `SiteHeader` (indikator aktif otomatis dengan `usePathname()`, mobile menu drawer aksesibel dengan penutupan `Escape` dan pemulihan fokus), `SiteFooter` (termasuk embed `<iframe>` Google Maps dengan `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, `title` aksesibel, container `aspect-[16/9]` / `h-[180px]` `rounded-lg border border-slate-700` untuk nol CLS, dan tautan teks `Buka di Google Maps` di bawahnya), `PageHeaderBanner`, dan `ReusableSpmbBanner`.
  3. Bangun UI primitives: `Button`, `FilterChips`, `ImageLightbox` (berbasis `<dialog>` native), dan `SectionHeading`.
- **Definition of Done:** Shell global tampil konsisten di desktop dan ponsel, semua link punya tujuan nyata, dan mobile drawer dapat dibuka-tutup lewat keyboard maupun sentuhan.

### Phase 3: Slicing Page 1 - Beranda (`/`)
- **Target:** Halaman utama lengkap dengan alur cerita sekolah dan konversi SPMB.
- **Tugas:**
  1. Fetch detail Figma per section: `1:124`, `1:325`, `1:60`, `1:146`, `1:177`, `1:219`.
  2. Implementasikan 6 section di `src/components/sections/home/` dan rakit di `src/app/page.tsx`.
  3. Pastikan hero menggunakan `next/image` `priority` dengan scrim terkalibrasi, Floating 4-Pilar Bar menggunakan `divide-x`, Split Photo-Strip bisa dipilih/diklik menuju `/ekstrakurikuler#<slug>`, dan QR Code memakai placeholder terlabel sampai gambar QR asli diterima.
- **Definition of Done:** Semua anchor `/#tentang`, `/#kabar`, dan `/#spmb` bekerja halus, tidak ada layout shift pada hero, dan tidak ada `new Date()` di Server Component (karena Next.js 16 Cache Components aktif).

### Phase 4: Slicing Page 2 - Ekstrakurikuler (`/ekstrakurikuler`)
- **Target:** Direktori 4 ekskul inti dan galeri kegiatan interaktif.
- **Tugas:**
  1. Fetch detail Figma per section: `1:441`, `1:449`, `1:480`, `1:564`.
  2. Bangun `EkskulIntroSection`, `EkskulDirectorySection` (filter kategori nyata untuk `Semua`, `Kepanduan & Karakter`, `Olahraga`, `Seni & Budaya` dengan empty state jelas), dan `EkskulGallerySection` terhubung ke `ImageLightbox`.
  3. Beri `id` unik (`#pramuka`, `#futsal`, `#seni-tari`, `#drama`) lengkap dengan `scroll-mt-24` agar deep-link dari Beranda tidak tertutup sticky navbar.
- **Definition of Done:** Filter menyaring kartu secara nyata, deep-link dari Beranda mendarat di kartu yang tepat, dan lightbox dapat dioperasikan dengan keyboard (`Escape`, tombol Sebelumnya/Berikutnya).

### Phase 5: Slicing Page 3 - Pimpinan & Tenaga Pendidik (`/struktur-organisasi`)
- **Target:** Direktori pendidik dengan tab filter dan bagan struktur organisasi yang terbaca di semua layar.
- **Tugas:**
  1. Fetch detail Figma per section: `1:680`, `1:688`, `1:694`, `1:753`.
  2. Bangun `StaffDirectorySection` dengan pola ARIA `tablist`/`tabpanel` (`Pimpinan Sekolah`, `Dewan Guru`, `Staf Tata Usaha`), avatar monogram sementara, dan pesan empty/placeholder yang jujur jika daftar guru/TU belum diisi.
  3. Bangun `OrgChartSection` di bawah direktori menggunakan HTML/CSS semantik dan garis penghubung tajam (`border-slate-300`), otomatis berubah menjadi daftar bertingkat rapi pada viewport kecil.
- **Definition of Done:** Navigasi tab bekerja dengan mouse dan tombol panah keyboard, dan bagan tidak memicu horizontal overflow pada layar `375px`.

### Phase 6: Slicing Page 4 - Prestasi & Jejak Siswa (`/prestasi`)
- **Target:** Highlight nilai TKA, direktori prestasi berkategori, dan gating testimoni jujur.
- **Tugas:**
  1. Fetch detail Figma per section: `1:883`, `1:891`, `1:901`, `1:1004`.
  2. Bangun `HighlightAchievementCard` dengan anchor `#highlight-tka` (`scroll-mt-24`).
  3. Bangun `AchievementsDirectorySection` dengan filter kategori (`Semua`, `Akademik`, `Keagamaan & Karakter`, `Minat & Bakat`).
  4. Bangun `TestimonialsSection` yang hanya menampilkan kutipan asli terverifikasi (`testimonials.length > 0`). Selama belum ada data asli, section tidak dirender agar tidak melanggar aturan kejujuran konten.
- **Definition of Done:** Deep-link `/prestasi#highlight-tka` dari Beranda bekerja, filter berfungsi, dan nol testimoni atau nama fiktif muncul di layar.

### Phase 7: Verifikasi Kualitas, Responsivitas & Antislop Delivery Gate
- **Target:** Kode siap rilis tanpa error build, tanpa pelanggaran kontras, dan seluruh interaksi terverifikasi.
- **Tugas:**
  1. Jalankan `npm run lint` dan `npm run build` hingga sukses dan seluruh route ter-prerender statis tanpa peringatan.
  2. Verifikasi ulang kontras teks dan batas komponen menggunakan `contrast-check.py`, termasuk area teks di atas foto hero.
  3. Lakukan uji responsif pada lebar `375px`, `768px`, `1024px`, `1440px`, serta zoom teks `200%`: pastikan nol horizontal overflow, teks tidak terpotong, dan tap target minimal `44x44px`.
  4. Uji keyboard penuh (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` pada drawer dan lightbox).
  5. Catat bukti click-through elemen demi elemen di seluruh 4 halaman sebelum menyatakan pekerjaan selesai (`R-35`).
- **Definition of Done:** Seluruh check `antislop`, `antislop-ui`, `antislop-layoutmobile`, `antislop-human`, dan `antislop-copywriting` lulus tanpa catatan blocker.

---

## 7. Checklist Konfirmasi Data ke Pihak Sekolah (Blocker Sebelum Produksi)

Beberapa temuan harus dikonfirmasi bersama pihak SMAS Mamiyai Al Ittihadiyah Medan sebelum data placeholder diganti dan website dipublikasikan:

- [ ] **Konflik Nomor WhatsApp Panitia:** `assets/school/ABOUTSCHOOL.md` mencantumkan `0882-0153-87274 (Ibu Julistati)`, sedangkan `assets/school/Brosur_SPMB_SMAS_Mamiyai_A4_Lipat3_V2.pdf` masih mencantumkan `0852-6294-2460`. Pastikan nomor utama yang dipakai, atau konfirmasi apakah keduanya ingin ditampilkan.
- [ ] **Informasi Tambahan dari Brosur:** Konfirmasi apakah badge `Terakreditasi B`, info `Gratis Biaya Pendaftaran`, dan domain `smasmamiyaialittihadiyah.sch.id` dari PDF brosur akan ditampilkan pada Hero dan Kartu SPMB.
- [x] **File Logo Resmi Sekolah:** Sudah tersedia di `assets/school/logo.png` untuk digunakan pada `SiteHeader`, `SiteFooter`, dan favicon.
- [ ] **Tautan & QR Code Formulir SPMB Online:** URL aktif formulir pendaftaran daring dan file gambar QR Code asli untuk menggantikan placeholder di `/#spmb`.
- [ ] **Syarat Berkas SPMB 2027/2028:** Jumlah lembar fotokopi Ijazah/SKL, KK, Akta Kelahiran, ukuran/jumlah pas foto, serta berkas tambahan jika ada.
- [ ] **Data Pimpinan, Dewan Guru & Staf TU:** Nama lengkap beserta gelar, jabatan resmi, mata pelajaran, foto asli, persetujuan kutipan Kepala Sekolah, dan bagan struktur organisasi resmi.
- [ ] **Jadwal & Pembina Ekstrakurikuler:** Hari/jam latihan dan nama pembina asli untuk Pramuka, Futsal, Seni & Tari, serta Drama.
- [ ] **Data Prestasi, Berita & Testimoni:** Nama siswa peraih nilai TKA terbaik (jika diizinkan tayang), tanggal publikasi 3 kabar terbaru, daftar capaian nyata per kategori, serta kutipan asli siswa/alumni (jika ingin menampilkan section testimoni).
