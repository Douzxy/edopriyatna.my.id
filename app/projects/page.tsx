"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/data/projects-data";
import { ArrowRight, Pin } from "lucide-react";
import { skills } from "@/app/data/skill-data";
import BlurBackground from "@/components/componentProject/blurBackground";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full backdrop-blur-2xl overflow-visible bg-[var(--background)] pt-24 pb-16">
      <BlurBackground />

      <div
        className="absolute rounded-full bg-white opacity-25 blur-2xl pulse-blur"
        style={{
          width: "250px",
          height: "250px",
          top: "75%",
          left: "40%",
          animationDuration: "5000ms",
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
          animationDelay: "1000ms",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-[var(--foreground)] mb-4 text-center">
          {t.projects.allProjects}
        </h1>
        <p className="text-lg text-center max-w-2xl text-[var(--muted-foreground)] mb-12">
          {t.projects.allProjectsDescription}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
          {projects.map((project, index) => (
            <Link
              href={`/projects/${project.slug}`}
              key={index}
              className="group relative flex flex-col rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all duration-300 shadow-lg h-full overflow-hidden"
            >
              {/* Image Section */}
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-all duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />

                {/* Featured Badge for the first item */}
                {index === 0 && (
                  <div className="absolute top-3 right-3 bg-[var(--primary)] text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 z-20 shadow-lg uppercase tracking-wider">
                    <Pin size={10} className="fill-current" /> Featured
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 backdrop-blur-[2px]">
                  <span className="text-white font-bold text-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Project <ArrowRight size={20} />
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-3 line-clamp-1 transition-colors">
                  {project.title}
                </h3>

                <p className="text-[var(--muted-foreground)] text-sm mb-6 line-clamp-3 leading-relaxed">
                  {language === "id"
                    ? project.description.id
                    : project.description.en}
                </p>

                {/* Tech Stack Icons */}
                <div className="mt-auto flex items-center flex-wrap gap-2">
                  {project.stack?.map((tech: string, i: number) => {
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
                        className="group/icon relative w-8 h-8 p-1.5 rounded-lg border border-[var(--border)] bg-[var(--muted)]/30"
                      >
                        <Image
                          src={icon}
                          alt={tech}
                          width={32}
                          height={32}
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-[10px] rounded opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-20 border border-white/10">
                          {tech}
                        </div>
                      </div>
                    ) : (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-[10px] font-medium text-[var(--muted-foreground)] border border-[var(--border)] bg-[var(--muted)]/30"
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
