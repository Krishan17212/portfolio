import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import type { ReactNode } from "react";
import AuroraBackground from "@/components/AuroraBackground";
import CommandPalette from "@/components/CommandPalette";
import Navbar from "@/components/Navbar";
import { PROFILE } from "@/data/portfolio";
import Providers from "./providers";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} · ${PROFILE.role}`,
  description: PROFILE.short,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ff" },
    { media: "(prefers-color-scheme: dark)", color: "#06071a" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sora.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <AuroraBackground />
          <Navbar />
          {children}
          <CommandPalette />
        </Providers>
      </body>
    </html>
  );
}
