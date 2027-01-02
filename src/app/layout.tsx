import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopUtilityBar } from "@/components/layout/TopUtilityBar";
import { siteConfig } from "@/data/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://smasmamiyaialittihadiyah.sch.id");

const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "SMAS Mamiyai Al Ittihadiyah Medan - SPMB T.A. 2027/2028 Dibuka",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | SPMB T.A. 2027/2028`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Website resmi SMAS Mamiyai Al Ittihadiyah Medan di Jl. Bromo No. 25, Kec. Medan Area. Informasi profil sekolah, ekstrakurikuler, pendidik, prestasi siswa, dan pendaftaran SPMB T.A. 2027/2028.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | SPMB T.A. 2027/2028`,
    description:
      "Sekolah Menengah Atas Islami di Jl. Bromo No. 25, Medan Area. Pendaftaran Siswa Baru T.A. 2027/2028 dibuka.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | SPMB T.A. 2027/2028`,
    description:
      "Sekolah Menengah Atas Islami di Jl. Bromo No. 25, Medan Area. Pendaftaran Siswa Baru T.A. 2027/2028 dibuka.",
    images: [ogImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Langsung ke konten utama
        </a>
        <TopUtilityBar />
        <SiteHeader />
        <main id="konten-utama" className="min-w-0 flex-1 overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
