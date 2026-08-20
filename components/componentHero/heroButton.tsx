"use client";

import Link from "next/link";
import { FileDown, Terminal } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function HeroButton() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-6">
      <a
        href={
          language === "id"
            ? "/assets/cv-edopriyatna-indonesia.pdf"
            : "/assets/cv-edopriyatna-inggris.pdf"
        }
        download
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center relative px-6 py-2 rounded-xl text-[var(--primary-foreground)] font-medium bg-[var(--primary)] hover:opacity-90 transition shadow-lg cursor-pointer"
      >
        <FileDown size={20} className="mr-2" /> {t.hero.downloadCv}
      </a>

      <Link
        href={"/projects"}
        className="group flex relative px-6 py-2 rounded-xl border border-[var(--primary)] text-[var(--foreground)] bg-transparent hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition shadow cursor-pointer"
      >
        <Terminal size={20} className="mr-2" /> {t.hero.myProjects}
      </Link>
    </div>
  );
}
