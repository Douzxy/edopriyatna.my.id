"use client";

import { motion } from "framer-motion";
import { Server, Layout, Database, Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import Link from "next/link";

export default function Services() {
  const { language } = useLanguage();
  const t = dictionaries[language];
  const servicesData = t.services;

  if (!servicesData) return null;

  const icons = [
    <Server key="0" className="w-6 h-6 text-[var(--foreground)]" />,
    <Layout key="1" className="w-6 h-6 text-[var(--foreground)]" />,
    <Database key="2" className="w-6 h-6 text-[var(--foreground)]" />,
    <Sparkles key="3" className="w-6 h-6 text-[var(--foreground)]" />,
  ];

  return (
    <section id="services" className="relative w-full py-20 bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] mb-4"
          >
            {servicesData.tag}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-[var(--secondary-foreground)] mb-4 tracking-tight"
          >
            {servicesData.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed"
          >
            {servicesData.description}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {servicesData.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all duration-300 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-[var(--foreground)]">
                  {icons[idx] || <Server className="w-6 h-6 text-[var(--foreground)]" />}
                </div>

                <h3 className="text-xl font-bold text-[var(--foreground)] mb-3 transition-colors">
                  {item.title}
                </h3>

                <p className="text-[var(--muted-foreground)] text-sm sm:text-base leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
                {item.tech.map((tName, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] font-mono"
                  >
                    {tName}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Work Process / Workflow Section */}
        {servicesData.workflow && (
          <div className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] mb-4"
              >
                {servicesData.workflow.tag}
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-2xl sm:text-3xl font-bold text-[var(--secondary-foreground)] mb-3"
              >
                {servicesData.workflow.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-sm sm:text-base text-[var(--muted-foreground)]"
              >
                {servicesData.workflow.description}
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {servicesData.workflow.steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all duration-300 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-3xl font-extrabold text-[var(--primary)]/30 group-hover:text-[var(--primary)] transition-colors font-mono block mb-3">
                      {step.number}
                    </span>
                    <h4 className="text-lg font-bold text-[var(--foreground)] mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-[var(--foreground)]">
              {servicesData.ctaText}
            </h4>
            <p className="text-sm text-[var(--muted-foreground)] mt-1">
              {language === "id"
                ? "Dapatkan konsultasi gratis untuk arsitektur sistem dan estimasi proyek Anda."
                : "Free consultation for your web architecture and project timeline estimation."}
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold hover:opacity-90 transition-all shadow-md shrink-0 cursor-pointer"
          >
            <span>{servicesData.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Open to Work & Collaboration Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-4 p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--foreground)] text-[var(--background)] font-mono font-bold text-[10px] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-orange-400">Open to Work</span>
            </span>
            <span className="text-[var(--muted-foreground)]">
              {language === "id"
                ? "Terbuka untuk posisi Full-Time, Kontrak Proyek, & Freelance Arsitektur Web."
                : "Available for Full-Time roles, Contract engagements, & Freelance architecture."}
            </span>
          </div>
          <Link
            href="#contact"
            className="text-[var(--foreground)] hover:opacity-75 font-bold flex items-center gap-1 transition-opacity whitespace-nowrap"
          >
            <span>{language === "id" ? "Diskusikan Peluang" : "Discuss Opportunities"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
