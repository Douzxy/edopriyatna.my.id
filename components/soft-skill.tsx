"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import { softSkills, softSkillIcons } from "@/app/data/soft-skill-data";

export default function SoftSkill() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full max-w-6xl px-4 mx-auto mb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--secondary-foreground)] mb-4">
          {t.softSkills.title}
        </h2>
        <p className="text-base sm:text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
          {t.softSkills.description}
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {softSkills.map((skill, index) => {
          const IconComponent = softSkillIcons[skill.icon];
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-[var(--primary)]/30 transition-all duration-300 shadow-lg"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center group-hover:bg-[var(--primary)]/20 transition-colors duration-300">
                  {IconComponent && (
                    <IconComponent className="w-7 h-7 text-[var(--primary)] group-hover:scale-110 transition-transform duration-300" />
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-[var(--primary)] transition-colors duration-300">
                  {skill.title[language]}
                </h3>

                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {skill.description[language]}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
