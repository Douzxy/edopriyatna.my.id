"use client";

import TypingName from "./componentHero/typingName";
import HeroButton from "./componentHero/heroButton";
import HeroImage from "./componentHero/heroImage";
import HeroBackground from "./componentHero/heroBackground";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function Hero() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <section
      id="hero"
      className="relative w-screen min-h-screen pt-20 flex items-center justify-center bg-hero-pattern bg-cover bg-center overflow-hidden"
    >
      <HeroBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto p-12 grid md:grid-cols-2 gap-10 items-center font-mono text-[var(--foreground)]">
        <div className="space-y-6">
          <span className="text-sm text-primary uppercase tracking-widest">
            {t.hero.greeting}
          </span>

          <TypingName />

          <p className="text-base md:text-lg text-primary/80 leading-relaxed">
            {t.hero.description}
          </p>

          <HeroButton />
        </div>

        <HeroImage />
      </div>
    </section>
  );
}
