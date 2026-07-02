import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { company } from "@/lib/company";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "Chimirri Transportes | Transporte Escolar e de Eventos em São Carlos",
    template: "%s | Chimirri Transportes",
  },
  description:
    "Transporte escolar e de eventos em São Carlos - SP com segurança, pontualidade e cuidado com cada família.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: company.siteUrl,
    siteName: company.name,
    title: "Chimirri Transportes | Transporte Escolar e de Eventos",
    description:
      "Transporte escolar e de eventos em São Carlos - SP com segurança e pontualidade.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: company.name }],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chimirri Transportes",
    description: "Transporte escolar e de eventos em São Carlos - SP.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
  icons: { icon: "/logo-chimirri.png", apple: "/logo-chimirri.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
