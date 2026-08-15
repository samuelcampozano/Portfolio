import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Samuel S. Campozano López | Lead Software Engineer • Architect • AI & Blockchain",
  description: "Portfolio of Samuel S. Campozano López: Lead Software Engineer, Software Architect, and AI & Blockchain Specialist (Sui Move, Arbitrum Stylus, Go, Python, React).",
  keywords: ["Samuel Campozano", "Software Architect", "Lead Software Engineer", "Sui Blockchain", "Move", "Artificial Intelligence", "MLOps", "Go Developer", "Ecuador"],
  authors: [{ name: "Samuel S. Campozano López" }],
  openGraph: {
    title: "Samuel S. Campozano López | Lead Software Engineer & Architect",
    description: "Lead Software Engineer • Software Architect • AI & Blockchain Specialist",
    url: "https://portfolio-seven-jade-tg9cqnc8rj.vercel.app/",
    siteName: "Samuel Campozano Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-navy-950 text-slate-100 selection:bg-sui-blue selection:text-navy-950 min-h-screen`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
