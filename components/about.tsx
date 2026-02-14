"use client";

import { memo } from "react";
import { Briefcase, Medal } from "lucide-react";
import ParticleBackground from "./dustbackground";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

const vscodeColors = {
  keyword: "text-[#569CD6]",
  variable: "text-[#9CDCFE]",
  property: "text-[#4EC9B0]",
  string: "text-[#CE9178]",
  comment: "text-[#6A9955]",
  plain: "text-[#D4D4D4]",
};

type codeData = Readonly<Record<string, string | undefined>>;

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
      <Link href={"/about"} className="cursor-pointer">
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

export default function About() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  const experience = t.experienceData;
  const achievements = t.achievementsData;

  return (
    <>
      <section
        id="about"
        className="w-full text-white py-20 relative z-0 overflow-hidden"
      >
        <div className="hidden sm:block absolute inset-0">
          <ParticleBackground />
        </div>
        <div className="max-w-6xl z-10 mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-6">
            <motion.h2
              className="text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {t.about.title}
            </motion.h2>
            <motion.p
              className="text-base sm:text-lg text-foreground max-w-2xl mx-auto mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              {t.about.description}
            </motion.p>
          </div>

          <div className="space-y-12">
            <CodeBlock
              title={t.about.experience}
              data={experience}
              icon={<Briefcase className="text-[#569CD6]" />}
            />

            <CodeBlock
              title={t.about.achievements}
              data={achievements}
              icon={<Medal className="text-[#FFD700]" />}
            />

            {/* Animated button with icon slide */}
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
                sm:mx-auto sm:w-fit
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
