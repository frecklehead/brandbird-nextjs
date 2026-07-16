import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppButton";
import { ThreeDBackground } from "@/components/ThreeDBackground";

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
    <html lang="en" className="light">
      <body className="antialiased bg-white text-black relative selection:bg-red/20 selection:text-red">
        <ThreeDBackground />
        <div className="relative z-10">
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloating />
        </div>
      </body>
    </html>
  );
}
