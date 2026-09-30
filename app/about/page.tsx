"use client";

import ParticleBackground from "@/components/dustbackground";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import ExperienceEducation from "@/components/experience-education";
import Skill from "@/components/skill";
import WhatIBuild from "@/components/what-i-build";
import Certification from "@/components/certification";

export default function AboutPage() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <section className="w-full text-[var(--foreground)] relative z-0 overflow-hidden pt-24 pb-16 min-h-screen bg-[var(--background)]">
      <div className="hidden sm:block absolute inset-0 z-0">
        <ParticleBackground />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 z-10 relative flex flex-col gap-14 sm:gap-16">
        {/* Header */}
        <div className="text-center">
          <motion.h2
            className="text-4xl font-bold mb-6 text-[var(--secondary-foreground)]"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {t.about.title}
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            {t.about.description}
          </motion.p>
        </div>

        {/* What I Build Section */}
        <WhatIBuild />

        {/* Skills Section */}
        <Skill />

        {/* Experience & Achievements */}
        <ExperienceEducation />

        {/* Certifications (Explicitly requested) */}
        <Certification />
      </div>
    </section>
  );
}
