import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import "./references.css";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/lib/i18n";
import Footer from "@/components/Footer";
import ThemeAtmosphere from "@/components/ThemeAtmosphere";
import RecruiterAnalytics from "@/components/RecruiterAnalytics";

const siteUrl = "https://lu-dev-portfolio.vercel.app";
const siteTitle = "Portfolio Digital";
const siteDescription =
  "Lucas Montenegro, Desarrollador Full Stack especialista en Diseño UX/UI";
const siteOrigin = new URL(siteUrl);
const socialImagePath = "/og-image-20260807.png";
const socialImage = new URL(socialImagePath, siteOrigin);
const socialImageUrl = socialImage.toString();
const socialImageAlt = "Vista previa del portfolio de Lucas Montenegro";
const socialImageMetadata = {
  url: socialImage,
  width: 1200,
  height: 630,
  alt: socialImageAlt,
  type: "image/png"
} as const;

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Portfolio Digital",
  description: siteDescription,
  alternates: {
    canonical: siteUrl
  },
  icons: {
    icon: "/favicon.ico?v=2",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
    images: [socialImageMetadata]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: socialImageUrl,
        alt: socialImageAlt
      }
    ]
  },
  other: {
    "og:image:secure_url": socialImageUrl,
    "og:image:type": socialImageMetadata.type,
    "og:image:width": socialImageMetadata.width.toString(),
    "og:image:height": socialImageMetadata.height.toString(),
    "og:image:alt": socialImageAlt
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-cyber-ink text-white">
        <LanguageProvider>
          <div className="relative min-h-screen bg-cyber-gradient">
            <div className="noise" />
            <ThemeAtmosphere />
            <Navbar />
            <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 pt-8">
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
        <RecruiterAnalytics />
        <Analytics route={null} />
      </body>
    </html>
  );
}
