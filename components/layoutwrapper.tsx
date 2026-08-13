"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import ScrollToTop from "@/components/ui/scrollToTop";
import AiChat from "@/components/ai-chat";
import Image from "next/image";
import { LanguageProvider, useLanguage } from "@/components/language-provider";
import { ViewModeProvider } from "@/components/view-mode-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { dictionaries } from "@/app/data/dictionaries";

function LoadingScreen() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white ">
      <Image
        src={"/favicon.ico"}
        alt="Logo"
        width={100}
        height={100}
        className="mb-6 border border-white rounded-xl animate-pulse"
      />

      {/* Progress Bar */}
      <div className="relative w-40 h-1 bg-white/20 rounded overflow-hidden mt-4">
        <div className="absolute left-0 top-0 h-full bg-white animate-loader-bar rounded" />
      </div>

      <p className="mt-4 text-sm text-white/60">{t.loading}</p>

      {/* Inline CSS keyframe */}
      <style jsx>{`
        @keyframes loaderBar {
          0% {
            left: 0%;
            width: 0%;
          }
          30% {
            left: 0%;
            width: 30%;
          }
          55% {
            left: 0%;
            width: 55%;
          }
          80% {
            left: 0%;
            width: 80%;
          }
          100% {
            left: 0%;
            width: 100%;
          }
        }

        .animate-loader-bar {
          animation: loaderBar 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Navbar />
      {children}
      <ScrollToTop />
      <AiChat />
    </>
  );
}

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ViewModeProvider>
          <LayoutContent>{children}</LayoutContent>
        </ViewModeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
