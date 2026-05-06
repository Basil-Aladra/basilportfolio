import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingHub } from "@/components/ui/FloatingHub";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LayoutShell } from "@/components/ui/LayoutShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Designer & Developer",
  description: "Modern portfolio website showcasing design and development work.",
  openGraph: {
    title: "Portfolio | Designer & Developer",
    description: "Modern portfolio website showcasing design and development work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col pt-20">
        <LayoutShell>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <FloatingHub />
          <CustomCursor />
        </LayoutShell>
      </body>
    </html>
  );
}
