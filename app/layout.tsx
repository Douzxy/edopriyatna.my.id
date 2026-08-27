import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/layoutwrapper";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Douzxy – Modern Web Developer, UI/UX Designer & Fullstack Engineer",
  description:
    "Portfolio of Edo Priyatna (Douzxy). Professional Web Developer & UI/UX Designer specialized in Laravel, React, Next.js, and API Integration. Building high-performance digital products for clients in Jakarta, Indonesia, and Worldwide.",
  keywords: [
    "Douzxy",
    "Edo Priyatna",
    "Web Developer Indonesia",
    "Fullstack Engineer",
    "UI/UX Designer Jakarta",
    "Laravel Developer",
    "React Developer",
    "Next.js Expert",
    "Jasa Pembuatan Website",
    "Frontend Developer",
    "IT Freelancer Indonesia",
    "Sistem Manajemen Sekolah",
  ],
  authors: [
    {
      name: "Edo Priyatna",
      url: "https://edopriyatna.my.id/",
    },
  ],
  creator: "Edo Priyatna",
  publisher: "Douzxy",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  openGraph: {
    title: "Douzxy – Modern Web Developer & Fullstack Engineer",
    description:
      "Explore the portfolio of Edo Priyatna (Douzxy). Expert in building scalable web applications with Laravel, React, and Next.js.",
    url: "https://edopriyatna.my.id/",
    siteName: "Douzxy",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Ensure you have an og-image.jpg in your public folder
        width: 1200,
        height: 630,
        alt: "Douzxy Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Douzxy – Fullstack Engineer & UI/UX Designer",
    description:
      "Turn your ideas into reality with Edo Priyatna. Web Development, API Integration, and Custom Systems.",
    creator: "@Douzxy", // Update if you have a specific Twitter handle
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://edopriyatna.my.id/",
  },
  metadataBase: new URL("https://edopriyatna.my.id/"),
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "CKT51o5vHuo0URA_gXfbbk_VbArGcTWlHyNT3DhqsGM",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Edo Priyatna",
                  alternateName: "Douzxy",
                  jobTitle: "Fullstack Engineer & UI/UX Designer",
                  url: "https://edopriyatna.my.id/",
                  image: "https://edopriyatna.my.id/profile.jpg", // Ensure you have a profile image
                  sameAs: [
                    "https://github.com/Douzxy",
                    "https://wa.me/6289612264122",
                    "https://instagram.com/edopriyatnaa",
                    "https://linkedin.com/in/edopriyatna", // Add LinkedIn if available
                  ],
                  worksFor: {
                    "@type": "Organization",
                    name: "Douzxy Creative",
                  },
                  knowsAbout: [
                    "Web Development",
                    "UI/UX Design",
                    "Laravel",
                    "React",
                    "Next.js",
                    "System Architecture",
                  ],
                },
                {
                  "@type": "WebSite",
                  name: "Douzxy Portfolio",
                  url: "https://edopriyatna.my.id/",
                  description:
                    "Professional Portfolio of Edo Priyatna (Douzxy) - Web Developer & UI/UX Designer",
                  publisher: {
                    "@type": "Person",
                    name: "Edo Priyatna",
                  },
                },
                {
                  "@type": "Service",
                  name: "Web Development Services",
                  provider: {
                    "@type": "Person",
                    name: "Edo Priyatna",
                  },
                  description:
                    "Custom web development using Laravel, React, and Next.js.",
                  areaServed: "Global",
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)] font-sans transition-colors duration-300`}
        suppressHydrationWarning
      >
        <LayoutWrapper>
          {children}
          <Analytics />
          <SpeedInsights />
        </LayoutWrapper>
      </body>
    </html>
  );
}
