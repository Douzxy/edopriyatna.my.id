import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Download, FileBox } from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Materi Kelas",
  description: "Unduh file materi pembelajaran",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ponytail: reads static files from public/files/vis at build time; move to cloud storage when runtime upload without redeploy is needed.
function getVisFiles() {
  const dir = path.join(process.cwd(), "public", "files", "vis");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((name) => !name.startsWith("."))
    .map((name) => {
      const stat = fs.statSync(path.join(dir, name));
      return { name, size: stat.size, mtimeMs: stat.mtimeMs, isFile: stat.isFile() };
    })
    .filter((item) => item.isFile)
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
}

export default function VisPage() {
  const files = getVisFiles();

  return (
    <main className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 shadow-sm">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="text-2xl font-bold tracking-tight">File Materi</h1>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Klik tombol unduh, lalu buka di Scratch melalui menu{" "}
            <span className="font-semibold text-[var(--foreground)]">
              File &gt; Load from your computer
            </span>
            .
          </p>
        </header>

        {files.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--muted-foreground)]">
            Belum ada file tersedia.
          </p>
        ) : (
          <ul className="space-y-3">
            {files.map((file, idx) => (
              <li
                key={file.name}
                className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 p-4 transition-colors hover:bg-[var(--muted)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)]">
                    <FileBox className="h-5 w-5 text-[var(--foreground)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{file.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {formatBytes(file.size)}
                    </p>
                  </div>
                </div>

                <a
                  id={`download-vis-${idx}`}
                  href={`/files/vis/${encodeURIComponent(file.name)}`}
                  download={file.name}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--foreground)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-85"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
