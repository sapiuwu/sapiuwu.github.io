import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/provider";
import { defaultLocale } from "@/lib/i18n/config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "EOS Antivirus — Antivirus lokal & password manager untuk bisnis Indonesia",
    template: "%s · EOS Antivirus",
  },
  description: SITE.tagline.id,
  applicationName: SITE.name,
  keywords: [
    "antivirus Indonesia",
    "antivirus lokal",
    "password manager",
    "UU PDP",
    "offline antivirus",
    "YARA",
    "malware",
    "UMKM",
  ],
  authors: [{ name: "EOS" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE.url,
    siteName: SITE.name,
    title: "EOS Antivirus — Antivirus lokal & password manager",
    description: SITE.tagline.id,
  },
  twitter: {
    card: "summary_large_image",
    title: "EOS Antivirus",
    description: SITE.tagline.id,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a61f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <I18nProvider initialLocale={defaultLocale}>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
