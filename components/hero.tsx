"use client";

import TypingName from "./componentHero/typingName";
import HeroButton from "./componentHero/heroButton";
import HeroImage from "./componentHero/heroImage";
import HeroBackground from "./componentHero/heroBackground";
import HeroStats from "./componentHero/heroStats";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function Hero() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <section
      id="hero"
      className="relative w-screen min-h-screen pt-24 pb-12 flex items-center justify-center bg-hero-pattern bg-cover bg-center overflow-hidden"
    >
      <HeroBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col font-mono text-[var(--foreground)]">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            {/* Open to Work Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] backdrop-blur-sm shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--foreground)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--foreground)]" />
              </span>
              <span className="font-bold tracking-wide">
                <span className="text-orange-500 dark:text-orange-400 font-bold">Open to Work</span>
                <span>
                  {language === "id"
                    ? " — Full-Time, Freelance & Kontrak"
                    : " — Full-Time, Freelance & Contract"}
                </span>
              </span>
            </div>

            <div>
              <span className="text-sm text-[var(--primary)] uppercase tracking-widest block mb-2 font-mono">
                {t.hero.greeting}
              </span>
              <TypingName />
            </div>

            <p className="text-base md:text-lg text-[var(--muted-foreground)] font-sans leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            <HeroButton />
          </div>

          <HeroImage />
        </div>

        {/* Stats Highlight Bar */}
        <HeroStats />
      </div>
    </section>
  );
}
