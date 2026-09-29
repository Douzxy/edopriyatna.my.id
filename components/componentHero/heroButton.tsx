"use client";

import Link from "next/link";
import { FileDown, Terminal, Briefcase } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function HeroButton() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <div className="flex flex-wrap items-center gap-3 mt-6">
      <a
        href={
          language === "id"
            ? "/assets/cv-edopriyatna-indonesia.pdf"
            : "/assets/cv-edopriyatna-inggris.pdf"
        }
        download
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center px-5 py-2.5 rounded-xl text-[var(--primary-foreground)] font-medium bg-[var(--primary)] hover:opacity-90 transition-all shadow-md cursor-pointer text-sm font-sans"
      >
        <FileDown size={18} className="mr-2" /> {t.hero.downloadCv}
      </a>

      <Link
        href="/projects"
        className="group flex items-center px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--foreground)] bg-[var(--card)]/60 hover:bg-[var(--card)] hover:border-[var(--foreground)] transition-all shadow-xs cursor-pointer text-sm font-sans"
      >
        <Terminal size={18} className="mr-2" /> {t.hero.myProjects}
      </Link>

      <Link
        href="#contact"
        className="group flex items-center px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--foreground)] bg-transparent hover:bg-[var(--card)] hover:border-[var(--foreground)] transition-all shadow-xs cursor-pointer text-sm font-sans"
      >
        <Briefcase size={18} className="mr-2 text-[var(--foreground)]" />
        <span>
          {language === "id" ? "Freelance & Kontrak" : "Freelance & Contract"}
        </span>
      </Link>
    </div>
  );
}
