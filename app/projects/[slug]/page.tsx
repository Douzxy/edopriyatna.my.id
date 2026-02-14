"use client";

import { projects } from "@/app/data/projects-data";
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
    <div className="relative min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)] overflow-hidden py-20 px-4 sm:px-6 lg:px-16">
      {/* Blurred glowing background circles */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl z-0" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl z-0" />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-7xl w-full flex flex-col lg:flex-row items-center gap-12"
      >
        {/* Image Section */}
        <div className="w-full lg:w-1/2">
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={450}
            className="w-full h-auto rounded-2xl shadow-xl transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Text Section */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl font-extrabold mb-4 text-white">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-[var(--muted-foreground)] mb-8">
            {project.description[language]}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {/* Visit Website */}
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold shadow-lg border border-green-600 hover:bg-green-700 hover:scale-[1.02] transition-all duration-200 ease-in-out"
              >
                {t.projects.visitWebsite}
                <ExternalLink className="w-5 h-5" />
              </a>
            ) : (
              <button
                disabled
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-300 text-gray-500 font-semibold shadow-inner border border-gray-400 cursor-not-allowed"
                title={t.projects.websiteUnavailable}
              >
                <AlertTriangle className="w-5 h-5" />
                {t.projects.visitWebsite}
              </button>
            )}

            {/* View Repository */}
            <a
              href={project.githubrepo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold shadow-lg border border-[var(--primary)] hover:bg-[var(--secondary)] hover:text-[var(--secondary-foreground)] hover:scale-[1.02] transition-all duration-200 ease-in-out"
            >
              {t.projects.viewRepository}
              <Github className="w-5 h-5" />
            </a>

            {/* Back to Projects */}
            <Link href="/projects" className="col-span-1 sm:col-span-1">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--secondary)] text-[var(--secondary-foreground)] font-semibold shadow-lg border-2 border-[var(--secondary)] hover:bg-[var(--background)] hover:scale-[1.02] transition-all duration-200 ease-in-out hover:cursor-pointer">
                <ArrowLeft className="w-5 h-5" />
                {t.projects.backToProjects}
              </button>
            </Link>

            {/* Stack / Technologies */}
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2">
              {project.stack?.map((tech: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm rounded-full border font-medium text-gray-600 bg-gray-100 dark:bg-[#1e1e1e] dark:text-gray-300 border-gray-300 dark:border-gray-600 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
