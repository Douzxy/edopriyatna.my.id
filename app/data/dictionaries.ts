export const dictionaries = {
  en: {
    // Navbar
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },

    // Hero
    hero: {
      greeting: "Hello, my name is",
      description:
        "I'm a passionate Full Stack Developer focused on building clean, scalable, and user-centric web applications.",
      downloadCv: "Download CV",
      myProjects: "My Projects",
    },

    // About
    about: {
      title: "About Me",
      description:
        "I'm a dedicated and creative full-stack web developer with a strong passion for building user-friendly, efficient, and impactful web applications. My coding journey began with curiosity and has grown into a professional path fueled by constant learning and real-world project experience.",
      experience: "Experience",
      achievements: "Achievements",
      showMore: "Show More",
    },

    // Experience data
    experienceData: [
      {
        role: "Staff ICT",
        company: "Student One Islamic School",
        period: "2025 - Present",
        description:
          "Supporting academic programs and managing digital platforms.",
      },
    ],

    // Achievements data
    achievementsData: [
      {
        title: "3rd Place LKS IT Software Solution for Business",
        event: "Banten Province",
        year: "2025",
      },
      {
        title: "1st Place LKS IT Software Solution for Business",
        event: "South Tangerang City",
        year: "2025",
      },
    ],

    // Projects
    projects: {
      title: "My Projects",
      description:
        "Some of the projects I have worked on include web application development, API integration, and designing interactive user interfaces. I continuously learn and improve my skills in the world of web development.",
      subtitle: "Projects:",
      showMore: "Show More",
    },

    // Skills
    skills: {
      title: "My Skills:",
      showMore: "Show More",
      minimize: "Minimize",
    },

    // Soft Skills
    softSkills: {
      title: "Soft Skills",
      description:
        "Beyond technical expertise, these interpersonal skills help me collaborate effectively and deliver great results.",
    },

    // Contact
    contact: {
      title: "Contact Me",
      description:
        "I'm always open to connect, collaborate, or simply chat. Reach me through any platform below.",
    },

    // Footer
    footer: {
      branding:
        "Fullstack Developer & Creative Technologist. Passionate about tech, design, and collaboration.",
      quickLinks: "Quick Links",
      findMe: "Find Me On",
      copyright: "All rights reserved.",
    },

    // Loading
    loading: "Loading Portfolio...",
  },

  id: {
    // Navbar
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      contact: "Kontak",
    },

    // Hero
    hero: {
      greeting: "Halo, nama saya",
      description:
        "Saya seorang Full Stack Developer yang bersemangat, berfokus pada pembuatan aplikasi web yang bersih, skalabel, dan berpusat pada pengguna.",
      downloadCv: "Unduh CV",
      myProjects: "Proyek Saya",
    },

    // About
    about: {
      title: "Tentang Saya",
      description:
        "Saya adalah web developer full-stack yang berdedikasi dan kreatif dengan semangat yang kuat untuk membangun aplikasi web yang ramah pengguna, efisien, dan berdampak. Perjalanan coding saya dimulai dari rasa ingin tahu dan telah berkembang menjadi jalur profesional yang didorong oleh pembelajaran terus-menerus dan pengalaman proyek nyata.",
      experience: "Pengalaman",
      achievements: "Prestasi",
      showMore: "Selengkapnya",
    },

    // Experience data
    experienceData: [
      {
        role: "Staff ICT",
        company: "Student One Islamic School",
        period: "2025 - Sekarang",
        description:
          "Mendukung program akademik dan mengelola platform digital.",
      },
    ],

    // Achievements data
    achievementsData: [
      {
        title: "Juara 3 LKS IT Software Solution for Business",
        event: "Provinsi Banten",
        year: "2025",
      },
      {
        title: "Juara 1 LKS IT Software Solution for Business",
        event: "Kota Tangerang Selatan",
        year: "2025",
      },
    ],

    // Projects
    projects: {
      title: "Proyek Saya",
      description:
        "Beberapa proyek yang telah saya kerjakan meliputi pengembangan aplikasi web, integrasi API, dan perancangan antarmuka pengguna yang interaktif. Saya terus belajar dan meningkatkan keterampilan saya di dunia pengembangan web.",
      subtitle: "Proyek:",
      showMore: "Selengkapnya",
    },

    // Skills
    skills: {
      title: "Keahlian Saya:",
      showMore: "Selengkapnya",
      minimize: "Sembunyikan",
    },

    // Soft Skills
    softSkills: {
      title: "Keterampilan Lunak",
      description:
        "Selain keahlian teknis, keterampilan interpersonal ini membantu saya berkolaborasi secara efektif dan memberikan hasil yang terbaik.",
    },

    // Contact
    contact: {
      title: "Hubungi Saya",
      description:
        "Saya selalu terbuka untuk terhubung, berkolaborasi, atau sekadar mengobrol. Hubungi saya melalui platform di bawah ini.",
    },

    // Footer
    footer: {
      branding:
        "Fullstack Developer & Creative Technologist. Bersemangat dalam teknologi, desain, dan kolaborasi.",
      quickLinks: "Tautan Cepat",
      findMe: "Temukan Saya Di",
      copyright: "Hak cipta dilindungi.",
    },

    // Loading
    loading: "Memuat Portofolio...",
  },
} as const;

export type Dictionary = (typeof dictionaries)["en"];
