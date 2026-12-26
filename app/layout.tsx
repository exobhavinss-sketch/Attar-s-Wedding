import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
});

function getMetadataBase(): URL {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
  return new URL(siteUrl);
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "Md Gaus & Khatija — Wedding Invitation",
  description:
    "Together with our families, we invite you to our wedding on Friday, 25 December 2026 (Nikah: 5:00 PM – 6:00 PM).",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Md Gaus & Khatija — Wedding Invitation",
    description:
      "Together with our families, we invite you to our wedding on Friday, 25 December 2026 (Nikah: 5:00 PM – 6:00 PM).",
    images: [
      {
        url: "/brand/share-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Md Gaus & Khatija — Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Gaus & Khatija — Wedding Invitation",
    description:
      "Together with our families, we invite you to our wedding on Friday, 25 December 2026 (Nikah: 5:00 PM – 6:00 PM).",
    images: ["/brand/share-image-1200x630.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#E8DCC8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable} ${amiri.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-beige text-ink font-serif selection:bg-gold/30 selection:text-ink overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
