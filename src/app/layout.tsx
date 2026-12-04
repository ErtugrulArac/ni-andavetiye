import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/*
 * Link paylaşıldığında (WhatsApp, Instagram, Telegram...) görünen önizleme.
 * Görsel: app/opengraph-image.jpg (1200x630), açıklaması opengraph-image.alt.txt.
 * Site adresi değişirse SITE'yi güncelleyin; görsel linki buna göre kurulur.
 */
const SITE = "https://iremeren.vercel.app";
const BASLIK = "İrem Esra & Sefa Eren | Nişan Davetiyesi";
const ACIKLAMA =
  "12 Aralık 2026 Cumartesi, saat 16.00'da Oltu'da nişanımıza davetlisiniz. Detaylar için tıklayınız.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: BASLIK,
  description: ACIKLAMA,
  applicationName: "Nişan Davetiyesi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "İrem Esra & Sefa Eren",
    title: BASLIK,
    description: ACIKLAMA,
  },
  twitter: {
    card: "summary_large_image",
    title: BASLIK,
    description: ACIKLAMA,
  },
  // kişisel davetiye: arama motorlarında listelenmesin
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f0ece4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
