export type ProjectCategory = "system" | "landing-page";

export interface ProjectModule {
  title: string;
  badge?: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  features: {
    en: string[];
    id: string[];
  };
  metrics?: {
    en: string;
    id: string;
  };
}

export interface ProjectGalleryItem {
  src: string;
  caption: {
    en: string;
    id: string;
  };
}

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
  modules?: ProjectModule[];
  gallery?: ProjectGalleryItem[];
}

export const projects: ProjectItem[] = [
  {
    title: "Student One Digital Ecosystem & Cloud Infrastructure",
    slug: "studentoneislamicschool",
    category: "system",
    badge: {
      en: "Enterprise Cloud & Multi-System Suite",
      id: "Infrastruktur Cloud & Sistem Terpadu",
    },
    client: "Student One Islamic School",
    description: {
      en: "A unified enterprise school platform and high-availability Linux Cloud VPS infrastructure. Powers 6 mission-critical operational systems: SPMB (Online Admissions), Staff HRIS & Attendance, Finance & Tuition Billing, Academic Management, PID (Digital Report Cards), and INLISLite (Digital Library).",
      id: "Ekosistem platform sekolah enterprise terpadu dan infrastruktur Linux Cloud VPS. Menjalankan 6 sistem operasional utama: SPMB (Penerimaan Santri Baru), HRIS & Presensi Karyawan, Keuangan & SPP, Portal Akademik, PID (Rapor Digital Siswa), dan INLISLite (Perpustakaan Digital).",
    },
    image: "/images/studentone-logo.png",
    githubrepo: "",
    url: "https://studentoneislamicschool.sch.id/",
    stack: ["Laravel (PHP)", "Linux VPS", "Nginx", "MySQL", "Cloudflare", "Tailwind CSS"],
    role: "Fullstack Developer & Systems Administrator",
    challenge: {
      en: "Operating a multi-level educational institution (TK, SD, SMP) with disconnected offline tools caused severe operational friction: admissions were disorganized, staff attendance had discrepancies, report cards required manual tabulation, and local server downtime risked institutional records.",
      id: "Operasional sekolah multi-jenjang (TK, SD, SMP) dengan sistem terpisah dan offline memicu inefisiensi berat: pendaftaran santri baru menumpuk, absensi karyawan tidak akurat, rekap nilai rapor memakan waktu berminggu-minggu, serta risiko server lokal mati.",
    },
    solution: {
      en: "Architected a centralized Linux Cloud VPS infrastructure running optimized Nginx web services, automated offsite MySQL backups, and built interconnected web platforms covering admissions, HRIS, tuition billing, student report cards, and digital library automation.",
      id: "Membangun arsitektur terpusat pada Linux Cloud VPS dengan reverse proxy Nginx yang teroptimasi, cron job backup otomatis harian, serta mengembangkan platform web terintegrasi untuk SPMB, HRIS presensi, tagihan SPP, rapor digital (PID), dan otomasi perpustakaan (INLISLite).",
    },
    features: {
      en: [
        "Deployment & administration of 6 core production systems on a unified Linux Cloud VPS",
        "Nginx reverse proxy configuration with Cloudflare edge SSL/TLS & DDoS mitigation",
        "Automated daily offsite database backup synchronizations with zero data loss",
        "Unified authentication and role-based permissions across academic, finance, and HR staff",
      ],
      id: [
        "Deployment & administrasi 6 sistem produksi utama pada satu infrastruktur Linux Cloud VPS",
        "Konfigurasi reverse proxy Nginx dengan proteksi SSL/TLS Cloudflare & mitigasi DDoS",
        "Sinkronisasi backup database offsite harian otomatis tanpa risiko kehilangan data",
        "Manajemen hak akses bertingkat lintas staf akademik, keuangan, panitia SPMB, dan HRD",
      ],
    },
    metrics: {
      en: "6 Integrated Production Systems · 150+ Daily Faculty Users · 1,000+ Annual Applicants · 99.9% Uptime",
      id: "6 Sistem Produksi Terintegrasi · 150+ Pengguna Guru/Staf Harian · 1.000+ Pendaftar/Tahun · 99.9% Uptime",
    },
    modules: [
      {
        title: "1. SPMB Online — Student Admission Engine",
        badge: {
          en: "Production · 1,000+ Applicants",
          id: "Produksi · 1.000+ Pendaftar",
        },
        description: {
          en: "High-volume online admissions portal handling candidate registrations, automated numbering, document upload validation, and committee verification workflows.",
          id: "Portal admisi santri baru online bervolume tinggi yang menangani pendaftaran calon siswa, penomoran registrasi otomatis, validasi berkas, dan alur verifikasi panitia.",
        },
        features: {
          en: [
            "Atomic registration numbering algorithm preventing duplicate candidate numbers",
            "Multi-step digital registration form with secure document uploads (birth cert, diplomas)",
            "Admissions committee review panel with instant approval/rejection workflows",
            "Digital examination pass and entrance test result announcement engine",
          ],
          id: [
            "Algoritma penomoran registrasi pendaftar otomatis tanpa risiko duplikasi nomor",
            "Formulir pendaftaran digital multi-tahap dengan upload berkas akta/rapor",
            "Panel verifikasi panitia admisi untuk seleksi kelengkapan berkas pendaftar",
            "Penerbitan kartu ujian digital dan pengumuman hasil kelulusan seleksi",
          ],
        },
        metrics: {
          en: "1,000+ annual applicants processed smoothly with zero database transaction collisions",
          id: "1.000+ pendaftar per tahun terkelola lancar tanpa benturan transaksi database",
        },
      },
      {
        title: "2. HRIS & Staff Attendance Suite",
        badge: {
          en: "Workplace Core · 150+ Daily Users",
          id: "Sistem Inti · 150+ Pengguna Harian",
        },
        description: {
          en: "Enterprise Laravel HR platform managing employee records, real-time biometric and web check-ins, multi-department shifts, and automated payroll timesheets.",
          id: "Platform HR enterprise berbasis Laravel untuk pencatatan pegawai, presensi harian web/biometrik, pengaturan shift unit (TK/SD/SMP), dan rekapitulasi penggajian.",
        },
        features: {
          en: [
            "Real-time check-in and check-out tracking for 150+ faculty & administrative personnel",
            "Shift configuration across kindergarten, primary, and secondary school departments",
            "Granular Role-Based Access Control (Super Admin, HRD, Unit Heads, Staff)",
            "Automated monthly timesheet generation and attendance anomaly detection",
          ],
          id: [
            "Pencatatan presensi real-time untuk 150+ tenaga pendidik dan staf administrasi",
            "Pengaturan jadwal shift kerja terpisah untuk unit TK, SD, dan SMP",
            "Hak akses bertingkat (Super Admin, HRD, Kepala Sekolah/Unit, Guru/Karyawan)",
            "Generator rekap kehadiran bulanan otomatis dan deteksi anomali absensi",
          ],
        },
        metrics: {
          en: "150+ active faculty records processed daily with automated payroll exports",
          id: "150+ rekam absensi guru & staf aktif harian dengan ekspor payroll otomatis",
        },
      },
      {
        title: "3. Finance & Tuition Billing System",
        badge: {
          en: "Institutional Ledger",
          id: "Buku Besar Keuangan",
        },
        description: {
          en: "Financial management system tracking monthly student tuition (SPP), institutional fee schedules, payment verifications, and financial reporting.",
          id: "Sistem manajemen keuangan untuk pencatatan SPP bulanan siswa, jadwal penagihan biaya pendidikan, verifikasi bukti pembayaran, dan laporan keuangan.",
        },
        features: {
          en: [
            "Automated generation of monthly tuition invoices for enrolled students",
            "Payment verification panel for finance officers with digital receipt generation",
            "Overdue fee notifications and payment installment tracking",
            "Institutional cashflow dashboards and exportable financial summaries",
          ],
          id: [
            "Penerbitan tagihan SPP bulanan otomatis bagi seluruh siswa terdaftar",
            "Panel verifikasi pembayaran oleh staf tata usaha dengan cetak kuitansi digital",
            "Pelacakan tunggakan pembayaran dan riwayat cicilan biaya pendidikan",
            "Dasbor arus kas institusi dan rekapitulasi laporan keuangan berkala",
          ],
        },
        metrics: {
          en: "Centralized recurring tuition billing across all grade cohorts",
          id: "Pencatatan dan rekonsiliasi SPP berkala terpusat di seluruh angkatan",
        },
      },
      {
        title: "4. Academic Management Portal",
        badge: {
          en: "Operations Hub",
          id: "Pusat Operasional",
        },
        description: {
          en: "Centralized academic operations portal managing student rosters, classroom divisions, teaching schedules, and curriculum period mapping.",
          id: "Portal operasional akademik terpusat untuk pengelolaan rombongan belajar, pembagian kelas, jadwal mengajar guru, dan pemetaan kalender kurikulum.",
        },
        features: {
          en: [
            "Curriculum scheduling and teaching assignment matrix",
            "Classroom roster division and student cohort management",
            "Teacher-subject mapping and academic calendar synchronization",
            "Classroom attendance monitoring connected to academic sessions",
          ],
          id: [
            "Penyusunan jadwal pelajaran dan matriks tugas mengajar guru",
            "Pengelolaan rombel (rombongan belajar) dan alokasi siswa per kelas",
            "Sinkronisasi kalender akademik dengan jadwal kegiatan belajar mengajar",
            "Pemantauan kehadiran belajar siswa berbasis sesi mata pelajaran",
          ],
        },
        metrics: {
          en: "Single source of truth for all academic scheduling across units",
          id: "Pusat acuan data tunggal seluruh penjadwalan akademik lintas unit",
        },
      },
      {
        title: "5. PID — Pusat Informasi Data & Digital Report Cards",
        badge: {
          en: "Grading & Evaluation Engine",
          id: "Mesin Evaluasi & Rapor",
        },
        description: {
          en: "Institutional academic evaluation engine enabling teachers to submit grade competencies, calculate curve weightings, and generate official printable digital report cards (Rapor Siswa).",
          id: "Mesin evaluasi akademik institusi yang memungkinkan guru menginput nilai kompetensi, menghitung bobot nilai, serta mencetak Rapor Digital resmi bagi orang tua.",
        },
        features: {
          en: [
            "Subject competency and extracurricular scoring rubrics for educators",
            "Automated grade weighting calculations based on national curriculum standards",
            "1-click batch PDF report card generation ready for parent distribution",
            "Historic student grade archives accessible across semesters",
          ],
          id: [
            "Rubrik penginputan nilai kompetensi mata pelajaran dan ekstrakurikuler",
            "Kalkulasi bobot nilai otomatis sesuai standar kurikulum pendidikan nasional",
            "Cetak massal dokumen Rapor Siswa resmi format PDF dalam satu klik",
            "Arsip rekam jejak nilai siswa historis yang dapat diakses antar-semester",
          ],
        },
        metrics: {
          en: "Eliminated weeks of manual paper report card compilation each semester",
          id: "Menghilangkan proses rekap manual mingguan pada setiap akhir semester",
        },
      },
      {
        title: "6. INLISLite Digital Library (Cloud VPS Migration)",
        badge: {
          en: "Cloud Migration",
          id: "Migrasi Cloud",
        },
        description: {
          en: "Production cloud deployment and database migration for INLISLite (National Library of Indonesia automation software) from an offline local PC to an optimized Linux Cloud VPS.",
          id: "Deployment cloud dan migrasi database untuk software otomasi Perpustakaan Nasional RI (INLISLite) dari komputer offline lokal ke Linux Cloud VPS.",
        },
        features: {
          en: [
            "Complete migration of legacy library database records to cloud server",
            "Online Public Access Catalog (OPAC) accessible campus-wide 24/7",
            "Automated daily offsite MySQL database backups via cron jobs",
            "Book circulation, borrower barcode tracking, and inventory management",
          ],
          id: [
            "Migrasi penuh arsip katalog buku lokal ke server cloud Linux",
            "Akses katalog buku online (OPAC) bagi seluruh santri & guru 24/7",
            "Cron job backup database MySQL harian otomatis ke server penyimpanan offsite",
            "Manajemen peminjaman buku, barcode anggota, dan inventaris pustaka",
          ],
        },
        metrics: {
          en: "Transformed offline-only library into a 24/7 cloud accessible catalog with daily backups",
          id: "Mengubah perpustakaan offline menjadi katalog cloud 24/7 dengan backup harian",
        },
      },
      {
        title: "7. Linux Cloud VPS & Infrastructure Architecture",
        badge: {
          en: "Systems Administration",
          id: "Administrasi Sistem",
        },
        description: {
          en: "The underlying high-availability Linux cloud infrastructure powering all Student One web services with dedicated web servers, databases, security, and backup pipelines.",
          id: "Fondasi infrastruktur Linux cloud ketersediaan tinggi yang menopang seluruh layanan Student One dengan web server, database, keamanan, dan pipa backup.",
        },
        features: {
          en: [
            "Ubuntu Linux VPS provisioning and server hardening",
            "Nginx reverse proxy configuration with optimized caching and gzip compression",
            "Cloudflare edge DNS routing with SSL/TLS encryption & DDoS protection",
            "Automated cron jobs for daily database snapshots and system health monitoring",
          ],
          id: [
            "Provisioning dan pengamanan (hardening) server Linux VPS Ubuntu",
            "Konfigurasi reverse proxy Nginx dengan optimasi caching dan kompresi gzip",
            "Routing DNS Cloudflare dengan enkripsi SSL/TLS & proteksi DDoS",
            "Cron job otomatis untuk snapshot database harian dan pemantauan performa server",
          ],
        },
        metrics: {
          en: "99.9% Uptime across all institutional services · Zero unrecoverable data loss",
          id: "99.9% Uptime seluruh layanan institusi · 0 insiden kehilangan data permanen",
        },
      },
    ],
  },
  {
    title: "Haze Diva Medika B2B ERP",
    slug: "haze-diva-medika",
    category: "system",
    badge: {
      en: "Production B2B Client ERP",
      id: "Sistem ERP Klien Produksi",
    },
    client: "Distributor Alat Kesehatan (Medical Equipment Distributor)",
    description: {
      en: "A production B2B enterprise resource planning system for a certified medical supply distributor, automating critical warehouse logistics, official Delivery Orders (Surat Jalan), billing invoices, receipts, and live inventory tracking.",
      id: "Sistem ERP B2B tingkat produksi untuk distributor resmi alat kesehatan, mengotomasi logistik gudang, Surat Jalan resmi, faktur penagihan, kuitansi, dan pelacakan inventaris stok secara real-time.",
    },
    image: "/images/haze-diva-medika-web.png",
    githubrepo: "",
    url: "https://hazedivamedika.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    role: "Fullstack Web Engineer (Client Project)",
    challenge: {
      en: "Manual paper-based logistics for hospital medical deliveries led to frequent stock mismatches, delayed customer invoice payments, and handwritten receipt errors.",
      id: "Pencatatan logistik manual berbasis nota kertas untuk pengiriman alkes ke rumah sakit memicu selisih stok fisik, penagihan piutang terlambat, dan kesalahan penulisan kuitansi.",
    },
    solution: {
      en: "Engineered a modern web ERP with normalized PostgreSQL tables, automated 1-click printable PDF documents (Surat Jalan & Invoice), and real-time inventory deductions upon order dispatch.",
      id: "Membangun sistem web ERP modern dengan skema PostgreSQL ternormalisasi, generator dokumen PDF resmi siap cetak (Surat Jalan & Faktur), dan pemotongan stok otomatis saat pengiriman barang.",
    },
    features: {
      en: [
        "100+ medical equipment product SKUs tracked with automatic low-stock triggers",
        "1-click generation of official Surat Jalan (Delivery Notes) and Tax Invoices in PDF format",
        "Role-Based Access Control (RBAC) separating Warehouse Logistics, Finance, and Executive roles",
        "Accounts receivable tracking with overdue payment reminders and monthly revenue analytics",
      ],
      id: [
        "Manajemen 100+ SKU alat kesehatan dengan peringatan otomatis stok menipis",
        "Pembuatan Surat Jalan resmi dan Faktur penagihan format PDF dalam satu klik",
        "Hak akses bertingkat (RBAC) memisahkan peran Admin Gudang, Keuangan, dan Manajemen",
        "Pemantauan umur piutang jatuh tempo dan analitik perputaran omzet bulanan",
      ],
    },
    metrics: {
      en: "100+ SKUs Managed · 50+ Monthly Invoices · 60% Faster Document Turnaround · Zero Physical Stock Mismatches",
      id: "100+ SKU Terkelola · 50+ Faktur/Bulan · Waktu Administrasi 60% Lebih Cepat · 0% Selisih Stok",
    },
  },
  {
    title: "StockFlow Engine — Multi-Warehouse Order & Analytics Platform",
    slug: "stockflow-engine",
    category: "system",
    badge: {
      en: "Polyglot Microservices + WMS",
      id: "Microservices Poliglot + WMS",
    },
    client: "Open-Source Engineering Flagship",
    description: {
      en: "A high-concurrency multi-warehouse inventory, order checkout, and demand analytics platform built with Next.js 15 (shadcn/ui), Go, Python FastAPI, PostgreSQL 16, and Redis 7 Streams.",
      id: "Platform inventaris multi-gudang, checkout order konkurensi tinggi, dan analitik permintaan yang dibangun dengan Next.js 15 (shadcn/ui), Go, Python FastAPI, PostgreSQL 16, dan Redis 7 Streams.",
    },
    image: "/images/stockflow-engine-web.png",
    githubrepo: "https://github.com/Douzxy/stockflow-engine",
    url: "https://stockflow.edopriyatna.my.id",
    stack: [
      "Next.js",
      "TypeScript",
      "Shadcn UI",
      "Go",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Tailwind CSS",
    ],
    role: "Full-Stack & Backend Engineer",
    challenge: {
      en: "Concurrent multi-warehouse checkouts and stock transfers easily trigger race-condition overselling, database deadlocks, duplicate orders on network retries, and delayed low-stock visibility.",
      id: "Checkout multi-gudang dan transfer stok secara bersamaan rentan menyebabkan overselling akibat race condition, deadlock database, order ganda saat retry jaringan, serta keterlambatan deteksi stok menipis.",
    },
    solution: {
      en: "Engineered a polyglot architecture pairing a Go ACID transactional core (SELECT FOR UPDATE ordered locking + Redis Idempotency-Key + Streams) with a Python FastAPI forecasting/anomaly worker and a Next.js 15 shadcn/ui operational console.",
      id: "Merancang arsitektur poliglot yang memadukan layanan transaksional Go (penguncian terurut SELECT FOR UPDATE + Idempotency-Key & Streams Redis) dengan worker analitik Python FastAPI dan konsol operasional Next.js 15 shadcn/ui.",
    },
    features: {
      en: [
        "Go transactional API with deterministic SELECT FOR UPDATE locking, JWT RBAC, and verified 0-overselling under 50-VU k6 race tests",
        "Redis 7 catalog cache (p95 620us), fixed-window rate limiter, Idempotency-Key deduplication, and Streams event publishing",
        "Python FastAPI analytics engine delivering days-of-stock forecasting, z-score anomaly detection, and authenticated CSV/PDF exports",
        "Next.js 15 + shadcn/ui console verified with ESLint, strict TypeScript, 13 Vitest unit tests, and 3 containerized Playwright E2E flows",
      ],
      id: [
        "API transaksional Go dengan penguncian terurut SELECT FOR UPDATE, JWT RBAC, serta teruji 0 overselling pada load test k6 50-VU",
        "Redis 7 untuk cache katalog (p95 620us), rate limiting, deduplikasi Idempotency-Key, dan publikasi event ke Redis Streams",
        "Layanan analitik Python FastAPI untuk prediksi ketahanan stok (days-of-stock), deteksi anomali z-score, dan ekspor PDF/CSV",
        "Konsol Next.js 15 + shadcn/ui terverifikasi ESLint, TypeScript strict, 13 tes Vitest, dan 3 skenario Playwright E2E di Docker",
      ],
    },
    metrics: {
      en: "50-VU k6 Race: 0 Overselling · p95 620µs Redis Cache · Go + FastAPI + Next.js 15 · CI Verified",
      id: "k6 Race 50-VU: 0 Overselling · Redis Cache p95 620µs · Go + FastAPI + Next.js 15 · CI Terverifikasi",
    },
    gallery: [
      {
        src: "/images/stockflow-engine-web.png",
        caption: {
          en: "WMS Command Center — live KPI summary, Stock vs. Reorder chart, hub capacity, and active alert queue",
          id: "WMS Command Center — ringkasan KPI, grafik Stock vs. Reorder, kapasitas gudang, dan antrean peringatan",
        },
      },
      {
        src: "/images/stockflow-inventory.png",
        caption: {
          en: "Inventory Catalog — category filter pills, live Redis X-Cache inspector, and per-warehouse stock adjustment",
          id: "Katalog Inventaris — filter kategori cepat, inspektor header Redis X-Cache, dan penyesuaian stok per gudang",
        },
      },
      {
        src: "/images/stockflow-orders.png",
        caption: {
          en: "Multi-Warehouse Checkout — searchable SKU combobox, Idempotency-Key guard, and verified replay badge",
          id: "Checkout Multi-Gudang — combobox SKU cepat, proteksi Idempotency-Key, dan verifikasi replay otomatis",
        },
      },
      {
        src: "/images/stockflow-analytics.png",
        caption: {
          en: "Demand Forecast & Anomaly Detection — days-of-stock health bars, z-score alerts, and CSV/PDF report exports",
          id: "Prediksi Permintaan & Anomali — indikator ketahanan stok, deteksi z-score, serta ekspor laporan CSV/PDF",
        },
      },
    ],
  },
  {
    title: "Karsa ERP — Omnichannel FMCG & Distribution Suite",
    slug: "karsa-erp",
    category: "system",
    badge: {
      en: "Odoo 18 + OWL 2 + FMCG ERP",
      id: "Odoo 18 + OWL 2 + ERP FMCG",
    },
    client: "Open-Source FMCG ERP Suite",
    description: {
      en: "A production-oriented Odoo 18 ERP suite tailored for Indonesian FMCG and omnichannel distribution (PT Karsa Niaga Nusantara). Combines Rp 25M sales approval gates, FEFO batch/BPOM expiry blocking, QWeb PDF Surat Jalan, HMAC-SHA256 marketplace webhooks, an async WMS sync queue, and a live OWL 2 Executive Command Center.",
      id: "Suite ERP berbasis Odoo 18 siap produksi untuk bisnis distribusi FMCG & omnichannel Indonesia (PT Karsa Niaga Nusantara). Menggabungkan approval gate penjualan >= Rp 25 juta, proteksi FEFO kedaluwarsa batch/BPOM, PDF Surat Jalan QWeb, webhook marketplace HMAC-SHA256, antrean sinkronisasi WMS asinkron, serta Executive Command Center berbasis OWL 2.",
    },
    image: "/images/karsa-erp-dashboard.png",
    githubrepo: "https://github.com/Douzxy/karsa-erp",
    url: "",
    stack: [
      "Odoo 18",
      "Python",
      "OWL 2",
      "PostgreSQL",
      "Docker",
      "JavaScript",
      "Cloudflare",
    ],
    role: "Odoo / ERP Developer",
    challenge: {
      en: "Fast-moving consumer goods distributors face high operational risks: unapproved high-value B2B orders slipping through, accidental shipment of expired BPOM-regulated batches, duplicate marketplace orders on webhook retries, and slow UI transactions when external WMS APIs stall.",
      id: "Distributor FMCG menghadapi risiko operasional tinggi: order B2B bernilai besar lolos tanpa persetujuan manajer, pengiriman batch berizin BPOM yang kedaluwarsa, order marketplace ganda akibat retry webhook, serta transaksi UI macet saat API WMS eksternal melambat.",
    },
    solution: {
      en: "Architected 4 modular Odoo 18 addons enforcing server-side approval and FEFO validation gates, decoupling outbound WMS sync via an ir.cron retry queue, securing inbound marketplace webhooks with HMAC-SHA256 + idempotency keys, and surfacing live KPIs in a custom OWL 2 Executive Dashboard.",
      id: "Membangun 4 modul Odoo 18 modular yang menerapkan validasi approval dan FEFO di sisi server, memisahkan sinkronisasi WMS ke antrean asinkron ir.cron dengan retry backoff, mengamankan webhook marketplace dengan HMAC-SHA256 + idempotency key, serta menyajikan KPI real-time melalui OWL 2 Executive Dashboard.",
    },
    features: {
      en: [
        "Sales Manager RBAC approval gate blocking Sales Order confirmation >= Rp 25M until signed off in Chatter",
        "Warehouse QC check & FEFO guard blocking outgoing deliveries for expired stock lots, paired with BPOM & 3-party Surat Jalan QWeb PDF",
        "Inbound REST API & HMAC-SHA256 marketplace webhook (/api/v1/karsa/webhooks/orders) with SQL-enforced idempotency",
        "Outbound async sync queue (ir.cron) with exponential retry backoff and full API audit trail (KRS-INT)",
        "Live OWL 2 Executive Command Center with interactive Chart.js analytics and 1-click drill-downs into orders, expiry alerts, and sync logs",
      ],
      id: [
        "Approval gate RBAC Sales Manager yang menahan konfirmasi Sales Order >= Rp 25 juta sebelum disetujui di Chatter",
        "Validasi Warehouse QC & proteksi FEFO yang memblokir pengiriman batch kedaluwarsa, dilengkapi PDF Surat Jalan QWeb berstandar BPOM",
        "REST API & webhook marketplace HMAC-SHA256 (/api/v1/karsa/webhooks/orders) dengan idempotency berbasis constraint SQL",
        "Antrean sinkronisasi outbound asinkron (ir.cron) dengan retry backoff dan audit log lengkap (KRS-INT)",
        "OWL 2 Executive Command Center live dengan grafik interaktif Chart.js serta drill-down langsung ke order, alert kedaluwarsa, dan log API",
      ],
    },
    metrics: {
      en: "4 Modular Odoo 18 Addons · 10/10 CI Automated Unit & HTTP Tests Passing · Sales Manager RBAC · Chart.js Analytics",
      id: "4 Modul Odoo 18 Modular · 10/10 Tes Unit & HTTP Lulus di CI · RBAC Sales Manager · Analitik Chart.js",
    },
    gallery: [
      {
        src: "/images/karsa-erp-dashboard.png",
        caption: {
          en: "Karsa Executive Command Center — live OWL 2 KPIs, Chart.js channel revenue & batch-health charts, FEFO expiry watchlist, and omnichannel API feed",
          id: "Karsa Executive Command Center — KPI OWL 2 real-time, grafik Chart.js omzet channel & kesehatan batch, watchlist kedaluwarsa FEFO, dan feed API omnichannel",
        },
      },
      {
        src: "/images/karsa-erp-sales-approval.png",
        caption: {
          en: "Sales Approval Gate — Modern Trade B2B order >= Rp 25M requiring Manager Approval before confirmation",
          id: "Sales Approval Gate — order B2B Modern Trade >= Rp 25 juta yang mewajibkan Approve Order sebelum konfirmasi",
        },
      },
      {
        src: "/images/karsa-erp-warehouse-qc.png",
        caption: {
          en: "Warehouse Delivery & FEFO Guard — courier/AWB tracking, Warehouse QC sign-off, and lot-tracked fulfillment",
          id: "Warehouse Delivery & FEFO Guard — pelacakan kurir/AWB, verifikasi Warehouse QC, dan pemenuhan stok per batch",
        },
      },
      {
        src: "/images/karsa-erp-api-logs.png",
        caption: {
          en: "Omnichannel API Audit Logs — full inbound marketplace webhook and outbound Qianyi WMS sync history",
          id: "Omnichannel API Audit Logs — riwayat lengkap webhook marketplace masuk dan sinkronisasi keluar ke Qianyi WMS",
        },
      },
      {
        src: "/images/karsa-erp-surat-jalan.png",
        caption: {
          en: "Automated Surat Jalan QWeb PDF — print-ready delivery note with BPOM registration numbers, expiry dates, and signature blocks",
          id: "PDF Surat Jalan QWeb Otomatis — dokumen pengiriman siap cetak lengkap dengan nomor BPOM, tanggal kedaluwarsa, dan kolom tanda tangan",
        },
      },
    ],
  },
  {
    title: "Helpdesk IT — Ticketing & Support Platform",
    slug: "helpdesk-it",
    category: "system",
    badge: {
      en: "Open-Source IT Helpdesk System",
      id: "Sistem Helpdesk IT Open-Source",
    },
    client: "Open-Source Portfolio Project",
    description: {
      en: "An open-source IT helpdesk and ticketing management system featuring a frictionless guest reporting portal, live ticket tracking, RBAC Filament admin dashboard, team workload charts, and Sanctum-protected REST APIs.",
      id: "Sistem manajemen tiket dan layanan dukungan IT open-source dengan portal pengaduan publik tanpa login, pelacakan status tiket real-time, panel admin Filament berbasis RBAC, analitik beban kerja tim, serta REST API terproteksi Sanctum.",
    },
    image: "/images/helpdesk-it-web.jpg",
    githubrepo: "https://github.com/Douzxy/helpdesk-it",
    url: "",
    stack: ["Laravel (PHP)", "Filament", "MySQL", "Tailwind CSS", "PHPUnit"],
    role: "Fullstack Web Engineer",
    challenge: {
      en: "IT support requests submitted via informal chats often led to lost tickets, slow response times, and no visibility for users or clear accountability across technicians.",
      id: "Laporan kendala IT melalui pesan chat informal sering terlewat, lambat ditindaklanjuti, dan menyulitkan pelapor maupun tim IT dalam memantau status serta pembagian tugas teknisi.",
    },
    solution: {
      en: "Built a dual-interface helpdesk platform pairing a no-login guest reporting and live tracking portal with a Role-Based Access Control (RBAC) Filament admin workspace, Sanctum REST API, and automated PHPUnit test coverage.",
      id: "Membangun platform helpdesk terpadu dengan portal publik tanpa login untuk pengaduan dan pelacakan status tiket, dipadukan dengan panel admin Filament berbasis RBAC, REST API Sanctum, serta pengujian otomatis PHPUnit.",
    },
    features: {
      en: [
        "Frictionless guest public portal for ticket submission, file attachments, and real-time ticket status tracking",
        "Filament v3 admin workspace with Spatie RBAC, unit-scoped visibility, and technician workload analytics charts",
        "Sanctum-authenticated REST API endpoints alongside comprehensive activity & audit logging",
        "Verified code quality with PHPStan static analysis and 11 automated PHPUnit feature tests (73 assertions)",
      ],
      id: [
        "Portal publik tanpa login untuk pembuatan tiket pengaduan, unggah lampiran, dan pelacakan status real-time",
        "Panel admin Filament v3 dengan kontrol akses Spatie RBAC, cakupan unit kerja, dan grafik beban kerja tim",
        "Endpoint REST API terautentikasi Laravel Sanctum lengkap dengan pencatatan riwayat aktivitas dan audit log",
        "Terverifikasi analisis statis PHPStan serta 11 pengujian fitur PHPUnit (73 assertions)",
      ],
    },
    metrics: {
      en: "Public Portal + RBAC Admin · 11 PHPUnit Tests (73 Assertions) · PHPStan Verified · Open-Source",
      id: "Portal Publik + Admin RBAC · 11 Tes PHPUnit (73 Assertions) · Terverifikasi PHPStan · Open-Source",
    },
  },
  {
    title: "Evolve Digital",
    slug: "evolve-digital",
    category: "landing-page",
    badge: {
      en: "BrandTech Agency Website",
      id: "Website Agensi BrandTech",
    },
    client: "Evolve Digital BrandTech",
    description: {
      en: "A Global Digital BrandTech Agency platform specializing in high-performance web development, digital marketing, and enterprise branding to help modern businesses scale.",
      id: "Platform website agensi BrandTech global yang berspesialisasi dalam pengembangan web berkinerja tinggi, pemasaran digital, dan solusi branding bisnis modern.",
    },
    image: "/images/evolve-digital-web.png",
    githubrepo: "",
    url: "https://evolvedigital.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    role: "Frontend Engineer",
    challenge: {
      en: "Crafting a corporate brand experience that conveys authority and fluid visual interactions without sacrificing Core Web Vitals or mobile responsiveness.",
      id: "Membangun identitas visual digital agensi yang memancarkan kredibilitas tinggi dan animasi interaktif tanpa mengorbankan Core Web Vitals atau kecepatan akses mobile.",
    },
    solution: {
      en: "Engineered modular UI primitives with lightweight Framer Motion transitions, responsive typography, and sub-second global edge delivery via Vercel.",
      id: "Merancang komponen UI modular dengan transisi Framer Motion ringan, tipografi responsif, dan pengiriman konten sub-detik melalui CDN edge global Vercel.",
    },
    features: {
      en: [
        "Interactive services showcase and responsive portfolio grid",
        "High-converting inquiry lead capture section",
        "Sub-second global edge delivery via Vercel CDN",
      ],
      id: [
        "Showcase layanan interaktif dan galeri portofolio agensi",
        "Section penangkap prospek klien (lead capture) dengan konversi tinggi",
        "Pengiriman konten super cepat melalui jaringan edge Vercel",
      ],
    },
    metrics: {
      en: "Sub-Second Edge Delivery · 95+ Lighthouse Score · 100% Mobile & Desktop Responsive",
      id: "Pengiriman Konten Sub-Detik · Skor Lighthouse 95+ · 100% Responsif di Seluruh Perangkat",
    },
  },
  {
    title: "Infravox Nusantara",
    slug: "infravox-nusantara",
    category: "landing-page",
    badge: {
      en: "Telecom Corporate Profile",
      id: "Profil Korporat Telekomunikasi",
    },
    client: "Infravox Nusantara",
    description: {
      en: "A modern corporate web platform for telecommunications infrastructure solutions across Nusantara, engineered for high contrast, credibility, and enterprise RFP lead acquisition.",
      id: "Platform web korporat modern untuk solusi infrastruktur telekomunikasi dan jaringan di Nusantara. Dibangun dengan fokus pada kredibilitas, kecepatan akses, dan pengajuan penawaran (RFP).",
    },
    image: "/images/infravox-nusantara-web.png",
    githubrepo: "",
    url: "https://infravoxnusantara.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: "Frontend Engineer",
    challenge: {
      en: "Structuring complex nationwide telecommunication infrastructure services into an approachable, high-authority corporate layout with accessible RFP inquiry funnels.",
      id: "Menyusun layanan infrastruktur telekomunikasi nasional yang kompleks ke dalam tata letak korporat berotoritas tinggi dengan kanal pengajuan penawaran RFP yang terstruktur.",
    },
    solution: {
      en: "Architected clear information hierarchy, high-contrast dark-mode typography, interactive service breakdowns, and optimized media assets.",
      id: "Menyusun hierarki informasi yang jelas, tipografi kontras tinggi, rincian layanan interaktif, serta optimasi aset visual yang cepat.",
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
        "Estetika korporat modern dengan tata letak kontras tinggi",
      ],
    },
    metrics: {
      en: "Enterprise B2B Architecture · RFP Lead Funnel · Optimized Media Assets",
      id: "Arsitektur B2B Enterprise · Kanal Penawaran RFP · Optimasi Aset Visual",
    },
  },
];
