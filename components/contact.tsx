"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Mail, Github, Instagram, Linkedin, CheckCircle2, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";
import { FaWhatsapp } from "react-icons/fa";

const GithubStats = dynamic(() => import("./componentProject/githubstats"), {
  ssr: false,
  loading: () => (
    <div className="relative z-10 mb-16 w-full my-12 flex justify-center items-center h-48 rounded-2xl bg-[var(--card)]/50 border border-[var(--border)] animate-pulse text-[var(--muted-foreground)] text-sm">
      Loading GitHub activity...
    </div>
  ),
});

export default function Contact() {
  const { language } = useLanguage();
  const t = dictionaries[language];
  const formText = t.contact.form;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const contactItems = [
    {
      icon: <FaWhatsapp className="w-5 h-5 text-[var(--foreground)]" />,
      label: t.contact.whatsapp,
      href: "https://wa.me/6285718670690",
      detail: "+62 857-1867-0690",
    },
    {
      icon: <Mail className="w-5 h-5 text-[var(--foreground)]" />,
      label: t.contact.email,
      href: "mailto:edopriyatna.tech@gmail.com",
      detail: "edopriyatna.tech@gmail.com",
    },
    {
      icon: <Github className="w-5 h-5 text-[var(--foreground)]" />,
      label: t.contact.github,
      href: "https://github.com/douzxy",
      detail: "github.com/douzxy",
    },
    {
      icon: <Linkedin className="w-5 h-5 text-[var(--foreground)]" />,
      label: t.contact.linkedin,
      href: "https://www.linkedin.com/in/edopriyatna",
      detail: "linkedin.com/in/edopriyatna",
    },
    {
      icon: <Instagram className="w-5 h-5 text-[var(--foreground)]" />,
      label: t.contact.instagram,
      href: "https://instagram.com/edopriyatnaa",
      detail: "@edopriyatnaa",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Construct mailto link
    const mailtoSubject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    setTimeout(() => {
      setStatus("success");
      // Trigger default mail client
      window.location.href = `mailto:edopriyatna.tech@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    }, 600);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Halo Edo, perkenalkan nama saya ${formData.name || "[Nama]"}.\n` +
      (formData.email ? `Email: ${formData.email}\n` : "") +
      (formData.subject ? `Tujuan: ${formData.subject}\n` : "") +
      `Pesan: ${formData.message || "Saya tertarik untuk berdiskusi mengenai proyek web."}`
    );
    window.open(`https://wa.me/6285718670690?text=${text}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative w-full max-w-7xl px-6 sm:px-12 py-16 sm:py-20 mx-auto text-[var(--foreground)] overflow-hidden"
    >
      <div className="mb-12">
        <GithubStats />
      </div>

      <div className="text-center max-w-3xl mx-auto mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
        >
          {t.contact.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed"
        >
          {t.contact.description}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">
              {language === "id" ? "Saluran Komunikasi Cepat" : "Direct Channels"}
            </h3>
            <p className="text-sm text-[var(--muted-foreground)] mb-6">
              {language === "id"
                ? "Respon tercepat biasanya via WhatsApp atau Email bisnis."
                : "Fastest response is usually via WhatsApp or direct business email."}
            </p>

            <div className="flex flex-col gap-3">
              {contactItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-all duration-300 group"
                >
                  <div className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[var(--muted-foreground)] font-medium">
                      {item.label}
                    </div>
                    <div className="text-sm font-semibold text-[var(--foreground)] truncate group-hover:text-[var(--primary)] transition-colors">
                      {item.detail}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Direct Message Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-xl relative overflow-hidden">
            {status === "success" ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[var(--foreground)]" />
                <h3 className="text-2xl font-bold text-[var(--foreground)]">
                  {formText?.successMsg || "Message Ready to Send!"}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] max-w-md">
                  {language === "id"
                    ? "Aplikasi email Anda telah terbuka dengan draft pesan. Anda juga bisa langsung chat saya via WhatsApp."
                    : "Your email client was opened with the message draft. You can also send directly via WhatsApp."}
                </p>
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handleWhatsAppSend}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-medium transition cursor-pointer hover:opacity-90"
                  >
                    <MessageCircle size={18} /> Chat WhatsApp
                  </button>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-[var(--border)] hover:bg-[var(--muted)] text-[var(--foreground)] font-medium transition cursor-pointer"
                  >
                    {language === "id" ? "Kirim Pesan Lain" : "Send Another"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-1.5">
                      {formText?.nameLabel || "Name"} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={formText?.namePlaceholder || "Your name"}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] text-[var(--foreground)] text-sm outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-1.5">
                      {formText?.emailLabel || "Email"} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={formText?.emailPlaceholder || "your@email.com"}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] text-[var(--foreground)] text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-1.5">
                    {formText?.subjectLabel || "Subject"}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={formText?.subjectPlaceholder || "Project inquiry, hiring..."}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] text-[var(--foreground)] text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-1.5">
                    {formText?.messageLabel || "Message"} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={formText?.messagePlaceholder || "Tell me about your project..."}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] text-[var(--foreground)] text-sm outline-none transition resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] hover:opacity-90 text-[var(--primary-foreground)] font-semibold transition shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    <Mail size={18} />
                    <span>
                      {status === "sending"
                        ? formText?.sendingBtn || "Sending..."
                        : language === "id"
                        ? "Email Saya"
                        : "Email Me"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--foreground)] bg-[var(--background)] hover:bg-[var(--muted)] font-semibold transition cursor-pointer shadow-xs"
                  >
                    <FaWhatsapp size={18} className="text-emerald-500" />
                    <span>
                      {language === "id" ? "WhatsApp Saya" : "WhatsApp Me"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
