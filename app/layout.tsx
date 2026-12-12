import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";

// Fonts are self-hosted (not next/font/google) so the site never depends on a
// runtime fetch to fonts.gstatic.com — that fetch times out on some networks/ISPs
// and blocked `npm run dev`/`npm run build` entirely. Both files are variable
// fonts (single file, full weight axis), sourced from the google/fonts repo.
// Unbounded is used for display type instead of Space Grotesk: Space Grotesk has
// no Cyrillic glyphs, and the hero headline needs to render "Рауан Абулханов".
const display = localFont({
  src: "./fonts/Unbounded.ttf",
  variable: "--font-display",
  display: "swap"
});

const body = localFont({
  src: "./fonts/Manrope.ttf",
  variable: "--font-body",
  display: "swap"
});

const SITE_URL = "https://rauan-abulkhanov.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Рауан Абулханов — разработчик сайтов | Rauan Abulkhanov",
  description:
    "Рауан Абулханов (Абулханов Рауан Маратович) — студент и разработчик сайтов из Актау. Портфолио проектов, контакты и YouTube-канал @norwiie.",
  keywords: [
    "Абулханов Рауан",
    "Абулханов Рауан Маратович",
    "Rauan Abulkhanov",
    "Рауан Абулханов",
    "разработчик сайтов",
    "web developer Kazakhstan"
  ],
  authors: [{ name: "Рауан Абулханов" }],
  creator: "Рауан Абулханов",
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
    languages: {
      ru: SITE_URL,
      en: SITE_URL,
      "x-default": SITE_URL
    }
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Рауан Абулханов — разработчик сайтов",
    description:
      "Студент и разработчик сайтов из Актау. Портфолио проектов, контакты и YouTube-канал @norwiie.",
    siteName: "Рауан Абулханов",
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Рауан Абулханов" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Рауан Абулханов — разработчик сайтов",
    description: "Студент и разработчик сайтов из Актау. Портфолио проектов и контакты.",
    images: ["/og-image.svg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Рауан Абулханов",
    alternateName: ["Rauan Abulkhanov", "Абулханов Рауан Маратович"],
    givenName: "Рауан",
    familyName: "Абулханов",
    jobTitle: "Web Developer",
    url: SITE_URL,
    image: `${SITE_URL}/avatar.svg`,
    sameAs: ["https://www.instagram.com/rauan.web", "https://wa.me/77783464653
"]
  };

  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="alternate" hrefLang="ru" href={SITE_URL} />
        <link rel="alternate" hrefLang="en" href={SITE_URL} />
        <link rel="alternate" hrefLang="x-default" href={SITE_URL} />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider>
          <Preloader />
          <SmoothScroll>{children}</SmoothScroll>
          <CustomCursor />
        </LanguageProvider>
      </body>
    </html>
  );
}
