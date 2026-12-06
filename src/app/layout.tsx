import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Amiri, Manrope } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | Livros islâmicos gratuitos`, template: `%s | ${siteConfig.shortName}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["livros islâmicos em português", "biblioteca islâmica", "Alcorão em português", "Hadith", "Islã", "livros islâmicos PDF"],
  authors: [{ name: siteConfig.developer }],
  creator: siteConfig.developer,
  publisher: siteConfig.sponsor,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [{ url: `${siteConfig.url}/hero-library.svg`, width: 1600, height: 720, alt: siteConfig.name }],
  },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.description, images: [`${siteConfig.url}/hero-library.svg`] },
  icons: { icon: "/library-logo.svg" },
};

export const viewport: Viewport = { themeColor: "#101B4C", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.nameAr,
    url: siteConfig.url,
    logo: `${siteConfig.url}/library-logo.svg`,
    sponsor: { "@type": "Organization", name: "WAMY Brasil", url: "https://wamybr.org/pt/about" },
  };
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${amiri.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#conteudo" className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-navy px-4 py-2 font-bold text-white transition focus:translate-y-0">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo" className="flex-1">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
