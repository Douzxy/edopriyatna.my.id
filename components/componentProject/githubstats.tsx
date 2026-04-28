import GitHubCalendar from "react-github-calendar";

export default function GithubStats() {
  return (
    <div className="relative z-10 mb-16 w-full my-24 overflow-x-auto max-w-6xl">
      <h2 className="text-2xl font-semibold text-[var(--secondary-foreground)] mb-4">
        GitHub Contributions:
      </h2>
      <div className="flex justify-center">
        <GitHubCalendar
          username="douzxy"
          blockSize={15}
          blockMargin={5}
          fontSize={16}
          theme={{
            dark: [
              "#161b22", // background
              "#22272e", // level 1 (sedikit lebih terang)
              "#3b424c", // level 2
              "#6e7681", // level 3
              "#f0f6fc", // level 4 (paling tinggi)
            ],
          }}
        />
      </div>
    </div>
  );
}
