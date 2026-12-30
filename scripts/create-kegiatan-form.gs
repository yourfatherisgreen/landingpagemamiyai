/**
 * Generator Google Form Input Data Kegiatan / Kabar Terbaru
 * SMAS Mamiyai Al Ittihadiyah Medan
 *
 * Mapping langsung ke `NewsItem` di `src/data/home.ts`:
 * - category   -> Kategori Kegiatan (Radio Button tetap)
 * - date       -> Tanggal Kegiatan / Publikasi
 * - title      -> Judul Kegiatan
 * - summary    -> Ringkasan / Deskripsi Singkat Kegiatan
 * - imageSrc   -> Foto Kegiatan ([UBAH KE FILE UPLOAD] di editor Form)
 * - imageAlt   -> Keterangan Singkat Foto (Alt Text)
 * - href       -> Tujuan Tautan / Halaman Terkait
 * - linkLabel  -> Teks Tautan (CTA)
 * (Field `id` dibuat otomatis dari slug judul saat data dimasukkan ke website.)
 *
 * Cara pakai:
 * 1. Buka https://script.new (login dengan akun Google Anda).
 * 2. Hapus isi editor bawaan, lalu tempel seluruh isi file ini.
 * 3. Klik tombol Run pada fungsi `createKegiatanForm`.
 * 4. Berikan izin akses Google Forms & Google Sheets saat diminta.
 * 5. Buka Execution Log untuk melihat Link Edit Form, Link Share Form, dan Link Google Sheet.
 *
 * Catatan Upload Foto:
 * Google Apps Script belum menyediakan API untuk membuat pertanyaan bertipe
 * "File Upload" secara otomatis. Setelah Form jadi, buka Link Edit Form lalu
 * ubah pertanyaan "[UBAH KE FILE UPLOAD] Foto Dokumentasi Kegiatan" menjadi
 * tipe "Upload file" (izinkan hanya Gambar, maks. 10 MB).
 */

function createKegiatanForm() {
  var form = FormApp.create(
    "Formulir Input Data Kegiatan SMAS Mamiyai Al Ittihadiyah Medan"
  );

  form
    .setDescription(
      "Formulir ini digunakan untuk menginput data Kabar & Kegiatan Terbaru SMAS Mamiyai Al Ittihadiyah Medan yang akan ditampilkan di website resmi sekolah.\n\n" +
        "Isi 1 kegiatan per pengiriman. Untuk menambahkan kegiatan lain, klik 'Kirim tanggapan lain' setelah selesai."
    )
    .setConfirmationMessage(
      "Terima kasih! Data kegiatan berhasil tersimpan. Klik 'Kirim tanggapan lain' jika ingin menginput kegiatan berikutnya."
    )
    .setAllowResponseEdits(true)
    .setProgressBar(false);

  // 1. Nama Pengisi / PIC (untuk pencatatan internal)
  form
    .addTextItem()
    .setTitle("Nama Pengisi / PIC")
    .setHelpText("Contoh: Pembina OSIS / Operator Sekolah / Ibu Mona")
    .setRequired(true);

  // 2. category (Fixed Radio Button — tanpa opsi "Lainnya" agar konsisten)
  form
    .addMultipleChoiceItem()
    .setTitle("Kategori Kegiatan")
    .setHelpText("Pilih 1 kategori yang paling sesuai dengan kegiatan ini.")
    .setChoiceValues([
      "Akademik",
      "Kegiatan Sekolah",
      "Keagamaan & Karakter",
      "Ekstrakurikuler",
      "Prestasi",
      "SPMB 2027/2028",
    ])
    .showOtherOption(false)
    .setRequired(true);

  // 3. date
  form
    .addDateItem()
    .setTitle("Tanggal Kegiatan / Publikasi")
    .setHelpText("Pilih tanggal pelaksanaan kegiatan atau tanggal publikasi.")
    .setRequired(true);

  // 4. title
  form
    .addTextItem()
    .setTitle("Judul Kegiatan")
    .setHelpText(
      "Tulis judul singkat dan jelas (maks. ±10 kata). Contoh: Pengenalan Lingkungan Sekolah (MPLS) dan Pembiasaan Ibadah Siswa Baru"
    )
    .setRequired(true);

  // 5. summary
  form
    .addParagraphTextItem()
    .setTitle("Ringkasan / Deskripsi Singkat Kegiatan")
    .setHelpText(
      "Tulis 2-3 kalimat yang menjelaskan inti kegiatan, peserta, dan manfaatnya."
    )
    .setRequired(true);

  // 6. imageSrc (ubah ke File Upload di editor Form)
  form
    .addTextItem()
    .setTitle("[UBAH KE FILE UPLOAD] Foto Dokumentasi Kegiatan")
    .setHelpText(
      "Unggah 1 foto utama yang jelas (disarankan orientasi mendatar/landscape, format JPG/PNG). Jika belum diubah ke File Upload, tempel link Google Drive foto."
    )
    .setRequired(false);

  // 7. imageAlt
  form
    .addTextItem()
    .setTitle("Keterangan Foto (Alt Text)")
    .setHelpText(
      "Jelaskan secara singkat apa yang terlihat di foto (1 kalimat pendek). Contoh: Suasana kebersamaan siswa dan guru SMAS Mamiyai saat upacara bendera."
    )
    .setRequired(false);

  // 8. href (Halaman tujuan tautan di website)
  form
    .addMultipleChoiceItem()
    .setTitle("Halaman Tujuan Tautan (Link)")
    .setHelpText(
      "Pilih halaman tujuan ketika tombol tautan pada kartu kegiatan diklik, atau isi link lain (misal postingan Instagram)."
    )
    .setChoiceValues([
      "/ekstrakurikuler (Halaman Ekstrakurikuler)",
      "/prestasi (Halaman Prestasi & Jejak Siswa)",
      "/struktur-organisasi (Halaman Pimpinan & Guru)",
      "/#spmb (Bagian Pendaftaran SPMB)",
    ])
    .showOtherOption(true)
    .setRequired(false);

  // 9. linkLabel
  form
    .addTextItem()
    .setTitle("Teks Tombol / Tautan (Opsional)")
    .setHelpText(
      "Teks link di bawah ringkasan. Contoh: Lihat kegiatan siswa / Lihat catatan prestasi / Lihat alur pendaftaran. Kosongkan untuk pakai default."
    )
    .setRequired(false);

  // =========================================================================
  // OTOMATIS BUAT & HUBUNGKAN GOOGLE SHEET DATABASE
  // =========================================================================
  var ss = SpreadsheetApp.create(
    "Database Kegiatan Website SMAS Mamiyai Al Ittihadiyah"
  );
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log("====================================================");
  Logger.log("BERHASIL! Google Form Kegiatan & Google Sheet dibuat:");
  Logger.log("1. Link EDIT Form (untuk ubah kolom foto ke File Upload):");
  Logger.log(form.getEditUrl());
  Logger.log("");
  Logger.log("2. Link SHARE Form (kirim ke PIC / sekolah):");
  Logger.log(form.getPublishedUrl());
  Logger.log("");
  Logger.log("3. Link Google Sheet Database Jawaban:");
  Logger.log(ss.getUrl());
  Logger.log("====================================================");
}
