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
      en: "Building responsive, accessible, and high-performance interactive user interfaces.",
      id: "Membangun antarmuka interaktif yang responsif, aksesibel, dan berkinerja tinggi.",
    },
    iconName: "Layout",
    color: "#3b82f6",
    skills: [
      { name: "React.js", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "JavaScript (ES6+)" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS", highlight: true },
      { name: "Bootstrap" },
      { name: "Vite.js" },
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend & Architecture",
      id: "Backend & Arsitektur",
    },
    shortTitle: {
      en: "Backend",
      id: "Backend",
    },
    description: {
      en: "Developing robust server-side APIs, secure auth pipelines, and backend services.",
      id: "Mengembangkan REST API yang tangguh, sistem autentikasi aman, dan layanan server.",
    },
    iconName: "Server",
    color: "#10b981",
    skills: [
      { name: "Laravel (PHP)", highlight: true },
      { name: "Node.js", highlight: true },
      { name: "REST API", highlight: true },
      { name: "Python (Web Scraping & Automation)", highlight: true },
      { name: "Playwright" },
      { name: "JWT Authentication" },
      { name: "OAuth Authentication" },
    ],
  },
  {
    id: "database",
    title: {
      en: "Database & Storage",
      id: "Database & Penyimpanan",
    },
    shortTitle: {
      en: "Database",
      id: "Database",
    },
    description: {
      en: "Designing normalized schemas, query tuning, relational and NoSQL data stores.",
      id: "Merancang skema relasional teroptimasi, query tuning, dan manajemen data NoSQL.",
    },
    iconName: "Database",
    color: "#8b5cf6",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "Supabase", highlight: true },
      { name: "Redis", highlight: true },
      { name: "MongoDB" },
      { name: "Firebase" },
      { name: "Database Design", highlight: true },
      { name: "Query Optimization" },
    ],
  },
  {
    id: "cloud",
    title: {
      en: "Cloud & DevOps Deployment",
      id: "Cloud & Deployment Server",
    },
    shortTitle: {
      en: "Cloud & DevOps",
      id: "Cloud & Server",
    },
    description: {
      en: "Infrastructure orchestration, Linux VPS provisioning, CDN tuning, and SSL pipelines.",
      id: "Manajemen infrastruktur server, VPS Linux Ubuntu, optimasi CDN, dan instalasi SSL.",
    },
    iconName: "Cloud",
    color: "#f59e0b",
    skills: [
      { name: "VPS Deployment (Ubuntu/Linux)", highlight: true },
      { name: "Cloudflare & DNS Config", highlight: true },
      { name: "Cloudflare R2 Storage", highlight: true },
      { name: "Vercel & Netlify" },
      { name: "cPanel Hosting" },
      { name: "Domain & DNS Configuration" },
      { name: "SSL / TLS Security Configuration" },
    ],
  },
  {
    id: "enterprise",
    title: {
      en: "Business & Enterprise Systems",
      id: "Sistem Bisnis & Enterprise",
    },
    shortTitle: {
      en: "Enterprise",
      id: "Enterprise",
    },
    description: {
      en: "Designing scalable enterprise solutions for core business operations and transactions.",
      id: "Merancang solusi perangkat lunak untuk operasional bisnis, transaksi, dan skala enterprise.",
    },
    iconName: "Building2",
    color: "#ef4444",
    skills: [
      { name: "ERP Systems", highlight: true },
      { name: "CRM Development", highlight: true },
      { name: "Inventory Management", highlight: true },
      { name: "POS (Point of Sale)", highlight: true },
      { name: "Multi-tenant Architecture", highlight: true },
      { name: "E-Commerce Platforms" },
      { name: "Booking Systems" },
      { name: "Payment Gateway Integration" },
    ],
  },
  {
    id: "automation",
    title: {
      en: "Automation & Integration",
      id: "Otomasi & Integrasi API",
    },
    shortTitle: {
      en: "Automation",
      id: "Otomasi",
    },
    description: {
      en: "Eliminating manual bottlenecks with automated workflows and multi-party API integrations.",
      id: "Menghilangkan proses manual lewat alur kerja otomatis dan integrasi API pihak ketiga.",
    },
    iconName: "Cpu",
    color: "#06b6d4",
    skills: [
      { name: "n8n Workflow Automation", highlight: true },
      { name: "Payment Gateway Integration", highlight: true },
      { name: "Shipping API Integration (JNE/J&T/SiCepat)", highlight: true },
      { name: "Third-party API Integration" },
      { name: "Browser Automation (Playwright/Puppeteer)" },
      { name: "Web Scraping & Data Extraction" },
    ],
  },
  {
    id: "seo",
    title: {
      en: "SEO & Core Web Vitals",
      id: "SEO & Performa Web",
    },
    shortTitle: {
      en: "SEO & Speed",
      id: "SEO & Performa",
    },
    description: {
      en: "Maximizing search engine discoverability, structured schemas, and sub-second load speeds.",
      id: "Memaksimalkan visibilitas di Google, struktur data terindeks, dan loading kilat.",
    },
    iconName: "Gauge",
    color: "#ec4899",
    skills: [
      { name: "Technical SEO", highlight: true },
      { name: "Core Web Vitals Optimization", highlight: true },
      { name: "Schema.org Structured Data", highlight: true },
      { name: "Google Search Console" },
      { name: "Sitemap.xml & Robots.txt" },
      { name: "Meta Tags & Open Graph" },
      { name: "Performance Optimization" },
    ],
  },
  {
    id: "design",
    title: {
      en: "UI/UX & Creative Tools",
      id: "Desain UI/UX & Kreatif",
    },
    shortTitle: {
      en: "UI/UX & Design",
      id: "UI/UX & Desain",
    },
    description: {
      en: "Crafting intuitive user interfaces, design systems, and digital visual assets.",
      id: "Merancang antarmuka pengguna intuitif, design system, dan aset visual digital.",
    },
    iconName: "Palette",
    color: "#a855f7",
    skills: [
      { name: "Figma (UI/UX & Prototyping)", highlight: true },
      { name: "Adobe Photoshop" },
      { name: "Canva" },
      { name: "Design Systems", highlight: true },
      { name: "Wireframing & Mockups" },
      { name: "Responsive Layout Design" },
    ],
  },
  {
    id: "tools",
    title: {
      en: "DevOps & Engineering Tools",
      id: "DevOps & Alat Kolaborasi",
    },
    shortTitle: {
      en: "Tools & DevOps",
      id: "Alat & DevOps",
    },
    description: {
      en: "Version control workflows, containerization, API testing, and agile team execution.",
      id: "Alur kerja version control, kontainerisasi, pengujian API, dan kolaborasi tim Agile.",
    },
    iconName: "Wrench",
    color: "#64748b",
    skills: [
      { name: "Git & GitHub", highlight: true },
      { name: "Docker Containers", highlight: true },
      { name: "Postman (API Testing)", highlight: true },
      { name: "Jira (Agile / Scrum)", highlight: true },
      { name: "Linux Terminal (Bash)" },
      { name: "Office & Data Reporting" },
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
];
