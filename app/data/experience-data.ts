export const experiences = [
  {
    role: "Staff ICT",
    company: "Student One Islamic School",
    period: { en: "2025 - Present", id: "2025 - Sekarang" },
    description: {
      en: "Supporting academic programs and managing digital platforms. Building internal tools and maintaining school information systems.",
      id: "Mendukung program akademik dan mengelola platform digital. Membangun tools internal dan memelihara sistem informasi sekolah.",
    },
    type: "work" as const,
  },
  {
    role: {
      en: "Software Engineering Student",
      id: "Siswa Rekayasa Perangkat Lunak",
    },
    company: "SMK Al Amanah",
    period: "2022 - 2025",
    description: {
      en: "Studied programming, databases, web development, and software engineering principles.",
      id: "Mempelajari pemrograman, database, pengembangan web, dan prinsip rekayasa perangkat lunak.",
    },
    type: "education" as const,
  },
];
