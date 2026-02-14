"use client";

import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import { experiences } from "@/app/data/experience-data";
import { certifications } from "@/app/data/certification-data";
import {
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  Code,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";

// ——— VS Code color tokens (same as About) ———
const vscodeColors = {
  keyword: "text-[#569CD6]",
  variable: "text-[#9CDCFE]",
  property: "text-[#4EC9B0]",
  string: "text-[#CE9178]",
};

type codeData = Readonly<Record<string, string | undefined>>;

// ——— Reusable CodeBlock (identical style to About section) ———
const CodeBlock = memo(function CodeBlock({
  title,
  data,
  icon,
}: {
  title: string;
  data: readonly codeData[];
  icon?: React.ReactNode;
}) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: i * 0.3 },
    }),
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="bg-[#1e1e1e] rounded-xl p-6 sm:p-8 shadow-lg border border-gray-700 transition-transform hover:scale-[1.02] select-text cursor-pointer"
    >
      <Link href="/about" className="cursor-pointer">
        <div className="flex items-center gap-3 mb-4">
          {icon}
          <motion.h3
            className="text-2xl font-semibold text-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {title}
          </motion.h3>
        </div>
        <div className="text-sm sm:text-base font-mono text-white overflow-x-auto whitespace-pre-wrap break-words max-w-full cursor-pointer">
          <code>
            <span className={vscodeColors.keyword}>const</span>{" "}
            <span className={vscodeColors.variable}>{title.toLowerCase()}</span>{" "}
            =[
            <br />
            {data.map((item, i) => {
              const entries = Object.entries(item).filter(
                ([key]) => key !== undefined,
              );
              return (
                <motion.span
                  key={i}
                  custom={i}
                  variants={itemVariants}
                  className="block ml-4"
                >
                  &#123;
                  <br />
                  {entries.map(([key, val], idx) => (
                    <span key={idx}>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                      <span className={vscodeColors.property}>{key}</span>:{" "}
                      <span className={vscodeColors.string}>{val}</span>
                      {idx !== entries.length - 1 ? "," : ""}
                      <br />
                    </span>
                  ))}
                  &#125;{i !== data.length - 1 ? "," : ""}
                  <br />
                </motion.span>
              );
            })}
            ];
          </code>
        </div>
      </Link>
    </motion.div>
  );
});

// ——— Timeline View (Experience) ———
function TimelineView({ language }: { language: "en" | "id" }) {
  return (
    <div className="relative">
      <div className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--primary)]/50 to-transparent" />
      <div className="space-y-12">
        {experiences.map((exp, index) => {
          const isLeft = index % 2 === 0;
          const role =
            typeof exp.role === "string" ? exp.role : exp.role[language];
          const period =
            typeof exp.period === "string" ? exp.period : exp.period[language];
          const description = exp.description[language];

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`relative flex items-start gap-6 ${
                isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
              } flex-row`}
            >
              <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--primary)] border-2 border-[var(--background)] shadow-lg z-10 ring-4 ring-[var(--primary)]/20" />
              <div
                className={`ml-14 sm:ml-0 sm:w-[45%] ${
                  isLeft ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8"
                }`}
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-[var(--primary)]/30 transition-all duration-300 shadow-lg group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
                      {exp.type === "work" ? (
                        <Briefcase className="w-5 h-5 text-[var(--primary)]" />
                      ) : (
                        <GraduationCap className="w-5 h-5 text-[var(--primary)]" />
                      )}
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                      {period}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[var(--primary)] transition-colors">
                    {role}
                  </h3>
                  <p className="text-sm text-[var(--primary)]/80 font-medium mt-1">
                    {exp.company}
                  </p>
                  <p className="text-sm text-[var(--muted-foreground)] mt-2 leading-relaxed">
                    {description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ——— Card View (Certifications) ———
function CardView({ language }: { language: "en" | "id" }) {
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
    >
      {certifications.map((cert, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ y: -5, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative group overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-6 hover:bg-white/10 hover:border-[var(--primary)]/30 transition-all duration-300 shadow-lg"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--primary)]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="relative z-10 flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/5 flex items-center justify-center">
              {cert.type === "competition" ? (
                <Trophy className="w-6 h-6 text-yellow-400" />
              ) : (
                <Award className="w-6 h-6 text-[var(--primary)]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[var(--primary)] transition-colors duration-300 leading-snug">
                {cert.title[language]}
              </h3>
              <p className="text-sm text-[var(--primary)]/70 font-medium mt-1">
                {cert.issuer[language]}
              </p>
              <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-medium">
                {cert.year}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ——— Main Combined Component ———
export default function ExperienceAchievements() {
  const { language } = useLanguage();
  const t = dictionaries[language];
  const [viewMode, setViewMode] = useState<"code" | "visual">("visual");

  const sectionTitle =
    language === "en" ? "Experience & Achievements" : "Pengalaman & Prestasi";

  // Data for CodeBlock view
  const expCodeData: readonly codeData[] = t.experienceData;
  const achCodeData: readonly codeData[] = t.achievementsData;

  return (
    <section className="w-full max-w-6xl px-4 mx-auto mt-10">
      {/* Header + View Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-[var(--secondary-foreground)]"
        >
          {sectionTitle}
        </motion.h2>

        {/* Toggle Button */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
          <button
            onClick={() => setViewMode("code")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              viewMode === "code"
                ? "bg-[var(--primary)] text-white shadow-md"
                : "text-[var(--foreground)]/60 hover:text-white"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            Code
          </button>
          <button
            onClick={() => setViewMode("visual")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              viewMode === "visual"
                ? "bg-[var(--primary)] text-white shadow-md"
                : "text-[var(--foreground)]/60 hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Visual
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {viewMode === "code" ? (
          <motion.div
            key="code"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <CodeBlock
              title={t.about.experience}
              data={expCodeData}
              icon={<Briefcase className="text-[#569CD6]" />}
            />
            <CodeBlock
              title={t.about.achievements}
              data={achCodeData}
              icon={<Trophy className="text-[#FFD700]" />}
            />
          </motion.div>
        ) : (
          <motion.div
            key="visual"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-16"
          >
            {/* Experience Timeline */}
            <div>
              <h3 className="text-xl font-semibold text-[var(--secondary-foreground)] mb-8 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[var(--primary)]" />
                {t.about.experience}
              </h3>
              <TimelineView language={language} />
            </div>

            {/* Certifications Grid */}
            <div>
              <h3 className="text-xl font-semibold text-[var(--secondary-foreground)] mb-8 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                {t.about.achievements}
              </h3>
              <CardView language={language} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
