"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/navbar";
import { LanguageProvider } from "@/components/language-provider";
import { ViewModeProvider } from "@/components/view-mode-provider";
import { ThemeProvider } from "@/components/theme-provider";

// Lazy load non-critical floating elements so initial bundle and main-thread are unblocked
const AiChat = dynamic(() => import("@/components/ai-chat"), {
  ssr: false,
});

const ScrollToTop = dynamic(() => import("@/components/ui/scrollToTop"), {
  ssr: false,
});

function LayoutContent({ children }: { children: React.ReactNode }) {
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

