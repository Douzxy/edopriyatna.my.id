"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { experiences } from "@/app/data/experience-data";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const { language } = useLanguage();

  const sectionTitle =
    language === "en" ? "Experience & Education" : "Pengalaman & Pendidikan";

  return (
    <section className="w-full max-w-4xl px-4 mx-auto mt-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold text-center text-[var(--secondary-foreground)] mb-12"
      >
        {sectionTitle}
      </motion.h2>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--primary)]/50 to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const role =
              typeof exp.role === "string" ? exp.role : exp.role[language];
            const period =
              typeof exp.period === "string"
                ? exp.period
                : exp.period[language];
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
                {/* Timeline Dot */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--primary)] border-2 border-[var(--background)] shadow-lg z-10 ring-4 ring-[var(--primary)]/20" />

                {/* Content Card */}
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
    </section>
  );
}
