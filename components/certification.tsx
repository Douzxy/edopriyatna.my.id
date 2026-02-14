"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { certifications } from "@/app/data/certification-data";
import { Award, Trophy } from "lucide-react";

export default function Certification() {
  const { language } = useLanguage();

  const sectionTitle =
    language === "en"
      ? "Achievements & Certifications"
      : "Prestasi & Sertifikasi";
  const sectionDesc =
    language === "en"
      ? "Recognized accomplishments and professional certifications that validate my expertise."
      : "Pencapaian yang diakui dan sertifikasi profesional yang memvalidasi keahlian saya.";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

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
    <section className="w-full max-w-6xl px-4 mx-auto mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--secondary-foreground)] mb-4">
          {sectionTitle}
        </h2>
        <p className="text-base sm:text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
          {sectionDesc}
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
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
            {/* Decorative gradient */}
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
    </section>
  );
}
