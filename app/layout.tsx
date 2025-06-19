import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "@/components/layoutwrapper";

export const metadata: Metadata = {
  title: "Portfolio – Young Web Developer Portfolio",
  description:
    "Explore Portfolio – a modern portfolio website showcasing creative web development projects using Next.js, Laravel, and more.",
  keywords: [
    "Portfolio",
    "Web Developer Portfolio",
    "Next.js Portfolio",
    "Laravel Developer",
    "Frontend Projects",
    "Fullstack Web Developer",
  ],
  authors: [
    {
      name: "Edo Priyatna",
      url: "https://edopriyatna.vercel.app/",
    },
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  openGraph: {
    title: "Portfolio – Young Developer Portfolio",
    description:
      "Check out the best works and projects by Edo Priyatna here. Made with Next.js, Tailwind CSS, and Laravel.",
    url: "https://edopriyatna.vercel.app/",
    siteName: "Portfolio",
    type: "website",
  },
  alternates: {
    canonical: "",
  },
  metadataBase: new URL("https://edopriyatna.vercel.app/"),
  icons: {
    icon: "/favicon.ico",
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
              "@type": "Person",
              name: "Edo Priyatna",
              alternateName: "Douzxy",
              jobTitle: "Fullstack Web Developer",
              url: "https://edopriyatna.vercel.app/",
              sameAs: [
                "https://github.com/Douzxy",
                "https://wa.me/6285718670690",
                "https://instagram.com/edopriyatnaa",
              ],
              worksFor: {
                "@type": "Organization",
                name: "Portfolio",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased bg-[var(--background)] text-[var(--secondary)] font-sans">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
