import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ctyolo/navbar";
import { Footer } from "@/components/ctyolo/footer";
import { Banner } from "@/components/ctyolo/banner";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CTYOLO — Tests are optional. Confidence is mandatory.",
  description:
    "A manifesto and toolkit for vibecoders who ship.",
  openGraph: {
    title: "CTYOLO — Tests are optional. Confidence is mandatory.",
    description: "A manifesto and toolkit for vibecoders who ship.",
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
        className={`${ibmPlexMono.variable} font-mono antialiased`}
      >
        <Banner />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
