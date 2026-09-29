"use client";

import { useState } from "react";
import { skillCategories, SkillCategory } from "@/app/data/skill-data";
import { useLanguage } from "@/components/language-provider";
import {
  Code,
  Eye,
  Layout,
  Server,
  Database,
  Cloud,
  Building2,
  Cpu,
  Gauge,
  Sparkles,
  Palette,
  Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useViewMode } from "@/components/view-mode-provider";

export default function Skill() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { viewMode, toggleViewMode } = useViewMode();
  const { language } = useLanguage();

  const getCategoryIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case "Layout":
        return <Layout className={className} />;
      case "Server":
        return <Server className={className} />;
      case "Database":
        return <Database className={className} />;
      case "Cloud":
        return <Cloud className={className} />;
      case "Building2":
        return <Building2 className={className} />;
      case "Cpu":
        return <Cpu className={className} />;
      case "Gauge":
        return <Gauge className={className} />;
      case "Palette":
        return <Palette className={className} />;
      case "Wrench":
        return <Wrench className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const filteredCategories: SkillCategory[] =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  const totalCapabilitiesCount = skillCategories.reduce(
    (acc, cat) => acc + cat.skills.length,
    0
  );

  return (
    <section id="skills" className="w-full">
      <div className="flex flex-col items-center gap-3 mb-10">
        {/* View Mode Toggle (Global) */}
        <div className="flex items-center gap-1 px-1 py-1 rounded-full text-xs font-bold border border-[var(--border)] bg-[var(--card)]/60 hover:bg-[var(--card)] text-[var(--foreground)] transition-all duration-300 backdrop-blur-md mb-2">
          <button
            onClick={() => toggleViewMode("visual")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              viewMode === "visual"
                ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm"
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
                ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm"
                : "text-[var(--foreground)]/60 hover:text-[var(--foreground)]"
            }`}
            aria-label="Code Mode"
          >
            <Code size={14} />
            <span>Code</span>
          </button>
        </div>

        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === "id"
                ? `${totalCapabilitiesCount} Kapabilitas Rekayasa`
                : `${totalCapabilitiesCount} Technical Capabilities`}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">
            {language === "id"
              ? "Keahlian & Kapabilitas Rekayasa Sistem"
              : "Technical Skills & Engineering Capabilities"}
          </h2>

          <p className="text-sm sm:text-base text-[var(--muted-foreground)]">
            {language === "id"
              ? "Kumpulan keahlian menyeluruh dari antarmuka modern, backend performa tinggi, hingga arsitektur bisnis skala enterprise."
              : "Comprehensive full-stack engineering across modern interfaces, high-concurrency backends, and enterprise business architectures."}
          </p>
        </div>
      </div>

      {viewMode === "visual" ? (
        <div className="space-y-8">
          {/* CATEGORY FILTER TABS (MONOCHROME) */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto px-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                activeCategory === "all"
                  ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)] shadow-sm"
                  : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/40"
              }`}
            >
              {language === "id" ? "Semua Bidang" : "All Domains"}
            </button>

            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  activeCategory === cat.id
                    ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)] shadow-sm"
                    : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/40"
                }`}
              >
                {getCategoryIcon(cat.iconName, "w-3.5 h-3.5")}
                <span>{cat.shortTitle[language]}</span>
              </button>
            ))}
          </div>

          {/* CAPABILITY DOMAINS GRID (MONOCHROME) */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredCategories.map((cat) => (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--foreground)]/40 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between group"
                >
                  <div>
                    {/* Domain Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--foreground)] text-[var(--background)] shadow-xs transition-transform group-hover:scale-105">
                        {getCategoryIcon(cat.iconName, "w-5 h-5")}
                      </div>

                      <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)]">
                        {cat.skills.length} skills
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--foreground)] mb-1.5 group-hover:opacity-90 transition-opacity">
                      {cat.title[language]}
                    </h3>

                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mb-5 min-h-[32px]">
                      {cat.description[language]}
                    </p>

                    {/* Skill Chips (Monochrome) */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                            skill.highlight
                              ? "bg-[var(--foreground)]/10 border-[var(--foreground)]/30 text-[var(--foreground)] font-semibold shadow-2xs"
                              : "bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                          }`}
                        >
                          {skill.highlight && (
                            <span className="text-[var(--foreground)] mr-1 font-bold">
                              •
                            </span>
                          )}
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      ) : (
        /* CODE MODE: MONOCHROME IDE REPRESENTATION */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto w-full bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl"
        >
          <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--muted)]/40 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[var(--border)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--border)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--border)]" />
              </div>
              <div className="ml-4 text-xs text-[var(--muted-foreground)] font-mono font-bold">
                src/config/capabilities.matrix.ts
              </div>
            </div>

            <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
              TypeScript 6.0
            </span>
          </div>

          <div className="p-6 overflow-x-auto bg-[var(--background)] text-[var(--foreground)]">
            <pre className="font-mono text-xs sm:text-sm leading-relaxed">
              <span className="font-bold opacity-70">export const</span>{" "}
              <span className="font-bold">ENGINEERING_CAPABILITIES</span> ={" "}
              {JSON.stringify(
                skillCategories.map((c) => ({
                  domain: c.title.en,
                  skills: c.skills.map((s) => s.name),
                })),
                null,
                2
              )}
              ;
            </pre>
          </div>
        </motion.div>
      )}
    </section>
  );
}
