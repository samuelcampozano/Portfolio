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
  metadataBase: new URL("https://portfolio-seven-jade-tg9cqnc8rj.vercel.app"),
  title: "Samuel S. Campozano López | AI Engineer • Blockchain Developer • Software Architect",
  description:
    "Portfolio of Samuel S. Campozano López — 2nd Place Banco Guayaquil HackIAthon 2026. Building auditable Agentic AI (Microsoft Foundry / Azure OpenAI), Web3 protocols (Sui/Move, Walrus, Solana, Arbitrum Stylus), enterprise Go ERPs, and industrial IoT libraries.",
  keywords: [
    "Samuel Campozano",
    "AI Engineer",
    "Blockchain Developer",
    "Software Architect",
    "Agentic AI",
    "Microsoft Foundry",
    "Sui Move",
    "Walrus",
    "Solana",
    "Arbitrum Stylus",
    "Go Developer",
    "Industrial IoT",
    "Modbus TCP",
    "WebMCP",
    "Ecuador",
  ],
  authors: [{ name: "Samuel S. Campozano López" }],
  openGraph: {
    title: "Samuel S. Campozano López | AI Engineer & Blockchain Developer",
    description:
      "2nd Place HackIAthon 2026 • Agentic AI, Sui/Move, Walrus, Solana, Rust WASM, Go & Industrial IoT.",
    url: "https://portfolio-seven-jade-tg9cqnc8rj.vercel.app/",
    siteName: "Samuel Campozano Portfolio",
    locale: "en_US",
    type: "website",
    images: [{ url: "/profile.jpg", width: 900, height: 900, alt: "Samuel S. Campozano López" }],
  },
  twitter: {
    card: "summary",
    title: "Samuel S. Campozano López | AI Engineer & Blockchain Developer",
    description:
      "2nd Place HackIAthon 2026 • Agentic AI, Sui/Move, Walrus, Solana, Go & Industrial IoT.",
    images: ["/profile.jpg"],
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
