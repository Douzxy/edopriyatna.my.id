"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { certifications } from "@/app/data/certification-data";
import { achievements } from "@/app/data/achievement-data";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";

export default function Certification({
  showCertifications = true,
  limitAchievements = 0,
}: {
  showCertifications?: boolean;
  limitAchievements?: number;
}) {
  const { language } = useLanguage();
  const [selectedItem, setSelectedItem] = useState<{
    data: (typeof certifications)[0] | (typeof achievements)[0];
    layoutId: string;
  } | null>(null);

  const sectionTitle =
    language === "en"
      ? "Certifications & Achievements"
      : "Sertifikasi & Prestasi";
  const sectionDesc =
    language === "en"
      ? "Professional certifications and awards that validate my skills and expertise."
      : "Sertifikasi profesional dan penghargaan yang memvalidasi keterampilan dan keahlian saya.";

  // Use imported achievements data directly
  let achievementsList = achievements;

  if (limitAchievements > 0) {
    achievementsList = achievementsList.slice(0, limitAchievements);
  }

  // Use imported certifications data directly
  const certList = certifications;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold text-[var(--secondary-foreground)] mb-4">
          {sectionTitle}
        </h2>
        <p className="text-base sm:text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
          {sectionDesc}
        </p>
      </div>

      <div className="space-y-16">
        {/* Achievements Section */}
        {achievementsList.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-6 text-center">
              {language === "en" ? "Achievements" : "Prestasi"}
            </h3>
            <div
              className={
                achievementsList.length <= 2
                  ? "flex flex-wrap justify-center gap-8"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              }
            >
              {achievementsList.map((cert, index) => (
                <div
                  key={`ach-${index}`}
                  className={
                    achievementsList.length <= 2
                      ? "w-full max-w-[350px]"
                      : "w-full h-full"
                  }
                >
                  <CertificationCard
                    cert={cert}
                    language={language}
                    onClick={() =>
                      setSelectedItem({ data: cert, layoutId: `ach-${index}` })
                    }
                    layoutId={`ach-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications Section */}
        {showCertifications && certList.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-6 text-center">
              {language === "en" ? "Certifications" : "Sertifikasi"}
            </h3>
            <div
              className={
                certList.length <= 2
                  ? "flex flex-wrap justify-center gap-8"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              }
            >
              {certList.map((cert, index) => (
                <div
                  key={`cert-${index}`}
                  className={
                    certList.length <= 2
                      ? "w-full max-w-[350px]"
                      : "w-full h-full"
                  }
                >
                  <CertificationCard
                    cert={cert}
                    language={language}
                    onClick={() =>
                      setSelectedItem({ data: cert, layoutId: `cert-${index}` })
                    }
                    layoutId={`cert-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 text-left">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div
              layoutId={selectedItem.layoutId}
              className="relative w-full max-w-6xl bg-[var(--card)] rounded-2xl overflow-hidden shadow-2xl border border-[var(--border)] flex flex-col md:flex-row max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 " />
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-3/5 bg-black/50 p-6 flex items-center justify-center relative min-h-[300px] md:min-h-full">
                <div className="relative w-full h-full min-h-[250px] md:h-auto aspect-[4/3] shadow-2xl rounded-lg overflow-hidden border border-white/5">
                  <Image
                    src={selectedItem.data.image || "/images/placeholder.jpg"}
                    alt={selectedItem.data.title[language]}
                    fill
                    className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Modal Details */}
              <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col bg-[var(--card)] overflow-y-auto">
                <p className="text-xs font-mono text-[var(--muted-foreground)] mb-2 uppercase tracking-wider">
                  {selectedItem.data.credentialId !== "-"
                    ? selectedItem.data.credentialId
                    : ""}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-[var(--foreground)] mb-2 leading-snug">
                  {selectedItem.data.title[language]}
                </h2>
                <p className="text-base text-[var(--primary)] mb-6 font-medium">
                  {selectedItem.data.issuer[language]}
                </p>

                <div className="space-y-4">
                  {"description" in selectedItem.data && selectedItem.data.description && (
                    <div>
                      <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest font-semibold block mb-1">
                        {language === "id" ? "Ruang Lingkup & Pengujian" : "Scope & Evaluation"}
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed bg-[var(--muted)]/40 p-3 rounded-xl border border-[var(--border)]">
                        {selectedItem.data.description[language]}
                      </p>
                    </div>
                  )}

                  <div>
                    <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest font-semibold block mb-1">
                      Type
                    </span>
                    <span className="inline-block px-2 py-1 rounded bg-[var(--muted)]/50 border border-[var(--border)] text-xs text-[var(--foreground)]">
                      {selectedItem.data.type?.[language]}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest font-semibold block mb-1">
                      Category
                    </span>
                    <p className="text-sm text-[var(--foreground)]">
                      {selectedItem.data.category?.[language]}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest font-semibold block mb-1">
                      Issue Date
                    </span>
                    <p className="text-sm text-[var(--foreground)] font-mono">
                      {selectedItem.data.issueDate?.[language] ||
                        selectedItem.data.date[language]}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-8">
                  {selectedItem.data.credentialUrl ? (
                    <a
                      href={selectedItem.data.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[var(--primary)] font-bold text-sm hover:opacity-90 transition-colors shadow-lg text-white"
                    >
                      Credential URL <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] font-bold text-sm cursor-not-allowed border border-[var(--border)]"
                    >
                      No Credential URL
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-component for Card
interface CertificationCardProps {
  cert: (typeof certifications)[0] | (typeof achievements)[0];
  language: "en" | "id";
  onClick: () => void;
  layoutId: string;
}

function CertificationCard({ cert, language, onClick, layoutId }: CertificationCardProps) {
  return (
    <motion.div
      layoutId={layoutId}
      className="group relative bg-[var(--card)] rounded-xl overflow-hidden border border-[var(--border)] hover:border-[var(--primary)]/50 transition-colors shadow-lg flex flex-col cursor-pointer h-full"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
    >
      {/* Image Preview */}
      <div className="relative w-full aspect-[16/10] bg-[var(--muted)] overflow-hidden">
        <Image
          src={cert.image || "/images/placeholder.jpg"}
          alt={cert.title[language]}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="text-white font-medium text-sm flex items-center gap-2 border border-white/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
            View detail <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[10px] text-[var(--muted-foreground)] font-mono mb-2 uppercase tracking-wide">
          {cert.credentialId !== "-" ? cert.credentialId : ""}
        </p>
        <h3 className="text-base font-bold text-[var(--foreground)] leading-snug mb-2 line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
          {cert.title[language]}
        </h3>
        <p className="text-xs text-[var(--muted-foreground)] mb-2 line-clamp-1 font-medium">
          {cert.issuer[language]}
        </p>
        {"description" in cert && cert.description && (
          <p className="text-xs text-[var(--muted-foreground)]/90 mb-3 line-clamp-2 leading-relaxed">
            {cert.description[language]}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between">
          <span className="px-2 py-0.5 rounded bg-[var(--muted)]/50 border border-[var(--border)] text-[10px] text-[var(--foreground)]">
            {cert.category?.[language] || "Tech"}
          </span>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            {cert.issueDate?.[language]?.split(" ")[0] ||
              cert.date[language].split(" ")[0]}{" "}
            {cert.issueDate?.[language]?.split(" ")[1] || ""}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
