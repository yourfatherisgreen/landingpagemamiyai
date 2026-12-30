import staffMembers from "./staff-members.json";

export type StaffTabId = "pimpinan" | "guru" | "tu";

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  focus?: string;
  initials: string;
  photoSrc?: string; // Contoh: "/images/staff/kepala-sekolah.jpg"
  group: StaffTabId;
}

export const staffData = {
  header: {
    title: "Pimpinan & Tenaga Pendidik",
    subtitle:
      "Mengenal kepala sekolah, guru, dan staf yang mendampingi keseharian belajar siswa di SMAS Mamiyai Al Ittihadiyah Medan.",
    breadcrumbLabel: "Pimpinan & Tenaga Pendidik",
  },
  intro: {
    headline: "Pendidik yang Hadir Mengenal Setiap Siswa",
    body: "Di balik kelas yang tertib, ada guru-guru yang hadir setiap hari mengenal kebiasaan belajar dan karakter tiap siswanya. Pendidik di SMAS Mamiyai Al Ittihadiyah bertugas mengajar mata pelajaran sesuai bidangnya sekaligus menjadi tempat siswa bertanya dan berkonsultasi. Komunikasi yang terbuka antara guru, wali kelas, dan orang tua membantu siswa tetap berada di jalur yang baik hingga lulus.",
  },
  tabs: [
    { id: "pimpinan" as StaffTabId, label: "Pimpinan Sekolah" },
    { id: "guru" as StaffTabId, label: "Dewan Guru" },
    { id: "tu" as StaffTabId, label: "Staf Tata Usaha" },
  ],
  directory: {
    headline: "Direktori Pimpinan & Dewan Guru",
    subheadline:
      "Jajaran pimpinan, guru mata pelajaran, serta staf administrasi yang melayani kebutuhan siswa dan orang tua.",
    emptyMessages: {
      guru: "Daftar nama lengkap Dewan Guru beserta mata pelajaran yang diampu sedang dalam tahap pemutakhiran data resmi dari pihak sekolah.",
      tu: "Daftar nama Staf Tata Usaha dan layanan administrasi sedang dalam tahap pemutakhiran data resmi dari pihak sekolah.",
    },
    members: staffMembers as StaffMember[],
  },
  orgChart: {
    headline: "Bagan Struktur Organisasi Sekolah",
    subheadline:
      "Berikut alur koordinasi antara pimpinan sekolah, dewan guru, wali kelas, dan staf tata usaha di SMAS Mamiyai Al Ittihadiyah Medan.",
    foundation: "Yayasan / Pengurus Al Ittihadiyah",
    committee: "Komite Sekolah",
    principal: {
      role: "Kepala Sekolah",
      name: "Julistati, S.Pd.",
    },
    headAdmin: "Kepala Tata Usaha",
    vicePrincipals: [
      "Wakasek Kurikulum",
      "Wakasek Kesiswaan",
      "Wakasek Sarana / Humas",
    ],
    teachersGroup: "Dewan Guru, Wali Kelas, Guru BK & Pembina Ekstrakurikuler",
    studentsGroup: "Peserta Didik / OSIS SMAS Mamiyai Al Ittihadiyah",
  },
} as const;
