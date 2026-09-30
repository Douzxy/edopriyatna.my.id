import Link from "next/link";
import { motion } from "framer-motion";
import { workExperience, education } from "@/app/data/experience-data";
import { Briefcase, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { useViewMode } from "@/components/view-mode-provider";

// Helper to calculate duration
function calculateDuration(
  startDateStr: string,
  endDateStr: string,
  lang: "en" | "id",
) {
  // Parse "Jun 2025" -> Date
  const start = new Date(startDateStr);
  const end =
    endDateStr === "Present" || endDateStr === "Sekarang"
      ? new Date()
      : new Date(endDateStr);

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));

  const years = Math.floor(diffMonths / 12);
  const months = diffMonths % 12;

  if (lang === "id") {
    let result = "";
    if (years > 0) result += `${years} Tahun `;
    if (months > 0) result += `${months} Bulan`;
    return result.trim() || "< 1 Bulan";
  } else {
    let result = "";
    if (years > 0) result += `${years} Year${years > 1 ? "s" : ""} `;
    if (months > 0) result += `${months} Month${months > 1 ? "s" : ""}`;
    return result.trim() || "< 1 Month";
  }
}

// Add preview prop
export default function ExperienceEducation({
  preview = false,
}: {
  preview?: boolean;
}) {
  const { viewMode } = useViewMode();
  const { language } = useLanguage();
  const lang = language === "id" ? "id" : "en";

  return (
    <section>
      <div className="flex flex-col items-center gap-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/5 text-xs font-medium text-[var(--foreground)] shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[var(--muted-foreground)]">
            {lang === "id" ? "Fokus Saat Ini:" : "Current Focus:"}
          </span>
          <span className="font-semibold text-[var(--foreground)]">
            Fullstack Architecture · Business Systems · Linux Infrastructure · Automation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] text-center tracking-tight">
          {lang === "id" ? "Pengalaman & Pendidikan" : "Experience & Education"}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--muted-foreground)] text-center max-w-xl">
          {lang === "id"
            ? "Rekam jejak implementasi sistem produksi, administrasi infrastruktur Linux, dan fondasi akademis."
            : "Proven track record in production system implementation, Linux infrastructure management, and academic foundation."}
        </p>
      </div>

      {viewMode === "visual" ? (
        <>
          <div className="relative max-w-5xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--primary)]/50 to-transparent" />

            <div className="space-y-12">
              {[
                ...(preview ? workExperience.slice(0, 1) : workExperience).map(
                  (w) => ({
                    ...w,
                    category: "Experience" as const,
                  }),
                ),
                ...(preview ? education.slice(0, 1) : education).map(
                  (e) => ({ ...e, category: "Education" as const }),
                ),
              ].map((item, index) => {
                const isWork = "role" in item;
                // START LEFT (index 0), then RIGHT (index 1)
                const isRight = index % 2 !== 0;

                // Resolve localized strings safely
                // Work: Title=Company, Subtitle=Role
                // Edu: Title=Institution, Subtitle=Degree
                const headerTitle = isWork ? item.company : item.institution;
                const subHeader = isWork ? item.role[lang] : item.degree[lang];

                // Modality (Work) or Field (Education)
                const details = isWork ? item.modality[lang] : item.field[lang];

                const periodObj = item.period;
                const periodText =
                  typeof periodObj === "object" ? periodObj[lang] : periodObj;

                // Calculate Duration dynamically
                let duration =
                  isWork && item.duration ? item.duration[lang] : null;

                // Force calculation if "Present" or empty duration for active role
                const periodEn =
                  typeof periodObj === "object" ? periodObj.en : periodObj;
                const periodId =
                  typeof periodObj === "object" ? periodObj.id : periodObj;

                if (
                  isWork &&
                  ((periodEn && periodEn.includes("Present")) ||
                    (periodId && periodId.includes("Sekarang")) ||
                    !duration)
                ) {
                  const startDate = (periodEn || periodId).split("-")[0].trim();
                  duration = calculateDuration(
                    startDate,
                    lang === "id" ? "Sekarang" : "Present",
                    lang,
                  );
                }

                // Handle types/GPA/status safely
                let typeLabel = null;
                if (isWork && item.type) {
                  typeLabel = item.type[lang];
                } else if (!isWork && item.gpa && item.gpa !== "-") {
                  const label = lang === "id" ? "IPK" : "GPA";
                  typeLabel = `${label}: ${item.gpa}`;
                } else if (!isWork && item.status) {
                  typeLabel = item.status[lang] || item.status.en;
                }

                const logo = item.logo;
                const url = item.url || "#";

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className={`relative flex items-start gap-6 ${
                      isRight ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--primary)] border-2 border-[var(--background)] shadow-lg z-10 ring-4 ring-[var(--primary)]/20" />

                    {/* Content Wrapper */}
                    <div
                      className={`ml-14 sm:ml-0 sm:w-[45%] ${
                        isRight ? "sm:ml-auto" : "sm:mr-auto"
                      }`}
                    >
                      {/* Category Label */}
                      <div className="mb-2 text-sm font-bold uppercase tracking-wider text-[var(--primary)] text-left ml-1">
                        {item.category}
                      </div>

                      <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all duration-300 shadow-lg group flex flex-col items-start text-left">
                        {/* Header: Logo & Badge */}
                        <div className="flex items-center gap-3 mb-4 w-full flex-row">
                          <div className="w-12 h-12 shrink-0 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-sm border border-[var(--border)]">
                            {logo ? (
                              <Image
                                src={logo}
                                alt={headerTitle}
                                width={48}
                                height={48}
                                className="object-contain w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300"
                              />
                            ) : (
                              <Briefcase className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] whitespace-nowrap">
                            {periodText}
                          </span>
                        </div>

                        {/* Title (Company/Institution) -> Linked */}
                        <Link
                          href={url}
                          target="_blank"
                          className="text-xl font-bold text-[var(--foreground)] hover:text-[var(--primary)] hover:underline decoration-[var(--primary)] underline-offset-4 transition-colors block"
                        >
                          {headerTitle}
                        </Link>

                        {/* Subtitle (Role/Degree) */}
                        <div className="text-base font-medium text-[var(--foreground)]/80 mt-1">
                          {subHeader}
                        </div>

                        {/* Details (Location, etc.) */}
                        <div className="flex flex-col gap-1 mt-3 text-sm text-[var(--muted-foreground)] items-start">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{item.location}</span>
                          </div>

                          {details && (
                            <div className="flex items-center gap-1.5 text-xs text-[var(--foreground)] opacity-80">
                              <span>• {details}</span>
                            </div>
                          )}

                          {typeLabel && (
                            <div className="flex items-center gap-2 mt-1">
                              <span className="px-2 py-0.5 rounded bg-[var(--muted)]/50 border border-[var(--border)] text-xs text-[var(--foreground)]">
                                {typeLabel}
                              </span>
                            </div>
                          )}

                          {duration && (
                            <div className="flex items-center gap-1.5 text-xs text-[var(--primary)] mt-1 font-medium">
                              <Clock className="w-3 h-3" />
                              {duration}
                            </div>
                          )}
                        </div>

                        {/* Achievements Bullet Points */}
                        {isWork && "achievements" in item && item.achievements && (
                          <div className="mt-4 pt-3 border-t border-[var(--border)] w-full">
                            <ul className="space-y-2 text-xs text-[var(--foreground)]/90">
                              {(item.achievements[lang] || item.achievements.en).map(
                                (achievement: string, aIdx: number) => (
                                  <li key={aIdx} className="flex items-start gap-2 leading-relaxed">
                                    <span className="text-[var(--primary)] font-bold text-sm leading-none mt-0.5">▹</span>
                                    <span>{achievement}</span>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-8">
          {/* Experience File */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl mx-auto w-full bg-[var(--card)] rounded-xl overflow-hidden border border-[var(--border)] shadow-2xl"
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-[var(--muted)]/50 border-b border-[var(--border)]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="ml-4 text-xs text-[var(--muted-foreground)] font-mono">
                data/experience.ts
              </div>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed text-[var(--foreground)]">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">experience</span> ={" "}
                {JSON.stringify(workExperience, null, 2)}
              </pre>
            </div>
          </motion.div>

          {/* Education File */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto w-full bg-[var(--card)] rounded-xl overflow-hidden border border-[var(--border)] shadow-2xl"
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-[var(--muted)]/50 border-b border-[var(--border)]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="ml-4 text-xs text-[var(--muted-foreground)] font-mono">
                data/education.ts
              </div>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed text-[var(--foreground)]">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">education</span> ={" "}
                {JSON.stringify(education, null, 2)}
              </pre>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
