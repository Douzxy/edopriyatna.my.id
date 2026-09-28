"use client";

import { motion } from "framer-motion";
import { FolderGit2, Trophy, Clock, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

export default function HeroStats() {
  const { language } = useLanguage();
  const t = dictionaries[language];

  const icons = [
    <FolderGit2 key="proj" className="w-5 h-5 text-[var(--foreground)]" />,
    <Trophy key="award" className="w-5 h-5 text-[var(--foreground)]" />,
    <Clock key="clock" className="w-5 h-5 text-[var(--foreground)]" />,
    <CheckCircle2 key="check" className="w-5 h-5 text-[var(--foreground)]" />,
  ];

  const stats = t.hero.stats || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full mt-10 pt-6 border-t border-[var(--border)] grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all duration-300 group"
        >
          <div className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] group-hover:scale-110 transition-transform">
            {icons[i] || <FolderGit2 className="w-5 h-5 text-[var(--foreground)]" />}
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-[var(--foreground)] tracking-tight">
              {stat.value}
            </div>
            <div className="text-xs text-[var(--muted-foreground)] font-medium leading-tight">
              {stat.label}
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
