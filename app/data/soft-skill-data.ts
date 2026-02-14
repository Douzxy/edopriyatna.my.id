import {
  Users,
  MessageSquare,
  Lightbulb,
  Clock,
  Target,
  Heart,
} from "lucide-react";

export const softSkills = [
  {
    title: { en: "Communication", id: "Komunikasi" },
    description: {
      en: "Clear and effective in conveying ideas to teams and clients.",
      id: "Jelas dan efektif dalam menyampaikan ide kepada tim dan klien.",
    },
    icon: "MessageSquare",
  },
  {
    title: { en: "Teamwork", id: "Kerja Sama Tim" },
    description: {
      en: "Strong collaborator who thrives in team-based environments.",
      id: "Kolaborator yang kuat dan berkembang di lingkungan berbasis tim.",
    },
    icon: "Users",
  },
  {
    title: { en: "Problem Solving", id: "Pemecahan Masalah" },
    description: {
      en: "Analytical thinker who enjoys finding creative solutions.",
      id: "Pemikir analitis yang menikmati menemukan solusi kreatif.",
    },
    icon: "Lightbulb",
  },
  {
    title: { en: "Time Management", id: "Manajemen Waktu" },
    description: {
      en: "Able to prioritize and deliver projects on schedule.",
      id: "Mampu memprioritaskan dan menyelesaikan proyek tepat waktu.",
    },
    icon: "Clock",
  },
  {
    title: { en: "Adaptability", id: "Adaptabilitas" },
    description: {
      en: "Quick to learn and adapt to new technologies and workflows.",
      id: "Cepat belajar dan beradaptasi dengan teknologi dan alur kerja baru.",
    },
    icon: "Target",
  },
  {
    title: { en: "Passion", id: "Semangat" },
    description: {
      en: "Genuinely passionate about technology and continuous improvement.",
      id: "Benar-benar bersemangat tentang teknologi dan peningkatan berkelanjutan.",
    },
    icon: "Heart",
  },
];

export const softSkillIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  MessageSquare,
  Users,
  Lightbulb,
  Clock,
  Target,
  Heart,
};
