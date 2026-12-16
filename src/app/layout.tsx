import type { Metadata, Viewport } from "next";
import { Nunito, Shantell_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { ClipDefs } from "@/components/Shape";
import { DICT } from "@/lib/i18n";
import { BOOT_SCRIPT } from "@/lib/prefs";
import { CONTACTS, SITE_URL } from "@/lib/site";
import "./globals.css";

// cyrillic-ext нужен для Ә Ғ Қ Ң Ө Ұ Ү Һ
const nunito = Nunito({ subsets: ["cyrillic", "cyrillic-ext", "latin"], variable: "--font-nunito", display: "swap" });
const shantell = Shantell_Sans({ subsets: ["cyrillic", "cyrillic-ext", "latin"], variable: "--font-shantell", display: "swap" });

const { title, description } = DICT.kk.meta;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title,
  description,
  applicationName: "Кенгуренок-А",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Кенгуренок-А",
    title,
    description,
    locale: "kk_KZ",
    alternateLocale: "ru_RU",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "only light",
  themeColor: "#FFF1DB",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: "Кенгуренок-А",
  legalName: "ТОО «Кенгуренок-А»",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.png`,
  telephone: "+77083035009",
  address: {
    "@type": "PostalAddress",
    addressCountry: "KZ",
    addressLocality: "Алматы",
    streetAddress: "Наурызбайский район, микрорайон Калкаман-2, ул. Сеитметова, 87",
  },
  sameAs: [CONTACTS.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="kk"
      data-scroll-behavior="smooth"
      className={`${nunito.variable} ${shantell.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ClipDefs />
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
