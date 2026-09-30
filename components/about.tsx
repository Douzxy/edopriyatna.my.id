"use client";

import ParticleBackground from "./dustbackground";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import ExperienceEducation from "./experience-education";
import Skill from "./skill";
import WhatIBuild from "./what-i-build";
import Certification from "./certification";
// import SoftSkill from "./soft-skill";

export default function About() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <>
      <section
        id="about"
        className="w-full text-[var(--foreground)] relative z-0 overflow-hidden py-16 sm:py-20"
      >
        <div className="hidden sm:block absolute inset-0">
          <ParticleBackground />
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 z-10 relative flex flex-col gap-14 sm:gap-16">
          <div className="text-center">
            <motion.h2
              className="text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {t.about.title}
            </motion.h2>
            <motion.p
              className="text-base sm:text-lg text-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              {t.about.description}
            </motion.p>
          </div>

          {/* What I Build Section */}
          <WhatIBuild />

          <Skill />
          {/* <SoftSkill /> */}

          {/* Experience & Achievements with Code/Visual toggle */}
          <ExperienceEducation preview={true} />

          {/* Achievements Preview */}
          <Certification limitAchievements={2} showCertifications={false} />

          {/* Show More button */}
          <div className="flex justify-center">
            <Link
              href="/about"
              aria-label="Show more about my achievements"
              className="
                group relative inline-flex items-center justify-center gap-2
                px-6 py-3 rounded-xl
                bg-[var(--primary)] hover:bg-[var(--secondary)]
                text-[var(--primary-foreground)]
                font-semibold text-sm sm:text-base
                transition-all duration-300
                shadow-md hover:shadow-lg
                backdrop-blur-sm
              "
            >
              <span className="relative z-10 flex items-center gap-2">
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  initial={{ x: 0 }}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </motion.svg>
                {t.about.showMore}
              </span>
              <span
                className="
                  absolute inset-0 rounded-xl
                  bg-white/10 opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                  pointer-events-none
                "
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
