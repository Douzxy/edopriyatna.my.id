import GitHubCalendar from "react-github-calendar";
import { useTheme } from "@/components/theme-provider";

export default function GithubStats() {
  const { theme } = useTheme();

  return (
    <div className="relative z-10 mb-16 w-full my-24 overflow-x-auto max-w-6xl">
      <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">
        GitHub Contributions:
      </h2>
      <div className="flex justify-center p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-md">
        <GitHubCalendar
          username="douzxy"
          blockSize={15}
          blockMargin={5}
          fontSize={16}
          colorScheme={theme}
        />
      </div>
    </div>
  );
}
