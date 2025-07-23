import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "@/components/layoutwrapper";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Douzxy – Modern Web Portfolio by a Young Developer",
  description:
    "Douzxy is the personal portfolio of Edo Priyatna, a web developer focused on modern technologies like Next.js, Tailwind CSS, and Laravel.",
  keywords: [
    "Douzxy",
    "Edo Priyatna",
    "Web Developer",
    "Frontend Developer",
    "Fullstack Developer",
    "Next.js Portfolio",
    "Tailwind Developer",
    "Laravel Developer",
  ],
  authors: [{ name: "Edo Priyatna", url: "https://edopriyatna.vercel.app/" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Douzxy – Modern Web Portfolio by a Young Developer",
    description:
      "Explore the personal portfolio of Douzxy (Edo Priyatna) showcasing creative web development projects and modern UI work.",
    url: "https://edopriyatna.vercel.app/",
    siteName: "Douzxy",
    type: "website",
  },
  alternates: { canonical: "https://edopriyatna.vercel.app/" },
  metadataBase: new URL("https://edopriyatna.vercel.app/"),
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <meta name="google" content="notranslate" />

        <link rel="icon" href="/favicon.ico" />

        <link
          rel="preconnect"
          href="https://edopriyatna.vercel.app"
          crossOrigin=""
        />
        <link rel="preconnect" href="https://vercel.live" crossOrigin="" />

        <link rel="preload" as="image" href="/hero.jpg" />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('DOMContentLoaded', () => {
                const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
                links.forEach(link => {
                  link.media = 'print';
                  link.onload = () => (link.media = 'all');
                });
              });
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Edo Priyatna",
              alternateName: "Douzxy",
              jobTitle: "Web Developer",
              url: "https://edopriyatna.vercel.app/",
              sameAs: [
                "https://github.com/Douzxy",
                "https://wa.me/6285718670690",
                "https://instagram.com/edopriyatnaa",
              ],
              worksFor: { "@type": "Organization", name: "Douzxy" },
            }),
          }}
        />
      </head>
      <body className="antialiased bg-[var(--background)] text-[var(--secondary)] font-sans">
        <LayoutWrapper>
          {children}
          <Analytics />
          <SpeedInsights />
        </LayoutWrapper>
      </body>
    </html>
  );
}
