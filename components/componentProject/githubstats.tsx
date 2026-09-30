"use client";

import { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";
import { useTheme } from "@/components/theme-provider";
import { Github, ArrowUpRight } from "lucide-react";

interface Activity {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionData {
  total: number;
  contributions: Activity[];
}

export default function GithubStats() {
  const { theme } = useTheme();
  const [data, setData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadContributions() {
      try {
        const res = await fetch("/api/github-contributions?username=Douzxy");
        if (res.ok) {
          const json = await res.json();
          if (isMounted) setData(json);
        }
      } catch (err) {
        console.error("Failed to load GitHub stats:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadContributions();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative z-10 w-full overflow-x-auto max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] tracking-tight">
            GitHub Activity & Open Source
          </h2>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-1">
            Open-source repositories, engineering experiments, and daily production commits.
          </p>
        </div>
        <a
          href="https://github.com/douzxy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] text-[var(--foreground)] transition-all shrink-0 group w-fit shadow-xs"
        >
          <Github className="w-4 h-4" />
          <span>View GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <div className="flex justify-center p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-md">
        {loading || !data ? (
          <div className="animate-pulse flex flex-col items-center justify-center py-8 w-full">
            <div className="h-32 w-full bg-[var(--muted)]/40 rounded-xl mb-4" />
            <span className="text-sm text-[var(--muted-foreground)]">
              Memuat data kontribusi GitHub...
            </span>
          </div>
        ) : (
          <ActivityCalendar
            data={data.contributions}
            totalCount={data.total}
            colorScheme={theme}
            blockSize={15}
            blockMargin={5}
            fontSize={16}
            labels={{
              totalCount: "{{count}} contributions in the last year",
            }}
          />
        )}
      </div>
    </div>
  );
}
