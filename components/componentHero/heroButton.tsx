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
        href="/assets/EdoPriyatna-CV.pdf"
        download
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center relative px-6 py-2 rounded-xl text-white font-medium bg-primary hover:bg-[var(--muted)] transition shadow-lg cursor-pointer"
      >
        <FileDown size={20} className="mr-2" /> {t.hero.downloadCv}
      </a>

      <Link
        href={"/projects"}
        className="group flex relative px-6 py-2 rounded-xl border border-primary text-primary bg-transparent hover:bg-primary hover:text-white transition shadow cursor-pointer"
      >
        <Terminal size={20} className="mr-2" /> {t.hero.myProjects}
      </Link>
    </div>
  );
}
