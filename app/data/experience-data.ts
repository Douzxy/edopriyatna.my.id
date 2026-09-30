export interface WorkExperienceItem {
  role: { en: string; id: string };
  company: string;
  location: string;
  period: { en: string; id: string };
  duration: { en: string; id: string };
  type: { en: string; id: string };
  modality: { en: string; id: string };
  logo: string;
  url: string;
  achievements?: {
    en: string[];
    id: string[];
  };
}

export const workExperience: WorkExperienceItem[] = [
  {
    role: {
      en: "Fullstack Developer & Systems Administrator",
      id: "Fullstack Developer & Systems Administrator",
    },
    company: "Student One Islamic School",
    location: "Bogor, Jawa Barat, Indonesia 🇮🇩",
    period: { en: "Jun 2025 - Present", id: "Jun 2025 - Sekarang" },
    duration: { en: "", id: "" },
    type: { en: "Contract", id: "Kontrak" },
    modality: { en: "Onsite", id: "Onsite" },
    logo: "/images/studentone-logo.png",
    url: "https://studentoneislamicschool.sch.id/",
    achievements: {
      en: [
        "Architected and deployed an internal Laravel HRIS and attendance platform used by 150+ faculty and staff, covering employee records, multi-department attendance tracking, reporting, and administrative workflows.",
        "Engineered the official student entrance admission portal (SPMB) processing 1,000+ applicants with automated numbering and document verification workflows.",
        "Managed hybrid infrastructure: deployed INLISLite library system to Linux Cloud VPS, automated daily MySQL backups, and maintained on-premise Windows servers with 99.9% uptime during nationwide examinations (AKM).",
      ],
      id: [
        "Merancang dan membangun sistem HRIS & presensi harian internal berbasis Laravel untuk 150+ guru dan staf, mencakup data kepegawaian, pemantauan shift, dan rekapitulasi kehadiran.",
        "Membangun portal pendaftaran santri baru (SPMB) yang memproses 1.000+ calon siswa dengan penomoran registrasi otomatis dan alur verifikasi berkas.",
        "Mengelola infrastruktur hybrid: deployment sistem perpustakaan INLISLite ke Cloud VPS Linux, otomatisasi backup harian MySQL, serta mengelola server fisik Windows untuk ujian AKM nasional.",
      ],
    },
  },
  {
    role: {
      en: "Fullstack Web Engineer (Client Project)",
      id: "Fullstack Web Engineer (Proyek Klien)",
    },
    company: "Haze Diva Medika",
    location: "Tangerang Selatan, Banten, Indonesia 🇮🇩",
    period: { en: "Mar 2026 - May 2026", id: "Mar 2026 - Mei 2026" },
    duration: { en: "3 Months", id: "3 Bulan" },
    type: { en: "Client Project", id: "Proyek Klien" },
    modality: { en: "Remote", id: "Remote" },
    logo: "/images/hdm-logo.png",
    url: "https://hazedivamedika.vercel.app/",
    achievements: {
      en: [
        "Engineered an enterprise B2B medical supply management ERP covering 100+ medical product SKUs using Next.js, TypeScript, Supabase, and PostgreSQL.",
        "Automated critical logistics pipelines: 1-click printable Delivery Orders (Surat Jalan), official billing invoices, and real-time inventory deductions upon order dispatch.",
        "Reduced administrative document turnaround time by 60% with zero physical inventory data discrepancies.",
      ],
      id: [
        "Membangun sistem ERP B2B distributor alat kesehatan mencakup 100+ SKU produk medis menggunakan Next.js, TypeScript, Supabase, dan PostgreSQL.",
        "Mengotomasi alur logistik penting: Surat Jalan resmi, faktur penagihan, kuitansi, dan pemotongan stok gudang secara real-time saat pengiriman barang.",
        "Memangkas waktu pembuatan dokumen administrasi hingga 60% tanpa selisih data stok fisik.",
      ],
    },
  },
  {
    role: {
      en: "IT Systems & Infrastructure Intern",
      id: "IT Systems & Infrastructure Intern",
    },
    company: "Institut Teknologi Tangerang Selatan",
    location: "Tangerang Selatan, Banten, Indonesia 🇮🇩",
    period: { en: "Feb 2024 - May 2024", id: "Feb 2024 - Mei 2024" },
    duration: { en: "4 Months", id: "4 Bulan" },
    type: { en: "Internship", id: "Magang" },
    modality: { en: "Onsite", id: "Onsite" },
    logo: "/images/itts-logo.jpg",
    url: "https://registrasi.itts.ac.id/",
    achievements: {
      en: [
        "Supported campus-wide IT network infrastructure, institutional workstations, and hardware readiness.",
        "Assisted in student registration system maintenance and troubleshooting network connectivity.",
      ],
      id: [
        "Mendukung infrastruktur jaringan kampus, pemeliharaan workstation, dan kesiapan operasional hardware.",
        "Membantu pemeliharaan sistem registrasi mahasiswa baru serta pemecahan masalah jaringan.",
      ],
    },
  },
];

export const education = [
  {
    institution: "Universitas Pamulang",
    degree: { en: "Bachelor's degree", id: "Gelar Sarjana" },
    field: {
      en: "Information Systems, (S.Kom)",
      id: "Sistem Informasi, (S.Kom)",
    },
    period: { en: "Feb 2026 - Present", id: "Feb 2026 - Sekarang" },
    location: "Tangerang Selatan, Banten, Indonesia 🇮🇩",
    logo: "/images/unpam-logo.png",
    gpa: "",
    status: {
      en: "Active Undergraduate",
      id: "Mahasiswa Aktif",
    },
    url: "https://unpam.ac.id/",
  },
  {
    institution: "SMK Al Amanah",
    degree: { en: "Senior High School", id: "Sekolah Menengah Kejuruan" },
    field: {
      en: "Software Engineering Student",
      id: "Rekayasa Perangkat Lunak",
    },
    period: { en: "2022 - 2025", id: "2022 - 2025" },
    location: "Tangerang Selatan, Banten, Indonesia 🇮🇩",
    logo: "/images/alamanah-logo.png",
    gpa: "",
    url: "https://smkalamanah.sch.id/",
  },
];
