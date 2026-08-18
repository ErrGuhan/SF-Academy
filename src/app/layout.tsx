import type { Metadata } from "next";
import { Playfair_Display, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AudioProvider } from "@/components/providers/AudioProvider";

const playfair = Playfair_Display({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SF Academy of Excellence | Shaping Future Leaders · Pondicherry",
  description:
    "SF Academy of Excellence (SFAE) in Pondicherry empowers young learners through innovative learning, strong academic discipline, multilingual training, and holistic development. Admissions Open for 2026–2027.",
  keywords: [
    "SF Academy of Excellence",
    "SFAE",
    "Pondicherry School",
    "Shaping Future Leaders",
    "Higher Secondary Science Group A",
    "Technology Computing Group B",
    "Commerce Business Group C",
    "Foundation Schooling",
    "SSLC CBSE Pondicherry",
    "Multilingual French Lab Pondicherry",
    "Admissions 2026-27 Pondicherry"
  ],
  authors: [{ name: "SF Academy of Excellence" }],
  openGraph: {
    title: "SF Academy of Excellence | Shaping Future Leaders",
    description:
      "SF Academy of Excellence – Shaping Future Leaders through innovative learning and holistic development in Pondicherry.",
    siteName: "SFAE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#FAF9F5] text-[#083344] min-h-screen selection:bg-[#B48222] selection:text-white">
        <AudioProvider>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
