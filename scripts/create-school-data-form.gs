/**
 * Generator Google Form Pendataan Konten Website
 * SMAS Mamiyai Al Ittihadiyah Medan
 *
 * Cara pakai:
 * 1. Buka https://script.new (login dengan akun Google Anda).
 * 2. Hapus isi editor bawaan, tempel seluruh isi file ini.
 * 3. Klik tombol Run pada fungsi `createMamiyaiWebsiteDataForm`.
 * 4. Berikan izin akses Google Forms & Google Sheets saat diminta.
 * 5. Lihat link Form (Edit & Share) serta link Google Sheet di Execution Log.
 *
 * Catatan penting untuk Upload Foto:
 * Google Apps Script tidak menyediakan API untuk membuat pertanyaan bertipe
 * "File Upload" secara otomatis. Setelah Form jadi, buka Link Edit Form, lalu
 * ubah pertanyaan bertanda "[UBAH KE FILE UPLOAD]" menjadi tipe "Upload file"
 * (izinkan hanya Gambar, maks. 10 MB) agar sekolah bisa langsung unggah foto
 * ke Google Drive Anda.
 */

function createMamiyaiWebsiteDataForm() {
  var form = FormApp.create(
    "Formulir Pendataan Konten Website SMAS Mamiyai Al Ittihadiyah Medan"
  );

  form
    .setDescription(
      "Formulir ini digunakan untuk mengumpulkan data resmi sekolah (Pimpinan & Dewan Guru, Prestasi Siswa, Ekstrakurikuler, Kabar Kegiatan, Testimoni, dan Detail SPMB 2027/2028) yang akan ditampilkan di website resmi SMAS Mamiyai Al Ittihadiyah Medan.\n\n" +
        "Bapak/Ibu cukup memilih 1 jenis data pada halaman pertama, isi bagian tersebut, lalu klik Kirim. Untuk menambahkan orang/prestasi berikutnya, cukup klik 'Kirim tanggapan lain'."
    )
    .setConfirmationMessage(
      "Terima kasih. Data sudah tersimpan di database website SMAS Mamiyai Al Ittihadiyah Medan. Klik 'Kirim tanggapan lain' jika ingin menambahkan data guru, prestasi, atau kegiatan lainnya."
    )
    .setAllowResponseEdits(true)
    .setProgressBar(true);

  // =========================================================================
  // HALAMAN 1: IDENTITAS PENGISI & PILIHAN KATEGORI DATA
  // =========================================================================
  form
    .addTextItem()
    .setTitle("Nama Pengisi / PIC Sekolah")
    .setHelpText("Contoh: Ibu Julistati / Operator Sekolah / Pembina OSIS")
    .setRequired(true);

  var jenisDataItem = form
    .addMultipleChoiceItem()
    .setTitle("Jenis data apa yang ingin Anda input sekarang?")
    .setHelpText(
      "Pilih satu kategori. Formulir akan langsung mengarahkan ke bagian yang sesuai."
    )
    .setRequired(true);

  // =========================================================================
  // BAGIAN 2: PIMPINAN, DEWAN GURU & STAF TATA USAHA (src/data/staff.ts)
  // =========================================================================
  var pbStaff = form
    .addPageBreakItem()
    .setTitle("Data Pimpinan, Dewan Guru & Staf Tata Usaha")
    .setHelpText(
      "Isi 1 orang per pengiriman formulir (untuk halaman /struktur-organisasi). Data Kepala Sekolah Ibu Julistati S.Pd sudah masuk, silakan isi Wakasek, Dewan Guru, dan Staf TU lainnya."
    );

  form
    .addMultipleChoiceItem()
    .setTitle("Kelompok Jabatan")
    .setChoiceValues([
      "Pimpinan Sekolah (Kepsek / Wakasek)",
      "Dewan Guru",
      "Staf Tata Usaha",
    ])
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Nama Lengkap & Gelar")
    .setHelpText("Contoh: Drs. H. Nama Lengkap, M.Pd.")
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Jabatan Resmi / Mata Pelajaran yang Diampu")
    .setHelpText(
      "Contoh: Wakasek Kurikulum / Guru Matematika / Staf Administrasi"
    )
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Fokus Peran Singkat (Opsional, Khusus Pimpinan Sekolah)")
    .setHelpText(
      "Tulis 1 kalimat singkat mengenai bidang tanggung jawab. Kosongkan jika Dewan Guru / Staf TU."
    )
    .setRequired(false);

  form
    .addTextItem()
    .setTitle("[UBAH KE FILE UPLOAD] Foto Profil Pendidik / Staf")
    .setHelpText(
      "Unggah foto setengah badan/portrait yang jelas (JPG/PNG), atau tempel link Google Drive foto."
    )
    .setRequired(false);

  // =========================================================================
  // BAGIAN 3: PRESTASI & JEJAK SISWA (src/data/achievements.ts)
  // =========================================================================
  var pbPrestasi = form
    .addPageBreakItem()
    .setTitle("Data Prestasi & Jejak Siswa")
    .setHelpText(
      "Isi 1 prestasi atau kegiatan per pengiriman (untuk halaman /prestasi)."
    );
  // Setelah Bagian 2 (Staff) selesai, langsung Submit
  pbPrestasi.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  form
    .addMultipleChoiceItem()
    .setTitle("Kategori Prestasi")
    .setChoiceValues([
      "Akademik",
      "Keagamaan & Karakter",
      "Minat & Bakat",
    ])
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Judul Prestasi / Capaian")
    .setHelpText(
      "Contoh: Juara 1 Turnamen Futsal Pelajar Kota Medan / Lulusan PTN"
    )
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Tingkat Capaian")
    .setHelpText(
      "Contoh: Tingkat Sekolah / Kota Medan / Provinsi Sumatera Utara"
    )
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Tahun / Tahun Ajaran")
    .setHelpText("Contoh: 2026 atau 2025/2026")
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Deskripsi Singkat Prestasi (1-2 Kalimat)")
    .setHelpText(
      "Sertakan nama siswa/tim (jika diizinkan tayang) dan ringkasan capaiannya."
    )
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("[UBAH KE FILE UPLOAD] Foto Dokumentasi Prestasi")
    .setHelpText(
      "Unggah foto penyerahan piala/sertifikat atau dokumentasi kegiatan (JPG/PNG)."
    )
    .setRequired(false);

  // =========================================================================
  // BAGIAN 4: EKSTRAKURIKULER RESMI (src/data/extracurriculars.ts)
  // =========================================================================
  var pbEkskul = form
    .addPageBreakItem()
    .setTitle("Pembaruan Jadwal & Pembina Ekstrakurikuler")
    .setHelpText(
      "Gunakan bagian ini untuk mengisi jadwal resmi dan nama pembina asli (menggantikan jadwal sementara di halaman /ekstrakurikuler)."
    );
  // Setelah Bagian 3 (Prestasi) selesai, langsung Submit
  pbEkskul.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  form
    .addMultipleChoiceItem()
    .setTitle("Nama Ekstrakurikuler")
    .setChoiceValues(["Pramuka", "Futsal", "Seni & Tari", "Drama"])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Nama Lengkap Pembina / Pelatih")
    .setHelpText("Contoh: Bapak/Ibu Nama Pembina, S.Pd.")
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Hari & Jam Latihan Resmi")
    .setHelpText("Contoh: Sabtu, 15.00 - 16.30 WIB")
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("[UBAH KE FILE UPLOAD] Foto Kegiatan Ekskul (Opsional)")
    .setHelpText(
      "Unggah jika ada foto terbaru untuk mengganti atau menambah galeri ekskul."
    )
    .setRequired(false);

  // =========================================================================
  // BAGIAN 5: KABAR & KEGIATAN TERBARU (src/data/home.ts)
  // =========================================================================
  var pbKabar = form
    .addPageBreakItem()
    .setTitle("Kabar & Kegiatan Terbaru Sekolah")
    .setHelpText(
      "Untuk mengisi kartu berita di halaman Beranda (/#kabar)."
    );
  // Setelah Bagian 4 (Ekskul) selesai, langsung Submit
  pbKabar.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  form
    .addMultipleChoiceItem()
    .setTitle("Kategori Kabar")
    .setChoiceValues(["Akademik", "Kegiatan Sekolah", "SPMB 2027/2028"])
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Judul Kabar / Kegiatan")
    .setRequired(true);

  form
    .addDateItem()
    .setTitle("Tanggal Kegiatan / Publikasi")
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Ringkasan Singkat (2 Kalimat)")
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("[UBAH KE FILE UPLOAD] Foto Kegiatan")
    .setHelpText("Disarankan foto mendatar (landscape) agar pas di kartu berita.")
    .setRequired(false);

  // =========================================================================
  // BAGIAN 6: TESTIMONI ASLI SISWA / ALUMNI (src/data/achievements.ts)
  // =========================================================================
  var pbTestimoni = form
    .addPageBreakItem()
    .setTitle("Testimoni Asli Siswa atau Alumni")
    .setHelpText(
      "Section 'Kata Siswa & Alumni' di website baru akan ditampilkan setelah ada kutipan asli dari siswa/alumni."
    );
  // Setelah Bagian 5 (Kabar) selesai, langsung Submit
  pbTestimoni.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  form
    .addTextItem()
    .setTitle("Nama Lengkap Siswa / Alumni")
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Kelas atau Angkatan Lulus")
    .setHelpText("Contoh: Siswa Kelas XII IPA atau Alumni Angkatan 2025")
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Kutipan Pengalaman Bersekolah di SMAS Mamiyai (2-3 Kalimat)")
    .setHelpText(
      "Ceritakan suasana belajar, kedekatan dengan guru, ekskul, atau persiapan ujian secara jujur dan natural."
    )
    .setRequired(true);

  // =========================================================================
  // BAGIAN 7: KONFIRMASI DETAIL SPMB & PROFIL (src/data/home.ts & site.ts)
  // =========================================================================
  var pbSpmb = form
    .addPageBreakItem()
    .setTitle("Konfirmasi Detail SPMB 2027/2028 & Profil Sekolah")
    .setHelpText(
      "Cukup diisi 1 kali oleh panitia SPMB / Tata Usaha untuk melengkapi informasi persyaratan di halaman Beranda."
    );
  // Setelah Bagian 6 (Testimoni) selesai, langsung Submit
  pbSpmb.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  form
    .addTextItem()
    .setTitle("Nomor WhatsApp Utama Panitia SPMB")
    .setHelpText(
      "Saat ini ada 2 nomor berbeda: 0882-0153-87274 (Ibu Julistati) dan 0852-6294-2460 (di brosur). Mohon tuliskan nomor resmi yang ingin dipakai di website."
    )
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Rincian Syarat Berkas Pendaftaran SPMB 2027/2028")
    .setHelpText(
      "Tuliskan jumlah lembar fotokopi Ijazah/SKL, KK, Akta Kelahiran, ukuran & jumlah pas foto, serta berkas tambahan jika ada."
    )
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle("Revisi / Persetujuan Kutipan Sambutan Kepala Sekolah (Opsional)")
    .setHelpText(
      "Kosongkan jika kutipan saat ini di website sudah sesuai, atau tulis teks revisinya di sini."
    )
    .setRequired(false);

  form
    .addTextItem()
    .setTitle("Link Formulir Pendaftaran Online SPMB (Jika Ada)")
    .setHelpText(
      "Kosongkan jika pendaftaran sepenuhnya dilakukan offline di sekolah."
    )
    .setRequired(false);

  // =========================================================================
  // HUBUNGKAN CABANG HALAMAN 1 -> SETIAP BAGIAN
  // =========================================================================
  jenisDataItem.setChoices([
    jenisDataItem.createChoice(
      "Data Pimpinan, Dewan Guru & Staf Tata Usaha",
      pbStaff
    ),
    jenisDataItem.createChoice("Data Prestasi & Jejak Siswa", pbPrestasi),
    jenisDataItem.createChoice(
      "Jadwal & Pembina Ekstrakurikuler Resmi",
      pbEkskul
    ),
    jenisDataItem.createChoice("Kabar & Kegiatan Terbaru Sekolah", pbKabar),
    jenisDataItem.createChoice("Testimoni Asli Siswa / Alumni", pbTestimoni),
    jenisDataItem.createChoice(
      "Konfirmasi Detail SPMB 2027/2028 & Profil Sekolah",
      pbSpmb
    ),
  ]);

  // =========================================================================
  // OTOMATIS BUAT & HUBUNGKAN GOOGLE SHEET DATABASE
  // =========================================================================
  var ss = SpreadsheetApp.create(
    "Database Konten Website SMAS Mamiyai Al Ittihadiyah"
  );
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log("====================================================");
  Logger.log("BERHASIL! Google Form & Google Sheet sudah dibuat:");
  Logger.log("1. Link EDIT Form (untuk ubah kolom foto ke File Upload):");
  Logger.log(form.getEditUrl());
  Logger.log("");
  Logger.log("2. Link SHARE Form (kirim ke pihak sekolah via WhatsApp):");
  Logger.log(form.getPublishedUrl());
  Logger.log("");
  Logger.log("3. Link Google Sheet Database Jawaban:");
  Logger.log(ss.getUrl());
  Logger.log("====================================================");
}
