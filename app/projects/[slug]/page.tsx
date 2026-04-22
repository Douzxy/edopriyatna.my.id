"use client";

import { projects } from "@/app/data/projects-data";
import { skills } from "@/app/data/skill-data";
import Image from "next/image";
import { Github, ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { use } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { language } = useLanguage();
  const t = dictionaries[language];
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
        <h1 className="text-2xl font-bold">{t.projects.projectNotFound}</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">{t.projects.backToProjects}</span>
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--secondary-foreground)] mb-6">
            {project.title}
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-3xl">
            {project.description[language]}
          </p>
        </div>

        {/* Separator */}
        <div className="border-b border-dashed border-[var(--muted-foreground)]/30 my-8" />

        {/* Tech Stack & Links Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          {/* Tech Stack */}
          <div className="flex items-center flex-wrap gap-4">
            <span className="text-base font-semibold text-[var(--foreground)]">
              Tech Stack :
            </span>
            <div className="flex items-center gap-3">
              {project.stack?.map((tech: string, i: number) => {
                // Find matching icon
                const icon = (
                  skills.find(
                    (s) => s.title.toLowerCase() === tech.toLowerCase(),
                  ) ||
                  skills.find((s) =>
                    s.title.toLowerCase().includes(tech.toLowerCase()),
                  )
                )?.image;

                return icon ? (
                  <div
                    key={i}
                    className="relative w-8 h-8 p-1.5 rounded-lg border border-white/10 bg-white/5 hover:border-[var(--primary)]/50 transition-colors group"
                    title={tech}
                  >
                    <Image
                      src={icon}
                      alt={tech}
                      fill
                      className="object-contain w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                    {/* Tooltip */}
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {tech}
                    </span>
                  </div>
                ) : (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-[var(--muted-foreground)]"
                  >
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-[var(--foreground)]">
            {project.githubrepo && (
              <a
                href={project.githubrepo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-medium hover:text-[var(--primary)] transition-colors"
              >
                <Github className="w-5 h-5" />
                {t.projects.viewRepository}
              </a>
            )}

            {project.githubrepo && project.url && (
              <span className="text-[var(--muted-foreground)]/50 hidden sm:block">
                |
              </span>
            )}

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-medium hover:text-[var(--primary)] transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
                {t.projects.visitWebsite}
              </a>
            ) : (
              <span
                className="flex items-center gap-2 font-medium text-[var(--muted-foreground)]/50 cursor-not-allowed"
                title={t.projects.websiteUnavailable}
              >
                <AlertTriangle className="w-5 h-5" />
                {t.projects.visitWebsite}
              </span>
            )}
          </div>
        </div>

        {/* Project Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-300"
            priority
          />
        </motion.div>
      </div>
    </div>
  );
}
