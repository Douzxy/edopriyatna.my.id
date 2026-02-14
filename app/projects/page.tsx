// app/projects/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/data/projects-data";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6 text-[var(--secondary-foreground)]">
          {t.projects.allProjects}
        </h1>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
          {t.projects.allProjectsDescription}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link
              key={index}
              href={`/projects/${project.slug}`}
              className="group relative block w-full aspect-[3/2] overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition hover:scale-105 cursor-pointer"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-100 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h2 className="text-xl font-semibold text-white">
                  {project.title}
                </h2>

                {/* Tampilkan stack */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.stack?.map((tech: string, index: number) => (
                    <span
                      key={index}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium text-white bg-white/10 border border-white/20 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
