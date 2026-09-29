export type ProjectCategory = "system" | "landing-page";

export interface ProjectItem {
  title: string;
  slug: string;
  category: ProjectCategory;
  badge?: {
    en: string;
    id: string;
  };
  client?: string;
  description: {
    en: string;
    id: string;
  };
  image: string;
  githubrepo: string;
  url: string;
  stack: string[];
  role?: string;
  challenge?: {
    en: string;
    id: string;
  };
  solution?: {
    en: string;
    id: string;
  };
  features?: {
    en: string[];
    id: string[];
  };
  metrics?: {
    en: string;
    id: string;
  };
}

export const projects: ProjectItem[] = [
  {
    title: "Student One Islamic School",
    slug: "studentoneislamicschool",
    category: "system",
    badge: {
      en: "Production (Workplace)",
      id: "Produksi (Tempat Kerja)",
    },
    client: "Student One Islamic School",
    description: {
      en: "The official web platform and digital ecosystem for Student One Islamic School, including institutional profiles, student services, and entrance admission systems.",
      id: "Platform web resmi dan ekosistem digital terpadu untuk Student One Islamic School, mencakup profil institusi sekolah, informasi akademik, serta sistem admisi pendaftaran siswa baru.",
    },
    image: "/images/studentone-logo.png",
    githubrepo: "",
    url: "https://studentoneislamicschool.sch.id/",
    stack: ["PHP", "Tailwind CSS", "JavaScript", "MySQL"],
    role: "Fullstack Developer & Systems Administrator",
    challenge: {
      en: "Handling high volumes of concurrent applicant registrations, heavy digital document uploads, and payment verifications without server downtime or student data discrepancies.",
      id: "Menangani lonjakan ratusan pendaftar santri baru secara serentak, pengunggahan berkas digital ukuran besar, dan verifikasi biaya masuk tanpa kegagalan server atau kekeliruan data.",
    },
    solution: {
      en: "Engineered a robust institutional portal with structured MySQL relational schemas, automated applicant registration numbers, candidate dashboard, and dedicated verification tools for the admission committee.",
      id: "Membangun portal pendaftaran terpadu dengan relasi tabel MySQL terstruktur, penomoran registrasi otomatis, dasbor calon santri, serta alat verifikasi berkas bagi tim panitia admisi.",
    },
    features: {
      en: [
        "Official institutional portal detailing academic programs and school values",
        "Online student registration with automated registration numbering",
        "Administrative dashboard for candidate document verification & review",
        "Real-time entrance exam schedules and live acceptance announcements",
      ],
      id: [
        "Website profil sekolah resmi dengan informasi program akademik dan kurikulum",
        "Pendaftaran santri online dengan generator nomor registrasi otomatis",
        "Pengelolaan unggah berkas dan verifikasi bagi tim panitia admisi",
        "Jadwal ujian seleksi dan pengumuman kelulusan calon siswa secara real-time",
      ],
    },
    metrics: {
      en: "Active in production at studentoneislamicschool.sch.id, successfully processing thousands of applicant interactions annually.",
      id: "Berjalan aktif di lingkungan produksi (sch.id) dan sukses memproses ribuan interaksi pendaftaran siswa baru setiap tahunnya.",
    },
  },
  {
    title: "Haze Diva Medika",
    slug: "haze-diva-medika",
    category: "system",
    badge: {
      en: "Production (Client Project)",
      id: "Produksi (Proyek Klien)",
    },
    client: "Distributor Alat Kesehatan (Medical Equipment Distributor)",
    description: {
      en: "A production B2B enterprise management system built for Haze Diva Medika, a medical equipment distributor. Streamlines daily warehouse operations, automated invoice billing, official delivery notes (Surat Jalan), receipts, and real-time inventory tracking.",
      id: "Sistem manajemen bisnis ERP B2B tingkat produksi untuk distributor alat medis (Haze Diva Medika). Menyederhanakan operasional harian gudang, faktur penagihan otomatis, surat jalan resmi, kuitansi, dan pelacakan stok barang medis secara real-time.",
    },
    image: "/images/hdm-logo.png",
    githubrepo: "",
    url: "https://hazedivamedika.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Supabase", "PostgreSQL"],
    role: "Web Developer (Client Project)",
    challenge: {
      en: "Paper-based management for medical delivery notes, handwritten receipts, and manual warehouse stock led to critical inventory mismatches and billing delays.",
      id: "Pencatatan manual untuk surat jalan alat medis, kuitansi kertas, dan kartu stok gudang sering menimbulkan ketidakcocokan data fisik dan memperlambat penagihan piutang.",
    },
    solution: {
      en: "Architected a fullstack B2B ERP system with normalized PostgreSQL relational schema, automated invoice generation, live stock deduction, and one-click printable PDF documents.",
      id: "Merancang sistem ERP B2B fullstack dengan skema relasional PostgreSQL terstruktur, pembuatan invoice otomatis, pengurangan stok otomatis, dan ekspor cetak dokumen PDF resmi.",
    },
    features: {
      en: [
        "Real-time medical supply inventory with automated low-stock warnings",
        "One-click generation of official invoices, receipts, and delivery notes (Surat Jalan)",
        "Role-based authentication (RBAC) and operational activity audit logs",
        "Monthly revenue summaries, receivables aging, and stock movement analytics",
      ],
      id: [
        "Inventaris stok alat medis real-time dengan notifikasi peringatan stok menipis",
        "Pembuatan faktur, kuitansi, dan surat jalan resmi siap cetak dalam satu klik",
        "Autentikasi berbasis peran (RBAC) dan riwayat log aktivitas pengguna",
        "Rekapitulasi keuangan bulanan, monitoring piutang, dan grafik arus barang",
      ],
    },
    metrics: {
      en: "Reduced administrative document turnaround time by over 60% with zero inventory data discrepancies.",
      id: "Memangkas waktu pembuatan dokumen administrasi lebih dari 60% tanpa selisih data stok.",
    },
  },
  {
    title: "Evolve Digital",
    slug: "evolve-digital",
    category: "landing-page",
    badge: {
      en: "Agency Website",
      id: "Website Agensi",
    },
    description: {
      en: "A Global Digital BrandTech Agency website specializing in Web Development, Digital Marketing, E-commerce Solutions, and Branding to help businesses scale.",
      id: "Website Agensi BrandTech Digital Global yang berspesialisasi dalam Pengembangan Web, Pemasaran Digital, Solusi E-commerce, dan Branding untuk membantu bisnis berkembang.",
    },
    image: "/images/evolve-digital-web.png",
    githubrepo: "",
    url: "https://evolvedigital.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
    challenge: {
      en: "An agency website must exude high-tech authority, sleek aesthetics, and fluid animations without degrading performance on mobile devices.",
      id: "Website agensi harus memancarkan kredibilitas tinggi, teknologi modern, dan animasi mulus tanpa mengorbankan kecepatan akses di smartphone.",
    },
    solution: {
      en: "Crafted with custom micro-interactions, responsive typography, and lightweight CSS/Framer motion primitives deployed on global edge CDN.",
      id: "Dirancang dengan mikro-interaksi kustom, tipografi modern responsif, serta animasi CSS/Framer yang ringan di jaringan CDN edge.",
    },
    features: {
      en: [
        "Interactive services showcase and responsive portfolio grid",
        "High-converting inquiry lead capture section",
        "Ultra-fast global edge delivery via Vercel",
      ],
      id: [
        "Showcase layanan interaktif dan galeri portofolio agensi",
        "Section penangkap prospek klien (lead capture) dengan konversi tinggi",
        "Pengiriman konten super cepat melalui jaringan edge Vercel",
      ],
    },
    metrics: {
      en: "100% responsive across mobile, tablet, and desktop with 95+ performance metrics.",
      id: "100% responsif di seluruh resolusi layar dengan skor performa Lighthouse 95+.",
    },
  },
  {
    title: "Infravox Nusantara",
    slug: "infravox-nusantara",
    category: "landing-page",
    badge: {
      en: "Corporate Profile",
      id: "Profil Korporat",
    },
    description: {
      en: "A modern corporate web platform for telecommunications and infrastructure solutions across Nusantara, engineered for credibility, high performance, and scalability.",
      id: "Platform web korporat modern untuk solusi infrastruktur telekomunikasi dan jaringan di Nusantara. Dibangun dengan fokus pada kredibilitas, kecepatan akses, dan skalabilitas.",
    },
    image: "/images/infravox-nusantara-web.png",
    githubrepo: "",
    url: "https://infravoxnusantara.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
    challenge: {
      en: "Presenting complex B2B infrastructure services and national coverage in an approachable, professional corporate layout.",
      id: "Menyajikan layanan infrastruktur telekomunikasi B2B yang kompleks dan jangkauan nasional dalam antarmuka korporat yang elegan dan mudah dipahami.",
    },
    solution: {
      en: "Structured clear information hierarchy, high-contrast typography, interactive service breakdowns, and optimized media assets.",
      id: "Menyusun hierarki informasi yang jelas, tipografi berdaya baca tinggi, rincian layanan interaktif, serta optimasi aset visual yang cepat.",
    },
    features: {
      en: [
        "Corporate service catalog with infrastructure scope overview",
        "Direct enterprise inquiry and RFP contact channels",
        "Clean, dark-mode inspired enterprise aesthetic",
      ],
      id: [
        "Katalog layanan infrastruktur dengan cakupan proyek terstruktur",
        "Kanal kontak dan pengajuan penawaran (RFP) enterprise yang mudah diakses",
      ],
    },
  },
];

