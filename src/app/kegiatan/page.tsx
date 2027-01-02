import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/layout/PageHeaderBanner";
import { ReusableSpmbBanner } from "@/components/layout/ReusableSpmbBanner";
import { KegiatanDirectorySection } from "@/components/sections/kegiatan/KegiatanDirectorySection";

export const metadata: Metadata = {
  title: "Kabar & Kegiatan",
  description:
    "Dokumentasi foto dan video kegiatan akademik, pembinaan ibadah, ekstrakurikuler, dan agenda SMAS Mamiyai Al Ittihadiyah Medan.",
};

export default function KegiatanPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Kabar & Kegiatan"
        title="Kabar & Kegiatan Sekolah"
        subtitle="Dokumentasi aktivitas harian, pembinaan akademik, ibadah, dan agenda siswa di lingkungan SMAS Mamiyai Al Ittihadiyah Medan."
      />
      <KegiatanDirectorySection />
      <ReusableSpmbBanner />
    </>
  );
}
