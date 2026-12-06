"use client";

import { projects } from "@/app/data/projects-data";
import { skills } from "@/app/data/skill-data";
import Image from "next/image";
import {
  Github,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Target,
  Sparkles,
  TrendingUp,
  MessageSquare,
  Server,
  Monitor,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const t = dictionaries[language];
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} – Case Study | Edo Priyatna`;
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
        <h1 className="text-2xl font-bold">{t.projects.projectNotFound}</h1>
      </div>
    );
  }

  const caseText = t.projects.caseStudy || {
    overview: "Project Overview",
    challenge: "The Challenge",
    solution: "The Solution & Architecture",
    keyFeatures: "Key Features",
    results: "Key Outcomes",
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">{t.projects.backToProjects}</span>
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center flex-wrap gap-2.5 mb-4">
            {project.badge && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary)] text-white shadow-sm">
                <span>{project.badge[language] || project.badge.en}</span>
              </div>
            )}
            {project.client && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
                <span>{project.client}</span>
              </div>
            )}
            {project.role && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.role}</span>
              </div>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--secondary-foreground)] mb-6 tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[var(--muted-foreground)] leading-relaxed max-w-3xl">
            {project.description[language]}
          </p>
        </div>

        {/* Separator */}
        <div className="border-b border-dashed border-[var(--border)] my-8" />

        {/* Tech Stack & Action Links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          {/* Tech Stack */}
          <div className="flex items-center flex-wrap gap-3">
            <span className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
              Tech Stack:
            </span>
            <div className="flex items-center flex-wrap gap-2">
              {project.stack?.map((tech: string, i: number) => {
                const icon = (
                  skills.find((s) => s.title.toLowerCase() === tech.toLowerCase()) ||
                  skills.find((s) => s.title.toLowerCase().includes(tech.toLowerCase()))
                )?.image;

                return icon ? (
                  <div
                    key={i}
                    className="relative w-8 h-8 p-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 transition-colors group"
                    title={tech}
                  >
                    <Image
                      src={icon}
                      alt={tech}
                      fill
                      className="object-contain w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ) : (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-lg bg-[var(--muted)]/50 border border-[var(--border)] text-[var(--foreground)]"
                  >
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 flex-wrap">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold hover:opacity-90 transition-all shadow-md cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{t.projects.visitWebsite}</span>
              </a>
            )}

            {project.githubrepo ? (
              <a
                href={project.githubrepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 text-[var(--foreground)] font-semibold transition cursor-pointer"
              >
                <Github className="w-4 h-4" />
                <span>{t.projects.viewRepository}</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Project Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[var(--border)] shadow-2xl mb-16 bg-[var(--card)]"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={`w-full h-full ${
              project.image.includes("-logo")
                ? "object-contain p-10"
                : "object-cover"
            }`}
            priority
          />
        </motion.div>

        {/* Case Study Breakdown */}
        {(project.challenge || project.solution || project.features) && (
          <div className="space-y-12">
            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.challenge && (
                <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                  <div className="flex items-center gap-3 mb-4 text-[var(--foreground)]">
                    <Target className="w-6 h-6" />
                    <h3 className="text-xl font-bold text-[var(--foreground)]">
                      {caseText.challenge}
                    </h3>
                  </div>
                  <p className="text-[var(--muted-foreground)] leading-relaxed text-base">
                    {project.challenge[language]}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                  <div className="flex items-center gap-3 mb-4 text-[var(--foreground)]">
                    <Sparkles className="w-6 h-6" />
                    <h3 className="text-xl font-bold text-[var(--foreground)]">
                      {caseText.solution}
                    </h3>
                  </div>
                  <p className="text-[var(--muted-foreground)] leading-relaxed text-base">
                    {project.solution[language]}
                  </p>
                </div>
              )}
            </div>

            {/* Sub-systems / Modules Breakdown if present */}
            {project.modules && project.modules.length > 0 && (
              <div className="space-y-6 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)] mb-1">
                      <Server className="w-4 h-4" />
                      <span>
                        {language === "id"
                          ? "Arsitektur Multi-Sistem VPS"
                          : "VPS Multi-System Architecture"}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] tracking-tight">
                      {language === "id"
                        ? "Modul & Sistem Produksi Terintegrasi"
                        : "Integrated Production Systems & Modules"}
                    </h2>
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] sm:text-right max-w-sm">
                    {language === "id"
                      ? "Seluruh sistem di bawah ini di-deploy, dikonfigurasi, dan dikelola pada infrastruktur Linux Cloud VPS yang sama."
                      : "All systems below are deployed, configured, and managed on the same unified Linux Cloud VPS infrastructure."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.modules.map((module, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all flex flex-col shadow-sm group"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-lg font-bold text-[var(--foreground)] leading-snug group-hover:text-[var(--primary)] transition-colors">
                          {module.title}
                        </h3>
                        {module.badge && (
                          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20 whitespace-nowrap shrink-0">
                            {module.badge[language] || module.badge.en}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed mb-4">
                        {module.description[language]}
                      </p>

                      <div className="space-y-2 mt-auto pt-4 border-t border-[var(--border)]">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)] block">
                          {language === "id"
                            ? "Cakupan & Fitur Kunci:"
                            : "Key Scope & Features:"}
                        </span>
                        <ul className="space-y-2">
                          {module.features[language].map((f, fIdx) => (
                            <li
                              key={fIdx}
                              className="text-xs text-[var(--foreground)]/90 flex items-start gap-2 leading-relaxed"
                            >
                              <span className="text-[var(--primary)] font-bold text-sm leading-none mt-0.5">
                                ▹
                              </span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        {module.metrics && (
                          <div className="mt-3 pt-2 text-[11px] font-mono text-[var(--primary)] font-medium bg-[var(--primary)]/5 p-2 rounded-lg border border-[var(--primary)]/15">
                            ⚡ {module.metrics[language]}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interface Screenshots Gallery if present */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-6 pt-2">
                <div className="flex items-center gap-2.5">
                  <Monitor className="w-5 h-5 text-[var(--primary)]" />
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                    {language === "id"
                      ? "Tampilan Antarmuka Sistem"
                      : "Interface Screenshots"}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((item, gIdx) => (
                    <figure
                      key={gIdx}
                      className="rounded-2xl overflow-hidden bg-[var(--card)] border border-[var(--border)] shadow-sm flex flex-col"
                    >
                      <div className="relative w-full aspect-video bg-[var(--background)] border-b border-[var(--border)]">
                        <Image
                          src={item.src}
                          alt={item.caption[language] || item.caption.en}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-4 text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                        {item.caption[language] || item.caption.en}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features Section */}
            {project.features && (
              <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[var(--foreground)]" />
                  <span>{caseText.keyFeatures}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features[language].map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--foreground)] shrink-0 mt-0.5" />
                      <span className="text-sm text-[var(--foreground)]/90 leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Outcomes & Metrics Banner */}
            {project.metrics && (
              <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-0.5">
                    {caseText.results}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-[var(--foreground)]">
                    {project.metrics[language]}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bottom Contact / Inquire CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center space-y-4">
          <h3 className="text-2xl font-bold text-[var(--foreground)]">
            {language === "id"
              ? "Tertarik dengan solusi serupa untuk bisnis Anda?"
              : "Looking for a similar custom system for your business?"}
          </h3>
          <p className="text-[var(--muted-foreground)] max-w-xl mx-auto text-sm sm:text-base">
            {language === "id"
              ? "Mari berdiskusi tentang bagaimana arsitektur modern dan sistem terotomasi dapat meningkatkan efisiensi tim Anda."
              : "Let's connect and discuss how tailored web engineering can scale your operations and drive growth."}
          </p>
          <div className="pt-2 flex justify-center gap-4 flex-wrap">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold hover:opacity-90 transition shadow-lg cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{language === "id" ? "Hubungi Edo" : "Get in Touch"}</span>
            </Link>
            <a
              href="https://wa.me/6285718670690"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--foreground)] bg-[var(--background)] hover:bg-[var(--muted)] font-semibold transition cursor-pointer"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
