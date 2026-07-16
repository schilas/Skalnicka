import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/chata/Navbar";
import { Footer } from "@/components/chata/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chataskalnicka.sk"),
  title: {
    template: "%s | Chata Skalnička Orava",
    default: "Chata Skalnička – Drevená chata na Orave pri Nižnej pre 9 osôb",
  },
  description:
    "Útulná drevená chata Skalnička v Studenej doline pri obci Nižná na Orave. Kapacita až 9 osôb, krb, veľká záhrada s detským ihriskom 1 500 m², slnečná terasa a výlety v Roháčoch na dosah.",
  keywords: [
    "chata skalnicka",
    "chata na orave",
    "ubytovanie orava",
    "drevena chata nizna",
    "chata studena dolina",
    "ubytovanie rohace",
    "chata s krbom",
    "chata pre rodiny orava",
  ],
  authors: [{ name: "Chata Skalnička" }],
  creator: "Chata Skalnička",
  openGraph: {
    type: "website",
    locale: "sk_SK",
    url: "https://chataskalnicka.sk",
    title: "Chata Skalnička – Drevená chata na Orave pri Nižnej pre 9 osôb",
    description:
      "Útulná drevená chata Skalnička v Studenej doline pri obci Nižná na Orave. Kapacita až 9 osôb, krb, veľká záhrada s detským ihriskom a výlety v Roháčoch.",
    siteName: "Chata Skalnička",
    images: [
      {
        url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Chata Skalnička - Útulná drevená chata na Orave",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chata Skalnička – Drevená chata na Orave pri Nižnej pre 9 osôb",
    description:
      "Útulné ubytovanie v drevenej chate s krbom pre 9 osôb v Studenej doline pri obci Nižná na Orave.",
    images: ["https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sk"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-amber-500 selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
