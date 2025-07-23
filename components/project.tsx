"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { projects } from "@/app/data/projects-data";
import Skill from "./skill";
import GithubStats from "./componentProject/githubstats";
import BlurBackground from "./componentProject/blurBackground";

export default function Project() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const displayedProjects = projects.slice(0, isMobile ? 3 : 6);

  return (
    <div
      id="projects"
      className="relative flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-12 py-12 w-full backdrop-blur-2xl overflow-visible bg-[var(--background)]"
    >
      <BlurBackground />

      {/* Decorative Circle */}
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

      {/* Section Title */}
      <h1 className="relative z-10 text-4xl font-bold text-[var(--secondary-foreground)] mb-4 text-center">
        My Projects
      </h1>
      <p className="relative z-10 text-lg text-center max-w-2xl text-muted-foreground mb-10">
        Some of the projects I have worked on include web application
        development, API integration, and designing interactive user interfaces.
        I continuously learn and improve my skills in the world of web
        development.
      </p>

      <h2 className="relative z-10 text-2xl font-semibold text-[var(--secondary-foreground)] mb-4">
        Projects:
      </h2>

      {/* Project Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {displayedProjects.map((project, index) => (
          <Link
            href={`/projects/${project.slug}`}
            key={index}
            className="group relative w-full aspect-[3/2] overflow-hidden rounded-[10px] shadow-xl hover:shadow-2xl transition duration-300 cursor-pointer hover:scale-105"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              loading={index === 0 ? "eager" : "lazy"} 
              priority={index === 0} 
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL={project.image || "/images/placeholder.png"}
              quality={60} 
            />

            {/* Overlay Info */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-100 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h2 className="text-xl font-semibold text-white">
                {project.title}
              </h2>

              {/* Stack Badges */}
              <div className="flex flex-wrap gap-2 mt-2">
                {project.stack?.map((tech: string, idx: number) => (
                  <span
                    key={idx}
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

      {/* Show More Button */}
      <div className="relative z-10 mt-10">
        <Link
          href="/projects"
          className="px-6 py-2 rounded-xl text-white bg-primary hover:bg-background hover:border hover:border-primary transition"
        >
          Show More
        </Link>
      </div>

      {/* Additional Components */}
      <Skill />
      <GithubStats />
    </div>
  );
}
