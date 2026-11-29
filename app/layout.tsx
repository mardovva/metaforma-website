import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/data/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const jakarta = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-latin.woff2",
      style: "normal",
      weight: "200 800",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.slogan}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "konsultan perencanaan",
    "konsultan rekayasa teknik",
    "konsultan lingkungan",
    "pengembangan wilayah",
    "konsultan Bandung",
    "PT Metaforma Consultants",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: site.name,
    title: `${site.name} — ${site.slogan}`,
    description: site.description,
    url: "/",
    images: [
      {
        url: "/images/hero/main.webp",
        width: 1672,
        height: 941,
        alt: "PT Metaforma Consultants — jembatan dan kota yang terencana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.slogan}`,
    description: site.description,
    images: ["/images/hero/main.webp"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0141ff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  slogan: site.slogan,
  url: site.url,
  logo: `${site.url}/images/logo/logo-horizontal.png`,
  email: site.contact.email,
  telephone: "+6281214086973",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ruko Madani Regency, Jl. Cijambe No. 12, Pasir Endah, Ujungberung",
    addressLocality: "Kota Bandung",
    postalCode: "40619",
    addressCountry: "ID",
  },
  sameAs: [site.contact.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={jakarta.variable}>
      <body className="min-h-screen bg-white antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="konten">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
