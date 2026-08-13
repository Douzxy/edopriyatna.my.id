"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import { dictionaries } from "@/app/data/dictionaries";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const pathname = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = dictionaries[language];

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastY && currentScrollY > 80) {
            setShowNavbar(false);
          } else {
            setShowNavbar(true);
          }
          lastY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Background with pattern and parallax */}
      <div
        className="absolute inset-0 bg-[var(--background)]/90 backdrop-blur-md shadow-md"
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10' cy='10' r='1' fill='%23ffffff10'/%3E%3C/svg%3E"),
            linear-gradient(to right, transparent, transparent)
          `,
          backgroundRepeat: "repeat",
          backgroundAttachment: "fixed",
          zIndex: -1,
        }}
      ></div>

      <div className="max-w-5xl mx-auto flex justify-between items-center p-4 relative z-10">
        <Link
          href="/"
          className="font-bold text-[20px] text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          /Portfolio
        </Link>

        {/* Desktop Menu */}
        <div
          className="hidden md:flex items-center space-x-8 font-medium"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/projects"
                ? pathname.startsWith("/projects")
                : pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-label={`Navigate to ${label} page`}
                className={`px-3.5 py-1.5 text-[13px] rounded-full flex items-center transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--foreground)] text-[var(--background)] font-semibold shadow-sm"
                    : "text-[var(--foreground)]/70 hover:text-[var(--foreground)] hover:bg-[var(--muted)]/50"
                }`}
              >
                {label}
              </Link>
            );
          })}

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border border-[var(--border)] bg-[var(--card)]/80 hover:bg-[var(--card)] text-[var(--foreground)] transition-all duration-300 cursor-pointer backdrop-blur-sm shadow-sm"
            aria-label="Toggle language"
          >
            <span
              className={`px-1.5 py-0.5 rounded-full transition-all duration-300 ${
                language === "id"
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "text-[var(--foreground)]/60"
              }`}
            >
              ID
            </span>
            <span className="text-[var(--foreground)]/40">|</span>
            <span
              className={`px-1.5 py-0.5 rounded-full transition-all duration-300 ${
                language === "en"
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "text-[var(--foreground)]/60"
              }`}
            >
              ENG
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/50 hover:bg-[var(--card)] text-[var(--foreground)] transition-all duration-300 cursor-pointer backdrop-blur-sm flex items-center justify-center"
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Language Toggle Mobile */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold border border-[var(--border)] bg-[var(--card)]/80 text-[var(--foreground)] transition-all duration-300 cursor-pointer shadow-sm"
            aria-label="Toggle language"
          >
            <span
              className={`px-1 py-0.5 rounded-full transition-all duration-300 ${
                language === "id"
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "text-[var(--foreground)]/60"
              }`}
            >
              ID
            </span>
            <span
              className={`px-1 py-0.5 rounded-full transition-all duration-300 ${
                language === "en"
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "text-[var(--foreground)]/60"
              }`}
            >
              EN
            </span>
          </button>

          {/* Theme Toggle Mobile */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/80 text-[var(--foreground)] transition-all duration-300 cursor-pointer flex items-center justify-center shadow-sm"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-[var(--foreground)]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[var(--card)] border-t border-[var(--border)] backdrop-blur">
          <div
            className="flex flex-col space-y-3 px-4 py-3 font-medium"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`hover:underline transition duration-200 ${
                  pathname === href ? "text-[var(--primary)] font-bold" : "text-[var(--foreground)]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
