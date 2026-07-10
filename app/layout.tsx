import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppButton";

// Fraunces (display) & Inter (body) are loaded via CSS `@import` in
// globals.css so the production build never depends on a build-time fetch
// to Google Fonts. They're exposed as --font-fraunces / --font-inter, which
// tailwind.config.ts maps to font-display / font-body.

export const metadata: Metadata = {
  title: "Brand Bird Agency — Nest. Hatch. Fly.",
  description:
    "Where brands take flight. Strategic digital marketing that transforms potential into powerful presence.",
  openGraph: {
    title: "Brand Bird Agency — Nest. Hatch. Fly.",
    description:
      "Where brands take flight. Strategic digital marketing that transforms potential into powerful presence.",
    type: "website",
    locale: "en_US",
    siteName: "Brand Bird",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Bird Agency — Nest. Hatch. Fly.",
    description:
      "Where brands take flight. Strategic digital marketing that transforms potential into powerful presence.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
