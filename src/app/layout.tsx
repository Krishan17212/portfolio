import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import AuroraBackground from "@/components/AuroraBackground";
import BackToTop from "@/components/BackToTop";
import CommandPalette from "@/components/CommandPalette";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import { LINKS, PROFILE } from "@/data/portfolio";
import Providers from "./providers";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

const title = `${PROFILE.name} · ${PROFILE.role}`;
const description =
  "JavaScript developer and Senior HubSpot CMS Specialist with 5+ years building pixel-perfect websites, React and Next.js apps, HubSpot themes, portals and integrations.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title,
  description,
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  keywords: [
    "Krishan Kumar",
    "JavaScript developer",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "HubSpot CMS developer",
    "HubSpot developer",
    "Node.js",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: PROFILE.name,
  },
  twitter: { card: "summary_large_image", title, description },
};

// Person schema so search engines know who the site is about
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.siteUrl,
  sameAs: [LINKS.github, LINKS.linkedin],
  knowsAbout: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "HubSpot CMS"],
  worksFor: { "@type": "Organization", name: "OneMetric" },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          {/* Skip link, shows on keyboard focus */}
          <a
            href="#top"
            className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:px-5 focus:py-2.5"
          >
            Skip to content
          </a>
          <AuroraBackground />
          <ScrollProgress />
          <Navbar />
          {children}
          <BackToTop />
          <CommandPalette />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
