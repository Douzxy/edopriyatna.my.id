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
  title: {
    default: "Edo Priyatna – Fullstack Software Engineer & Systems Administrator | Portfolio",
    template: "%s | Edo Priyatna",
  },
  description:
    "Official portfolio of Edo Priyatna. Fullstack Software Engineer & Systems Administrator specializing in production web applications, business systems, and Linux cloud infrastructure.",
  keywords: [
    "Edo Priyatna",
    "Edo Priyatna Portfolio",
    "edopriyatna",
    "edopriyatna.my.id",
    "Edo Priyatna Web Developer",
    "Edo Priyatna Software Engineer",
    "Edo Priyatna Systems Administrator",
    "Edo Priyatna Instagram @edopriyatnaa",
    "Edo Priyatna Student One",
    "Edo Priyatna Tangerang Selatan",
    "Douzxy",
    "Web Developer Indonesia",
    "Fullstack Engineer Indonesia",
    "Laravel Developer",
    "Next.js Developer",
    "Linux Systems Administrator",
  ],
  authors: [
    {
      name: "Edo Priyatna",
      url: "https://edopriyatna.my.id/",
    },
  ],
  creator: "Edo Priyatna",
  publisher: "Edo Priyatna",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Edo Priyatna – Fullstack Software Engineer & Systems Administrator | Portfolio",
    description:
      "Official portfolio of Edo Priyatna. Production web applications, scalable business systems, and Linux cloud infrastructure.",
    url: "https://edopriyatna.my.id/",
    siteName: "Edo Priyatna Portfolio",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "profile",
    images: [
      {
        url: "/images/edo-priyatna.jpg",
        width: 800,
        height: 800,
        alt: "Edo Priyatna - Fullstack Software Engineer & Systems Administrator",
      },
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Edo Priyatna Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edo Priyatna – Fullstack Software Engineer & Systems Administrator",
    description:
      "Official portfolio of Edo Priyatna. Production-ready web systems, scalable backend architectures, and Linux cloud infrastructure.",
    creator: "@edopriyatnaa",
    images: ["/images/edo-priyatna.jpg"],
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
                  "@id": "https://edopriyatna.my.id/#person",
                  name: "Edo Priyatna",
                  alternateName: ["Douzxy", "Edo Priyatnaa"],
                  jobTitle: "Fullstack Software Engineer & Systems Administrator",
                  description:
                    "Fullstack Software Engineer & Systems Administrator specializing in production web applications, business systems, and Linux cloud infrastructure.",
                  url: "https://edopriyatna.my.id/",
                  image: {
                    "@type": "ImageObject",
                    "@id": "https://edopriyatna.my.id/#image",
                    url: "https://edopriyatna.my.id/images/edo-priyatna.jpg",
                    caption: "Edo Priyatna",
                  },
                  sameAs: [
                    "https://instagram.com/edopriyatnaa",
                    "https://id.linkedin.com/in/edopriyatna/en",
                    "https://id.linkedin.com/in/edopriyatna",
                    "https://github.com/Douzxy",
                    "https://wa.me/6285718670690",
                  ],
                  alumniOf: {
                    "@type": "EducationalOrganization",
                    name: "Universitas Pamulang",
                  },
                  worksFor: {
                    "@type": "Organization",
                    name: "Student One Islamic School",
                    url: "https://studentoneislamicschool.sch.id/",
                  },
                  knowsAbout: [
                    "Fullstack Software Engineering",
                    "Web Application Development",
                    "Systems Administration",
                    "Linux Cloud Infrastructure",
                    "Laravel",
                    "PHP",
                    "Next.js",
                    "React",
                    "TypeScript",
                    "PostgreSQL",
                    "MySQL",
                    "Nginx",
                    "Docker",
                    "Business Systems",
                    "HRIS Architecture",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://edopriyatna.my.id/#website",
                  name: "Edo Priyatna Portfolio",
                  alternateName: "Edo Priyatna",
                  url: "https://edopriyatna.my.id/",
                  description:
                    "Official Portfolio of Edo Priyatna – Fullstack Software Engineer & Systems Administrator",
                  inLanguage: ["id-ID", "en-US"],
                  publisher: {
                    "@id": "https://edopriyatna.my.id/#person",
                  },
                },
                {
                  "@type": "ProfilePage",
                  "@id": "https://edopriyatna.my.id/#webpage",
                  url: "https://edopriyatna.my.id/",
                  name: "Edo Priyatna – Fullstack Software Engineer & Systems Administrator | Portfolio",
                  mainEntity: {
                    "@id": "https://edopriyatna.my.id/#person",
                  },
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
