import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ctyolo/navbar";
import { Footer } from "@/components/ctyolo/footer";
import { Banner } from "@/components/ctyolo/banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CTYOLO — The Toolkit for Vibecoding CTOs",
  description:
    "Make faster engineering decisions with confidence, urgency, and minimal procedural drag.",
  openGraph: {
    title: "CTYOLO — The Toolkit for Vibecoding CTOs",
    description:
      "Executive-grade vibecoding infrastructure for modern engineering leadership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Banner />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
