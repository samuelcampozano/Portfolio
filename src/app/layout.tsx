import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Samuel S. Campozano Lopez | Data Science & Blockchain Developer",
  description: "Professional portfolio of Samuel S. Campozano Lopez, a Data Scientist and Blockchain Developer specializing in Web3 and Intelligent Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-navy-900 text-white selection:bg-sui-cyan selection:text-navy-900`}
      >
        {children}
      </body>
    </html>
  );
}
