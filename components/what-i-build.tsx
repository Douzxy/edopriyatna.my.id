"use client";

import { motion } from "framer-motion";
import { Building2, Globe, Server, Cpu } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export default function WhatIBuild() {
  const { language } = useLanguage();
  const isId = language === "id";

  const pillars = [
    {
      icon: <Building2 className="w-5 h-5 text-[var(--foreground)]" />,
      title: isId ? "Sistem Bisnis & Enterprise" : "Business & Enterprise Systems",
      badge: isId ? "Core Specialty" : "Core Specialty",
      description: isId
        ? "HRIS presensi multi-divisi, B2B ERP, inventaris stok gudang, dan otomatisasi alur transaksi finansial."
        : "Multi-department HRIS attendance, B2B ERP, warehouse inventory tracking, and transactional financial workflows.",
      examples: ["HRIS & Presensi", "B2B ERP", "Surat Jalan & Faktur", "Inventory Tracking"],
    },
    {
      icon: <Globe className="w-5 h-5 text-[var(--foreground)]" />,
      title: isId ? "Aplikasi Web & SaaS" : "Web Applications & SaaS",
      badge: isId ? "Fullstack" : "Fullstack",
      description: isId
        ? "Aplikasi web end-to-end berkinerja tinggi, dashboard admin, portal kelembagaan, dan pengalaman pengguna modern."
        : "End-to-end production web applications, high-throughput admin dashboards, institutional portals, and modern SaaS.",
      examples: ["Next.js & React", "Portal SPMB", "Role-Based Dashboards", "Agency Platforms"],
    },
    {
      icon: <Server className="w-5 h-5 text-[var(--foreground)]" />,
      title: isId ? "Infrastruktur & Cloud VPS" : "Infrastructure & Cloud Systems",
      badge: isId ? "Systems & DevOps" : "Systems & DevOps",
      description: isId
        ? "Provisioning VPS Linux (Ubuntu), Nginx reverse proxy, domain/DNS, sertifikasi SSL/TLS, dan backup otomatis harian."
        : "Linux VPS (Ubuntu) provisioning, Nginx reverse proxy, domain/DNS orchestration, SSL/TLS, and automated offsite backups.",
      examples: ["Linux VPS (Ubuntu)", "Nginx Reverse Proxy", "MySQL Backup Cron", "Cloudflare DNS"],
    },
    {
      icon: <Cpu className="w-5 h-5 text-[var(--foreground)]" />,
      title: isId ? "Otomasi & Integrasi API" : "Automation & API Integrations",
      badge: isId ? "Efficiency" : "Efficiency",
      description: isId
        ? "Menghilangkan bottleneck manual melalui integrasi payment gateway (QRIS/VA), API ekspedisi kurir, dan browser automation."
        : "Eliminating manual bottlenecks through payment gateways (QRIS/VA), logistics/courier APIs, and browser automation.",
      examples: ["Payment Gateway", "Cek Ongkir Kurir", "WhatsApp Webhooks", "Browser Automation"],
    },
  ];

  return (
    <div className="w-full">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--primary)] mb-2 block">
          {isId ? "Domain Rekayasa" : "Engineering Scope"}
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
          {isId ? "Apa yang Saya Bangun" : "What I Build"}
        </h3>
        <p className="text-sm text-[var(--muted-foreground)] mt-2">
          {isId
            ? "Fokus pada sistem nyata yang memecahkan masalah operasional dan bisnis, bukan sekadar prototipe."
            : "Focused on production systems that solve real operational bottlenecks, not just prototypes."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-5xl mx-auto">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/40 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]">
                  {pillar.icon}
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
                  {pillar.badge}
                </span>
              </div>
              <h4 className="text-lg font-bold text-[var(--foreground)] mb-2">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed mb-4">
                {pillar.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
              {pillar.examples.map((ex, exIdx) => (
                <span
                  key={exIdx}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[var(--muted)]/40 text-[var(--foreground)] border border-[var(--border)]"
                >
                  {ex}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
