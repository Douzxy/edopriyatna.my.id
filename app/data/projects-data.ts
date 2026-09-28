export interface ProjectItem {
  title: string;
  slug: string;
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
    title: "Bali Tours",
    slug: "bali-tours",
    description: {
      en: "A modern travel and tour booking web platform for Bali vacation packages, activities, and local guides. Designed with high visual appeal and easy booking flow.",
      id: "Platform web pemesanan paket wisata dan tur Bali yang modern, menampilkan paket liburan, aktivitas, dan pemandu lokal dengan antarmuka yang menarik dan alur pemesanan yang mudah.",
    },
    image: "/images/bali-tours-web.png",
    githubrepo: "",
    url: "https://bali.edopriyatna.my.id",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Lead Frontend & UI/UX Developer",
    challenge: {
      en: "Travel platforms often overwhelm international tourists with cluttered forms and slow loading media. The challenge was building an immersive visual experience that maintains sub-second page loads.",
      id: "Platform perjalanan seringkali membingungkan turis dengan formulir yang rumit dan loading gambar yang lambat. Tantangannya adalah menciptakan pengalaman visual yang memikat dengan kecepatan load di bawah 1 detik.",
    },
    solution: {
      en: "Engineered with Next.js App Router, image optimization, dynamic interactive itineraries, and a streamlined booking conversion funnel.",
      id: "Dibangun menggunakan Next.js App Router dengan optimasi gambar otomatis, rencana perjalanan interaktif dinamis, serta alur konversi pemesanan yang ringkas.",
    },
    features: {
      en: [
        "Curated Bali tour catalog with categorized filter search",
        "Direct WhatsApp & email instant itinerary booking",
        "Responsive, high-aesthetic mobile-first layout",
        "SEO-optimized metadata for global travel search queries",
      ],
      id: [
        "Katalog paket wisata Bali dengan filter pencarian kategori",
        "Pemesanan rencana perjalanan instan langsung ke WhatsApp & Email",
        "Tampilan mobile-first yang responsif dan berestetika tinggi",
        "Metadata teroptimasi SEO untuk menjaring pencarian wisatawan internasional",
      ],
    },
    metrics: {
      en: "Achieved 95+ Google Lighthouse performance score and fast booking initiation flow.",
      id: "Mencapai skor performa Google Lighthouse 95+ dan alur inisiasi pemesanan yang cepat.",
    },
  },
  {
    title: "Haze Diva Medika",
    slug: "haze-diva-medika",
    description: {
      en: "A modern web-based business management system for handling inventory, invoices, delivery notes, receipts, and financial reports. Designed to streamline operations and improve efficiency.",
      id: "Sistem manajemen bisnis berbasis web modern untuk mengelola inventori, faktur, surat jalan, kuitansi, serta laporan keuangan dan stok. Dirancang untuk meningkatkan efisiensi operasional.",
    },
    image: "/images/haze-diva-medika-web.png",
    githubrepo: "",
    url: "https://hazedivamedika.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Supabase", "PostgreSQL"],
    role: "Fullstack Engineer & Database Architect",
    challenge: {
      en: "Manual paperwork for medical delivery notes, handwritten receipts, and stock tracking led to discrepancy errors and administrative bottlenecks.",
      id: "Pencatatan manual untuk surat jalan alat medis, kuitansi kertas, dan stok barang sering menimbulkan ketidakcocokan data dan menghambat operasional harian.",
    },
    solution: {
      en: "Architected a fullstack ERP web portal with PostgreSQL schema, automated invoice generation, real-time stock deductions, and printable PDF documents.",
      id: "Merancang portal web ERP fullstack dengan skema PostgreSQL relasional, pembuatan invoice otomatis, pengurangan stok real-time, dan ekspor cetak dokumen PDF.",
    },
    features: {
      en: [
        "Real-time medical supply inventory and low-stock alerts",
        "One-click generation of invoices, receipts, and delivery notes",
        "Role-based authentication & activity audit logging",
        "Monthly financial summary & revenue analytics charts",
      ],
      id: [
        "Inventaris stok alat medis real-time dengan notifikasi stok menipis",
        "Pembuatan faktur, kuitansi, dan surat jalan resmi dalam satu klik",
        "Autentikasi berbasis peran (RBAC) dan riwayat log aktivitas",
        "Rekapitulasi keuangan bulanan dan grafik analitik pendapatan",
      ],
    },
    metrics: {
      en: "Reduced administrative document processing time by over 60% with zero data discrepancies.",
      id: "Memangkas waktu pembuatan dokumen administrasi lebih dari 60% tanpa selisih data.",
    },
  },
  {
    title: "Budgora",
    slug: "budgora",
    description: {
      en: "A personal finance calculator and management platform to easily track your income, expenses, and financial health.",
      id: "Platform kalkulator dan manajemen keuangan pribadi untuk melacak pemasukan, pengeluaran, dan kesehatan finansial Anda dengan mudah.",
    },
    image: "/images/budgora-web.png",
    githubrepo: "",
    url: "https://budgora.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Supabase", "PostgreSQL"],
    role: "Fullstack Developer",
    challenge: {
      en: "Users need a frictionless, privacy-conscious platform to track cash flow without complicated spreadsheets or tedious data entry.",
      id: "Pengguna membutuhkan platform pelacak arus kas yang cepat dan menjaga privasi tanpa kerumitan spreadsheet atau input data yang berbelit-belit.",
    },
    solution: {
      en: "Built a responsive financial dashboard with interactive calculation modules, categorized spending analysis, and seamless cloud syncing via Supabase.",
      id: "Membangun dashboard keuangan responsif dengan modul kalkulasi interaktif, analitik pengeluaran per kategori, dan sinkronisasi awan aman via Supabase.",
    },
    features: {
      en: [
        "Instant financial health calculator and budget forecast",
        "Visual expense breakdown with interactive charts",
        "Secure user authentication with personal cloud storage",
        "Clean, dark-mode optimized interface designed for quick logging",
      ],
      id: [
        "Kalkulator kesehatan finansial instan dan proyeksi anggaran",
        "Visualisasi rincian pengeluaran dengan grafik interaktif",
        "Autentikasi aman pengguna dengan penyimpanan data awan pribadi",
        "Antarmuka elegan bertema gelap yang dirancang untuk pencatatan cepat",
      ],
    },
    metrics: {
      en: "Delivers sub-100ms calculation times with high data privacy standards.",
      id: "Menyediakan waktu kalkulasi di bawah 100ms dengan standar privasi data yang tinggi.",
    },
  },
  {
    title: "Evolve Digital",
    slug: "evolve-digital",
    description: {
      en: "A Global Digital BrandTech Agency specializing in Web Development, Digital Marketing, E-commerce Solutions, and Branding to help businesses grow.",
      id: "Agensi BrandTech Digital Global yang berspesialisasi dalam Pengembangan Web, Pemasaran Digital, Solusi E-commerce, dan Branding untuk membantu bisnis berkembang.",
    },
    image: "/images/evolve-digital-web.png",
    githubrepo: "",
    url: "https://evolvedigital.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
    challenge: {
      en: "An agency website must exude authority, high-tech modernity, and silky smooth animations without degrading mobile performance.",
      id: "Website agensi harus memancarkan kredibilitas, teknologi tinggi, dan animasi mulus tanpa mengorbankan performa saat dibuka di perangkat mobile.",
    },
    solution: {
      en: "Designed with custom micro-interactions, responsive typography, and lightweight CSS/Framer animations.",
      id: "Dirancang dengan mikro-interaksi kustom, tipografi responsif, serta animasi CSS/Framer yang ringan.",
    },
    features: {
      en: [
        "Interactive services showcase and portfolio grid",
        "High-converting inquiry & lead capture sections",
        "Fast global CDN delivery via Vercel edge network",
      ],
      id: [
        "Showcase layanan interaktif dan galeri portofolio agensi",
        "Section penangkap prospek klien (lead capture) dengan konversi tinggi",
        "Pengiriman konten global super cepat melalui jaringan edge Vercel",
      ],
    },
    metrics: {
      en: "100% responsive across all standard screen resolutions with modern aesthetic fidelity.",
      id: "100% responsif di seluruh resolusi layar dengan standar visual modern.",
    },
  },
  {
    title: "Warung n-Deso",
    slug: "warung-n-deso",
    description: {
      en: "A modern e-commerce platform for Warung n-Deso, offering a seamless shopping experience with a focus on local products and community support.",
      id: "Platform e-commerce modern untuk Warung n-Deso, menawarkan pengalaman belanja yang mulus dengan fokus pada produk lokal dan dukungan komunitas.",
    },
    image: "/images/warung-n-deso-web.png",
    githubrepo: "https://github.com/Douzxy/warung-n-deso.git",
    url: "https://warung-n-deso.vercel.app/",
    stack: ["React", "Tailwind CSS", "TypeScript"],
    role: "Frontend Developer",
    challenge: {
      en: "Enabling local traditional businesses to sell online with an intuitive, mobile-friendly interface for everyday shoppers.",
      id: "Membantu UMKM kuliner lokal berjualan online dengan antarmuka yang ramah pengguna awam di smartphone.",
    },
    solution: {
      en: "Created a single-page application with cart management, local order routing, and WhatsApp checkout integration.",
      id: "Membangun SPA interaktif dengan manajemen keranjang belanja dan checkout langsung via WhatsApp.",
    },
    features: {
      en: [
        "Product catalog with categories and search filtering",
        "Real-time cart calculation and item quantity management",
        "Automated WhatsApp message order generator",
      ],
      id: [
        "Katalog produk dengan kategori dan filter pencarian",
        "Perhitungan keranjang belanja real-time dan pengaturan kuantitas",
        "Generator format pesanan WhatsApp otomatis",
      ],
    },
  },
  {
    title: "Infravox Nusantara",
    slug: "infravox-nusantara",
    description: {
      en: "A modern web platform for infrastructure and communication solutions in Nusantara. Built for performance and scalability.",
      id: "Platform web modern untuk solusi infrastruktur dan komunikasi di Nusantara. Dibangun untuk performa dan skalabilitas.",
    },
    image: "/images/infravox-nusantara-web.png",
    githubrepo: "",
    url: "https://infravoxnusantara.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
  },
  {
    title: "Portfolio V3 Douzxy",
    slug: "portfolio-v3-douzxy",
    description: {
      en: "A portfolio website for a photographer. Built with a focus on visual appeal and responsive design for an optimal user experience.",
      id: "Website portofolio sederhana untuk seorang fotografer. Dibangun dengan fokus pada daya tarik visual dan desain responsif untuk pengalaman pengguna yang optimal.",
    },
    image: "/images/simple-portfolio-douzxy.png",
    githubrepo: "https://github.com/Douzxy/portfolio-v3-douzxy.git",
    url: "https://portfolio-v3-douzxy.vercel.app/",
    stack: ["Next.js", "CSS", "TypeScript"],
    role: "UI/UX & Web Developer",
  },
  {
    title: "Verdeva",
    slug: "verdeva",
    description: {
      en: "A premium e-commerce platform for selling exotic and decorative plants. Features a modern design, seamless shopping experience, and AI-powered plant care assistant.",
      id: "Platform e-commerce premium untuk menjual tanaman eksotis dan hias. Menampilkan desain modern, pengalaman belanja yang mulus, dan asisten perawatan tanaman bertenaga AI.",
    },
    image: "/images/verdeva-web.png",
    githubrepo: "",
    url: "https://verdevatree.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
  },
  {
    title: "Abadikan Studio",
    slug: "abadikan-studio",
    description: {
      en: "A creative photography and videography studio website showcasing portfolios and booking services. Designed to capture and immortalize moments with elegance.",
      id: "Website studio fotografi dan videografi kreatif yang menampilkan portofolio dan layanan pemesanan. Dirancang untuk mengabadikan momen dengan elegan.",
    },
    image: "/images/abadikan-studio-web.png",
    githubrepo: "",
    url: "https://abadikan-studio.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Developer",
  },
  {
    title: "SPMB Student One Islamic School",
    slug: "spmb-student-one-islamic-school",
    description: {
      en: "A comprehensive New Student Admission System (SPMB) for Student One Islamic School. Streamlines the registration, selection, and announcement process for applicants.",
      id: "Sistem Penerimaan Murid Baru (SPMB) yang komprehensif untuk Student One Islamic School. Menyederhanakan proses pendaftaran, seleksi, dan pengumuman bagi calon siswa.",
    },
    image: "/images/spmb-so-web.png",
    githubrepo: "",
    url: "https://spmb.studentoneislamicschool.sch.id/",
    stack: ["PHP", "Tailwind CSS", "JavaScript", "MySQL"],
    role: "Fullstack Developer & Systems Administrator",
    challenge: {
      en: "Handling hundreds of concurrent student applicants, document uploads, and payment verifications without server crashes or data mix-ups.",
      id: "Menangani ratusan pendaftar siswa baru secara serentak, pengunggahan berkas digital, dan verifikasi biaya masuk tanpa kegagalan server atau kekeliruan data.",
    },
    solution: {
      en: "Engineered a secure admission portal with structured MySQL relational tables, candidate dashboard, and admin review verification tools.",
      id: "Membangun portal pendaftaran aman dengan relasi tabel MySQL terstruktur, dasbor calon siswa, serta alat verifikasi berkas bagi tim admisi.",
    },
    features: {
      en: [
        "Online student registration and automated registration number generation",
        "Document upload & review management for administrators",
        "Admission exam schedule and real-time pass/fail announcement",
      ],
      id: [
        "Pendaftaran siswa online dan nomor registrasi otomatis",
        "Pengelolaan unggah berkas dan verifikasi bagi tim panitia",
        "Jadwal ujian seleksi dan pengumuman kelulusan real-time",
      ],
    },
    metrics: {
      en: "Successfully processed thousands of applicant interactions annually for Student One.",
      id: "Sukses memproses ribuan interaksi pendaftaran siswa baru setiap tahunnya untuk Student One.",
    },
  },
  {
    title: "Freshly Laundry",
    slug: "freshly-laundry",
    description: {
      en: "A modern laundry management system for Freshly Laundry. Features order tracking, service management, and customer notifications for streamlined operations.",
      id: "Sistem manajemen laundry modern untuk Freshly Laundry. Menampilkan pelacakan pesanan, manajemen layanan, dan notifikasi pelanggan untuk operasional yang lebih efisien.",
    },
    image: "/images/freshly-laundry-web.png",
    githubrepo: "https://github.com/Douzxy/freshly-laundry.git",
    url: "https://freshlylaundry.vercel.app/",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    role: "Frontend Engineer",
  },
  {
    title: "Portfolio V2 Douzxy",
    slug: "portfolio-v2-douzxy",
    description: {
      en: "A personal portfolio website with a sleek dark theme and responsive layout. Designed to showcase projects, skills, and experience in an interactive way.",
      id: "Website portofolio pribadi dengan tema gelap yang elegan dan tata letak responsif. Dirancang untuk menampilkan proyek, keahlian, dan pengalaman secara interaktif.",
    },
    image: "/images/PortfolioDarkTheme.png",
    githubrepo: "https://github.com/Douzxy/portfolio-v2-douzxy.git",
    url: "https://portfolio-v2-douzxy.vercel.app/",
    stack: ["HTML", "JavaScript", "Tailwind CSS"],
    role: "Web Developer",
  },
  {
    title: "Squid Landing Page",
    slug: "squid",
    description: {
      en: "A clean and modern landing page designed for the 'Squid' brand. Built with a focus on visual appeal and responsive design for an optimal user experience.",
      id: "Landing page yang bersih dan modern yang dirancang untuk brand 'Squid'. Dibangun dengan fokus pada daya tarik visual dan desain responsif untuk pengalaman pengguna yang optimal.",
    },
    image: "/images/landingpagesquid.png",
    githubrepo: "https://github.com/Douzxy/Squid",
    url: "https://squid-edo-priyatnas-projects.vercel.app/",
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    role: "Frontend Developer",
  },
];
