import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navbar from "@/app/components/ui/Navbar";
import SmoothScroll from "@/app/providers/SmoothScroll";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Mayank Daryani | AI Engineer",
  description: "AI Engineer | RAG & LLM Developer | Full-Stack Builder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased selection:bg-neon-purple selection:text-white bg-background text-foreground`}>
        <SmoothScroll>
          <Navbar />
          <main className="relative w-full">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
