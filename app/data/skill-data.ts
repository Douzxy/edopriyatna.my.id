export interface SkillItem {
  name: string;
  highlight?: boolean;
  desc?: {
    en: string;
    id: string;
  };
}

export interface SkillCategory {
  id: string;
  title: {
    en: string;
    id: string;
  };
  shortTitle: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  iconName: string;
  color: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: {
      en: "Backend Engineering",
      id: "Backend Engineering",
    },
    shortTitle: {
      en: "Backend",
      id: "Backend",
    },
    description: {
      en: "Developing server-side web applications, REST APIs, and secure authentication workflows.",
      id: "Mengembangkan aplikasi web server-side, REST API, dan alur autentikasi yang aman.",
    },
    iconName: "Server",
    color: "#10b981",
    skills: [
      { name: "Go (Golang)", highlight: true },
      { name: "Python & FastAPI", highlight: true },
      { name: "Laravel (PHP)", highlight: true },
      { name: "CodeIgniter (PHP)" },
      { name: "PHP (Native & OOP)", highlight: true },
      { name: "REST API Design", highlight: true },
      { name: "Authentication (Session / JWT / OAuth)" },
      { name: "Node.js" },
    ],
  },
  {
    id: "frontend",
    title: {
      en: "Frontend Engineering",
      id: "Frontend Engineering",
    },
    shortTitle: {
      en: "Frontend",
      id: "Frontend",
    },
    description: {
      en: "Building responsive, accessible, and fast interfaces with modern React and TypeScript.",
      id: "Membangun antarmuka responsif, aksesibel, dan cepat dengan React modern dan TypeScript.",
    },
    iconName: "Layout",
    color: "#3b82f6",
    skills: [
      { name: "Next.js", highlight: true },
      { name: "React", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Tailwind CSS", highlight: true },
      { name: "JavaScript (ES6+)" },
      { name: "HTML5 & CSS3" },
    ],
  },
  {
    id: "database",
    title: {
      en: "Database & Data Layer",
      id: "Database & Data",
    },
    shortTitle: {
      en: "Database",
      id: "Database",
    },
    description: {
      en: "Designing relational schemas, managing migrations, and tuning queries for production workloads.",
      id: "Merancang skema relasional, mengelola migrasi, dan optimasi query untuk beban produksi.",
    },
    iconName: "Database",
    color: "#8b5cf6",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "Redis (Cache & Streams)", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "Supabase", highlight: true },
      { name: "Database Schema Design", highlight: true },
      { name: "Query Optimization" },
    ],
  },
  {
    id: "infra",
    title: {
      en: "Infrastructure & DevOps",
      id: "Infrastruktur & DevOps",
    },
    shortTitle: {
      en: "DevOps & VPS",
      id: "DevOps & VPS",
    },
    description: {
      en: "Provisioning Linux VPS servers, containerizing apps with Docker, and managing production deployments.",
      id: "Mengelola server Linux VPS, kontainerisasi dengan Docker, dan deployment aplikasi produksi.",
    },
    iconName: "Cloud",
    color: "#f59e0b",
    skills: [
      { name: "Linux VPS (Ubuntu)", highlight: true },
      { name: "Docker & Docker Compose", highlight: true },
      { name: "Nginx Reverse Proxy", highlight: true },
      { name: "Cloudflare (DNS & R2)" },
      { name: "SSL/TLS & Automated Backups" },
      { name: "Vercel" },
    ],
  },
  {
    id: "systems",
    title: {
      en: "Engineering & Business Systems",
      id: "Sistem Bisnis & Tools",
    },
    shortTitle: {
      en: "Systems & Tools",
      id: "Sistem & Tools",
    },
    description: {
      en: "Shipping practical business software and integrating external APIs with clean version control.",
      id: "Membangun sistem operasional bisnis serta integrasi API pihak ketiga dengan alur kerja Git yang rapi.",
    },
    iconName: "Wrench",
    color: "#64748b",
    skills: [
      { name: "Git & GitHub", highlight: true },
      { name: "Postman (API Testing)", highlight: true },
      { name: "ERP & HRIS Workflows", highlight: true },
      { name: "Inventory & Billing Systems" },
      { name: "Payment & Third-Party APIs" },
    ],
  },
];

// Preserved flat array for backward compatibility with project cards lookups
export const skills = [
  { title: "Next.js", image: "/images/nextjs-icon.png" },
  { title: "React", image: "/images/react-icon.png" },
  { title: "React.js", image: "/images/react-icon.png" },
  { title: "TypeScript", image: "/images/typescript-icon.png" },
  { title: "JavaScript", image: "/images/javascript-icon.png" },
  { title: "JavaScript (ES6+)", image: "/images/javascript-icon.png" },
  { title: "Tailwind CSS", image: "/images/tailwind-icon.png" },
  { title: "Bootstrap", image: "/images/bootstrap-icon.png" },
  { title: "Vite.js", image: "/images/vite-icon.png" },
  { title: "HTML5", image: "/images/html-icon.png" },
  { title: "HTML", image: "/images/html-icon.png" },
  { title: "CSS3", image: "/images/css-icon.png" },
  { title: "CSS", image: "/images/css-icon.png" },
  { title: "Laravel", image: "/images/laravel-icon.png" },
  { title: "Laravel (PHP)", image: "/images/laravel-icon.png" },
  { title: "Node.js", image: "/images/node-js-icon.png" },
  { title: "Python", image: "/images/python-icon.png" },
  { title: "PHP", image: "/images/php-icon.png" },
  { title: "PostgreSQL", image: "/images/postgresql-icon.png" },
  { title: "MySQL", image: "/images/mysql-icon.png" },
  { title: "Supabase", image: "/images/supabase-icon.png" },
  { title: "Redis", image: "/images/redis-icon.svg" },
  { title: "Docker", image: "/images/docker-icon.png" },
  { title: "Linux", image: "/images/linux-icon.png" },
  { title: "Nginx", image: "/images/nginx-icon.png" },
  { title: "Git", image: "/images/git-icon.png" },
  { title: "GitHub", image: "/images/github-icon.png" },
  { title: "Figma", image: "/images/figma-icon.png" },
  { title: "Shadcn UI", image: "/images/shadcn-icon.png" },
  { title: "TanStack", image: "/images/tanstack-icon.png" },
  { title: "Prisma", image: "/images/prisma-icon.png" },
  { title: "FastAPI", image: "/images/fastapi-icon.svg" },
  { title: "Postman", image: "/images/postman-icon.png" },
  { title: "Go", image: "/images/go-icon.svg" },
  { title: "Golang", image: "/images/go-icon.svg" },
  { title: "Linux VPS", image: "/images/linux-icon.png" },
  { title: "Cloudflare", image: "/images/cloudflare-icon.svg" },
  { title: "Filament", image: "/images/filament-icon.svg" },
  { title: "Framer Motion", image: "/images/framer-motion-icon.svg" },
  { title: "PHPUnit", image: "/images/phpunit-icon.svg" },
];
