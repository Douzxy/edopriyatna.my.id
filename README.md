# Edo Priyatna — Personal Portfolio (edopriyatna.my.id)

![Edo Priyatna Portfolio Hero Preview](docs/screenshots/hero-preview.jpg)

Website portofolio resmi **Edo Priyatna (Douzxy)**, Fullstack Software Engineer & Systems Administrator. Dibangun dengan **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4** untuk menampilkan studi kasus sistem produksi, pengalaman kerja, kapabilitas teknis, serta aktivitas GitHub secara terstruktur.

- **Live URL**: [https://edopriyatna.my.id](https://edopriyatna.my.id)

---

## Fitur Utama

- **Studi Kasus & Katalog Proyek**: Daftar proyek produksi beserta ringkasan tantangan, arsitektur solusi, tech stack, serta tautan demo.
- **Dual Bahasa (ID / EN)**: Seluruh teks antarmuka dan data portofolio tersinkronisasi antara Bahasa Indonesia dan Bahasa Inggris dari satu sumber data (`app/data/`).
- **Mode Visual & Code + Tema Gelap/Terang**: Tampilan skill interaktif dalam mode visual kartu maupun representasi kode TypeScript, lengkap dengan toggle Dark/Light mode.
- **Aktivitas GitHub Real-Time**: Grafik kontribusi GitHub yang diambil melalui server API route ter-cache (`/api/github-contributions`) dengan parameter username terkunci (`Douzxy`).
- **SEO & Performa**: Metadata Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`Person`, `WebSite`, `ProfilePage`), optimasi gambar AVIF/WebP, serta halaman materi `/vis` yang diisolasi dengan `noindex, nofollow`.

---

## Teknologi

- **Framework**: Next.js 16 (App Router) & React 19
- **Bahasa**: TypeScript 5
- **Styling & Animasi**: Tailwind CSS v4, Framer Motion, Lucide React
- **CI & Kualitas Kode**: ESLint 9, TypeScript typecheck (`tsc --noEmit`), GitHub Actions CI
- **Deployment**: Vercel (Analytics & Speed Insights)

---

## Struktur Project

```text
├── .github/workflows/
│   └── ci.yml                              # GitHub Actions CI (typecheck, lint, build)
├── AGENTS.md                               # Panduan arsitektur & guardrail repository
├── app/
│   ├── about/                              # Halaman profil lengkap
│   ├── api/github-contributions/route.ts   # Server proxy kontribusi GitHub (cached)
│   ├── contact/                            # Halaman kontak langsung
│   ├── data/                               # Single Source of Truth (dictionaries, projects, experience, skills, dll.)
│   ├── projects/                           # Katalog & halaman detail studi kasus (/projects/[slug])
│   ├── vis/                                # Halaman unduh materi statis (noindex, nofollow)
│   ├── layout.tsx                          # Root layout, metadata SEO & JSON-LD
│   ├── page.tsx                            # Halaman utama portofolio
│   └── sitemap.ts                          # Generator sitemap.xml
├── components/                             # Komponen UI (hero, about, skill, project, contact, footer, dll.)
├── docs/screenshots/                       # Aset tangkapan layar dokumentasi README
└── public/                                 # Aset statis, gambar, favicon, dan robots.txt
```

---

## Kontak

- **Website**: [https://edopriyatna.my.id](https://edopriyatna.my.id)
- **LinkedIn**: [https://www.linkedin.com/in/edopriyatna](https://www.linkedin.com/in/edopriyatna)
- **GitHub**: [https://github.com/Douzxy](https://github.com/Douzxy)
- **Email**: `edopriyatna.tech@gmail.com`

---

## Hak Cipta

© 2026 Edo Priyatna — **All Rights Reserved**.  
Repository ini dibuka untuk keperluan portofolio dan *code review* rekrutmen. Dilarang menyalin, mendistribusikan ulang, atau menggunakan ulang untuk kepentingan komersial tanpa izin tertulis dari pemilik.
