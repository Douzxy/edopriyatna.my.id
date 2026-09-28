"use client";

import { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";
import { useTheme } from "@/components/theme-provider";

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
    <div className="relative z-10 mb-16 w-full my-24 overflow-x-auto max-w-6xl">
      <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">
        GitHub Contributions:
      </h2>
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
