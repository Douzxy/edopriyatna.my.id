"use client";

import { useState, useMemo, useEffect } from "react";
import { skills } from "@/app/data/skill-data";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import { Code, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useViewMode } from "@/components/view-mode-provider";

export default function Skill() {
  const [showAll, setShowAll] = useState(false);
  const [initialLimit, setInitialLimit] = useState(6);
  const { viewMode, toggleViewMode } = useViewMode();
  const { language } = useLanguage();
  const t = dictionaries[language];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setInitialLimit(12);
      } else {
        setInitialLimit(4);
      }
    };

    handleResize(); // Check on mount
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const displayedSkills = useMemo(() => {
    return showAll ? skills : skills.slice(0, initialLimit);
  }, [showAll, initialLimit]);

  const toggleSkills = () => {
    setShowAll((prev) => {
      const newState = !prev;
      return newState;
    });
  };

  return (
    <section>
      <div className="flex flex-col items-center gap-2 mb-8">
        {/* View Mode Toggle (Global) */}
        <div className="flex items-center gap-1 px-1 py-1 rounded-full text-xs font-bold border border-[var(--border)] bg-[var(--card)]/50 hover:bg-[var(--card)] text-[var(--foreground)] transition-all duration-300 backdrop-blur-sm mb-4 ">
          <button
            onClick={() => toggleViewMode("visual")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              viewMode === "visual"
                ? "bg-[var(--primary)] text-white shadow-sm"
                : "text-[var(--foreground)]/60 hover:text-[var(--foreground)]"
            }`}
            aria-label="Visual Mode"
          >
            <Eye size={14} />
            <span>Visual</span>
          </button>
          <button
            onClick={() => toggleViewMode("code")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              viewMode === "code"
                ? "bg-[var(--primary)] text-white shadow-sm"
                : "text-[var(--foreground)]/60 hover:text-[var(--foreground)]"
            }`}
            aria-label="Code Mode"
          >
            <Code size={14} />
            <span>Code</span>
          </button>
        </div>

        <h2 className="text-2xl font-semibold text-[var(--foreground)] text-center">
          {t.skills.title}
        </h2>
      </div>

      {viewMode === "visual" ? (
        <>
          {/* Wrapper Grid with Overlay */}
          <div className="relative">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
              {displayedSkills.map((skill, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-xl bg-[var(--card)] backdrop-blur border border-[var(--border)] transition duration-300 hover:shadow-md hover:border-[var(--primary)]/50 cursor-pointer"
                >
                  <div className="flex flex-col items-center text-center">
                    <Image
                      src={skill.image}
                      alt={skill.title}
                      width={100}
                      height={100}
                      loading="lazy"
                      className="mb-4 h-24 w-24 object-contain rounded grayscale transition duration-300 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <p className="text-[var(--primary)] font-medium text-lg sm:text-sm transition-colors duration-300 group-hover:text-[var(--foreground)]">
                      {skill.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Fade Overlay */}
            {!showAll && (
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none z-10" />
            )}
          </div>

          {/* Toggle Button */}
          <div className="flex justify-center mt-6 z-20 relative">
            <button
              onClick={toggleSkills}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                showAll
                  ? "border border-[var(--primary)] text-[var(--foreground)] hover:bg-[var(--primary)] hover:text-white"
                  : "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
              }`}
            >
              {showAll ? t.skills.minimize : t.skills.showMore}
            </button>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto w-full bg-[var(--card)] rounded-xl overflow-hidden border border-[var(--border)] shadow-2xl"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-[var(--muted)]/50 border-b border-[var(--border)]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="ml-4 text-xs text-[var(--muted-foreground)] font-mono">
              data/skills.json
            </div>
          </div>
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed text-[var(--foreground)]">
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-400">skills</span> ={" "}
              {JSON.stringify(
                skills.map((s) => ({ title: s.title })),
                null,
                2,
              )}
            </pre>
          </div>
        </motion.div>
      )}
    </section>
  );
}
