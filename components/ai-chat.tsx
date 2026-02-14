"use client";

import { useState, useEffect, useRef, useCallback, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, User, Sparkles, ArrowDown, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const STORAGE_KEY = "douzxy-chat-history";

// --- Types ---
interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

// --- Translations ---
const chatDictionaries = {
  en: {
    title: "Chat with AI Assistant",
    subtitle: "Ask me anything about Edo!",
    placeholder: "Type a message...",
    greeting:
      "👋 Hi! I'm Edo's AI assistant. I can tell you about his skills, projects, and experience. What would you like to know?",
    presets: [
      { label: "🚀 Why hire Edo?", message: "Why should I hire Edo Priyatna?" },
      {
        label: "📄 Download CV",
        message: "Can I see Edo's resume or download his CV?",
      },
      {
        label: "💻 Top Projects",
        message: "What are Edo's best projects? Show me the highlights!",
      },
      {
        label: "🛠️ Tech Stack",
        message: "What technologies and skills does Edo master?",
      },
    ],
    suggestions: [
      "Tell me about his achievements",
      "How can I contact Edo?",
      "What frameworks does he use?",
      "Is he available for freelance?",
    ],
    clearChat: "Clear chat",
    poweredBy: "Powered by Douzxy",
  },
  id: {
    title: "Chat dengan Asisten AI",
    subtitle: "Tanya apa saja tentang Edo!",
    placeholder: "Ketik pesan...",
    greeting:
      "👋 Halo! Saya asisten AI dari Edo. Saya bisa ceritakan tentang skill, proyek, dan pengalamannya. Mau tahu apa?",
    presets: [
      {
        label: "🚀 Kenapa pilih Edo?",
        message: "Kenapa saya harus merekrut Edo Priyatna?",
      },
      {
        label: "📄 Unduh CV",
        message: "Bisa saya lihat CV atau resume Edo?",
      },
      {
        label: "💻 Proyek Terbaik",
        message: "Apa proyek terbaik yang pernah Edo buat?",
      },
      {
        label: "🛠️ Keahlian",
        message: "Teknologi dan keahlian apa saja yang dikuasai Edo?",
      },
    ],
    suggestions: [
      "Ceritakan prestasinya",
      "Bagaimana cara menghubungi Edo?",
      "Framework apa yang dia pakai?",
      "Apakah dia available untuk freelance?",
    ],
    clearChat: "Hapus chat",
    poweredBy: "Didukung oleh Douzxy",
  },
};

// --- Smart Suggestion Engine (Dynamic & Varied) ---
function getSmartSuggestions(
  lastMessage: string,
  allMessages: ChatMessage[],
  lang: "en" | "id",
): string[] {
  const lower = lastMessage.toLowerCase();

  // Collect already asked topics to avoid repetition
  const askedTopics = new Set<string>();
  allMessages.forEach((m) => {
    if (m.role === "user") {
      const l = m.content.toLowerCase();
      if (l.includes("project") || l.includes("proyek"))
        askedTopics.add("projects");
      if (l.includes("skill") || l.includes("keahlian") || l.includes("tech"))
        askedTopics.add("skills");
      if (l.includes("hire") || l.includes("rekrut") || l.includes("kerja"))
        askedTopics.add("hire");
      if (
        l.includes("achievement") ||
        l.includes("prestasi") ||
        l.includes("juara")
      )
        askedTopics.add("achievements");
      if (
        l.includes("contact") ||
        l.includes("hubungi") ||
        l.includes("whatsapp")
      )
        askedTopics.add("contact");
      if (l.includes("cv") || l.includes("resume")) askedTopics.add("cv");
      if (l.includes("experience") || l.includes("pengalaman"))
        askedTopics.add("experience");
    }
  });

  const categoriesEn: Record<string, string[]> = {
    projects: [
      "What tech stack was used in his projects?",
      "Any live demos or links available?",
      "Which project was most challenging?",
      "Tell me about his laundry management app",
      "Does he build landing pages too?",
    ],
    skills: [
      "How did he learn these skills?",
      "Which projects showcase this technology?",
      "Can he handle both frontend and backend?",
      "Does he know React and Next.js?",
      "What about his database skills?",
    ],
    hire: [
      "What's his freelance rate?",
      "Can I see his CV or resume?",
      "How can I contact him?",
      "Is he available for remote work?",
      "What kind of projects does he accept?",
    ],
    achievements: [
      "Tell me more about the LKS competition",
      "What projects came from competitions?",
      "Does he have any certifications?",
      "What drives him to compete?",
      "How did he prepare for competitions?",
    ],
    contact: [
      "What's his GitHub profile?",
      "Can I reach him on WhatsApp?",
      "Does he have social media?",
      "What's the best way to discuss a project?",
      "Where is he based?",
    ],
    experience: [
      "What does he do at his current job?",
      "How long has he been developing?",
      "What kind of teams has he worked with?",
      "Has he done any freelance before?",
      "What's his educational background?",
    ],
    cv: [
      "What are his strongest technical skills?",
      "Any competition wins or awards?",
      "What projects should I look at first?",
      "Can I contact him for a position?",
      "What makes him stand out from others?",
    ],
    general: [
      "Why should I hire Edo?",
      "What's Edo's best project?",
      "Tell me about his achievements",
      "What technologies does he master?",
      "How can I work with him?",
    ],
  };

  const categoriesId: Record<string, string[]> = {
    projects: [
      "Tech stack apa yang dipakai di proyeknya?",
      "Ada demo atau link live-nya?",
      "Proyek mana yang paling menantang?",
      "Ceritakan tentang aplikasi laundry-nya",
      "Apakah dia juga buat landing page?",
    ],
    skills: [
      "Bagaimana dia belajar skill itu?",
      "Proyek apa yang menunjukkan teknologi ini?",
      "Apakah dia bisa frontend dan backend?",
      "Apa dia menguasai React dan Next.js?",
      "Bagaimana skill database-nya?",
    ],
    hire: [
      "Berapa rate freelance-nya?",
      "Bisa lihat CV-nya?",
      "Bagaimana cara menghubungi dia?",
      "Apakah dia bisa kerja remote?",
      "Proyek seperti apa yang dia terima?",
    ],
    achievements: [
      "Ceritakan kompetisi LKS-nya",
      "Proyek apa yang muncul dari kompetisi?",
      "Apakah dia punya sertifikasi?",
      "Motivasi dia ikut kompetisi apa?",
      "Bagaimana persiapannya untuk lomba?",
    ],
    contact: [
      "Apa akun GitHub-nya?",
      "Bisa dihubungi lewat WhatsApp?",
      "Punya media sosial?",
      "Cara terbaik diskusi proyek?",
      "Dimana lokasinya?",
    ],
    experience: [
      "Apa pekerjaannya sekarang?",
      "Sudah berapa lama dia coding?",
      "Pernah kerja di tim seperti apa?",
      "Pernah freelance sebelumnya?",
      "Latar belakang pendidikannya?",
    ],
    cv: [
      "Skill teknis terkuatnya apa?",
      "Ada penghargaan atau juara?",
      "Proyek apa yang harus dilihat pertama?",
      "Bisa dihubungi untuk posisi?",
      "Apa yang bikin dia beda dari yang lain?",
    ],
    general: [
      "Kenapa harus pilih Edo?",
      "Proyek terbaik Edo apa?",
      "Ceritakan prestasinya",
      "Teknologi apa yang dia kuasai?",
      "Bagaimana caranya bekerja sama?",
    ],
  };

  const categories = lang === "id" ? categoriesId : categoriesEn;

  // Detect current topic from last AI message
  let currentTopic = "general";
  if (
    lower.includes("project") ||
    lower.includes("proyek") ||
    lower.includes("portfolio") ||
    lower.includes("built") ||
    lower.includes("buat")
  ) {
    currentTopic = "projects";
  } else if (
    lower.includes("skill") ||
    lower.includes("keahlian") ||
    lower.includes("teknologi") ||
    lower.includes("technology") ||
    lower.includes("react") ||
    lower.includes("laravel") ||
    lower.includes("next")
  ) {
    currentTopic = "skills";
  } else if (
    lower.includes("hire") ||
    lower.includes("rekrut") ||
    lower.includes("freelance") ||
    lower.includes("available") ||
    lower.includes("kerja")
  ) {
    currentTopic = "hire";
  } else if (
    lower.includes("achievement") ||
    lower.includes("prestasi") ||
    lower.includes("juara") ||
    lower.includes("competition") ||
    lower.includes("lks") ||
    lower.includes("award")
  ) {
    currentTopic = "achievements";
  } else if (
    lower.includes("contact") ||
    lower.includes("hubungi") ||
    lower.includes("whatsapp") ||
    lower.includes("email") ||
    lower.includes("github")
  ) {
    currentTopic = "contact";
  } else if (
    lower.includes("experience") ||
    lower.includes("pengalaman") ||
    lower.includes("work") ||
    lower.includes("job") ||
    lower.includes("pekerjaan")
  ) {
    currentTopic = "experience";
  } else if (lower.includes("cv") || lower.includes("resume")) {
    currentTopic = "cv";
  }

  const results: string[] = [];

  // Pick 1-2 from current topic
  const topicSuggestions = categories[currentTopic] || categories.general;
  const shuffled = [...topicSuggestions].sort(() => Math.random() - 0.5);
  results.push(...shuffled.slice(0, 2));

  // Pick 1-2 from a different topic (not already asked)
  const otherTopics = Object.keys(categories).filter(
    (t) => t !== currentTopic && t !== "general" && !askedTopics.has(t),
  );
  if (otherTopics.length > 0) {
    const randomTopic =
      otherTopics[Math.floor(Math.random() * otherTopics.length)];
    const otherShuffled = [...categories[randomTopic]].sort(
      () => Math.random() - 0.5,
    );
    results.push(otherShuffled[0]);
  } else {
    // Fallback: pick from general
    const genShuffled = [...categories.general].sort(() => Math.random() - 0.5);
    results.push(genShuffled[0]);
  }

  return results;
}

// --- ID Generator ---
let counter = 0;
function genId(): string {
  return `msg-${Date.now()}-${counter++}`;
}

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const [showScrollDown, setShowScrollDown] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const { language } = useLanguage();
  const t = chatDictionaries[language];

  // Load messages from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Save messages to localStorage on change
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
      } catch {
        // ignore
      }
    }
  }, [messages]);

  // Auto-scroll
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Scroll-down button visibility
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      setShowScrollDown(scrollHeight - scrollTop - clientHeight > 100);
    };
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // --- Streaming Fetch ---
  const sendMessage = useCallback(
    async (userMessage: string) => {
      if (!userMessage.trim() || isLoading) return;

      const userMsg: ChatMessage = {
        id: genId(),
        role: "user",
        content: userMessage.trim(),
      };

      const updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      setInput("");
      setIsLoading(true);

      const assistantId = genId();

      // Create placeholder assistant message
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      try {
        const controller = new AbortController();
        abortRef.current = controller;

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            language,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader");

        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulated += chunk;

          // Update the assistant message content
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: accumulated } : m,
            ),
          );
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          // User stopped generation
        } else {
          // Show error in the message
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      language === "id"
                        ? "⚠️ Maaf, terjadi kesalahan. Silakan coba lagi."
                        : "⚠️ Sorry, something went wrong. Please try again.",
                  }
                : m,
            ),
          );
        }
      } finally {
        setIsLoading(false);
        abortRef.current = null;
      }
    },
    [messages, isLoading, language],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handlePreset = (message: string) => {
    sendMessage(message);
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setHasNotification(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // Smart suggestions based on last AI message
  const lastAiMessage = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");
  const smartSuggestions = lastAiMessage
    ? getSmartSuggestions(lastAiMessage.content, messages, language)
    : [];

  const showPresets = messages.length === 0;

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleOpen}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            aria-label="Open AI Chat"
          >
            <Sparkles className="w-6 h-6" />
            {hasNotification && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[var(--background)]"
              />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-4 right-4 z-50 w-[92vw] max-w-[400px] h-[75vh] max-h-[600px] flex flex-col rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl shadow-2xl"
            style={{ background: "rgba(0, 0, 0, 0.92)" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 border-b border-white/10"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(128,128,128,0.2)" }}
                >
                  <Bot className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--foreground)] leading-tight">
                    {t.title}
                  </h3>
                  <p className="text-[10px] text-[var(--muted-foreground)]">
                    {t.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-2 rounded-lg hover:bg-white/10 transition cursor-pointer"
                  title={t.clearChat}
                >
                  <Trash2 className="w-4 h-4 text-[var(--muted-foreground)]" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 transition cursor-pointer"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4 text-[var(--muted-foreground)]" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scroll-smooth"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "var(--primary) transparent",
              }}
            >
              {/* Greeting */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2 items-start"
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: "rgba(128,128,128,0.2)" }}
                  >
                    <Bot className="w-4 h-4 text-[var(--primary)]" />
                  </div>
                  <div
                    className="rounded-2xl rounded-tl-sm px-3 py-2.5 max-w-[85%] border border-white/10"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <p className="text-sm text-[var(--foreground)] leading-relaxed whitespace-pre-wrap">
                      {t.greeting}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Preset Chips */}
              {showPresets && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap gap-2 pl-9"
                >
                  {t.presets.map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => handlePreset(preset.message)}
                      className="px-3 py-1.5 text-xs font-medium rounded-full border text-[var(--primary)] hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                      style={{
                        background: "rgba(128,128,128,0.08)",
                        borderColor: "rgba(128,128,128,0.15)",
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Messages */}
              {messages
                .filter((m) => m.role === "user" || m.content !== "")
                .map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-2 items-start ${
                      message.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background:
                          message.role === "user"
                            ? "var(--accent)"
                            : "rgba(128,128,128,0.2)",
                      }}
                    >
                      {message.role === "user" ? (
                        <User className="w-4 h-4 text-[var(--foreground)]" />
                      ) : (
                        <Bot className="w-4 h-4 text-[var(--primary)]" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`max-w-[85%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-[var(--primary)] text-white rounded-tr-sm"
                          : "border border-white/10 text-[var(--foreground)] rounded-tl-sm"
                      }`}
                      style={
                        message.role === "assistant"
                          ? { background: "rgba(255,255,255,0.03)" }
                          : undefined
                      }
                    >
                      {message.role === "assistant" ? (
                        <div
                          className="prose prose-invert prose-sm max-w-none [&>p]:mb-2 [&>ul]:mb-2 [&>ol]:mb-2 [&>p:last-child]:mb-0"
                          dangerouslySetInnerHTML={{
                            __html: formatMarkdown(message.content),
                          }}
                        />
                      ) : (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}

              {/* Typing Indicator */}
              {isLoading &&
                messages.length > 0 &&
                messages[messages.length - 1].content === "" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2 items-start"
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "rgba(128,128,128,0.2)" }}
                    >
                      <Bot className="w-4 h-4 text-[var(--primary)]" />
                    </div>
                    <div
                      className="rounded-2xl rounded-tl-sm px-4 py-3 border border-white/10"
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 rounded-full bg-[var(--primary)] animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-[var(--primary)] animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-[var(--primary)] animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

              {/* Smart Suggestions */}
              {!isLoading &&
                messages.length > 0 &&
                smartSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-2 pl-9"
                  >
                    {smartSuggestions.map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => handlePreset(suggestion)}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-full border text-[var(--muted-foreground)] hover:bg-white/10 hover:text-[var(--foreground)] transition cursor-pointer"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          borderColor: "rgba(255,255,255,0.08)",
                        }}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </motion.div>
                )}

              <div ref={messagesEndRef} />
            </div>

            {/* Scroll Down Button */}
            <AnimatePresence>
              {showScrollDown && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onClick={scrollToBottom}
                  className="absolute bottom-20 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Input Area */}
            <form
              onSubmit={handleSubmit}
              className="px-3 py-3 border-t border-white/10"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.placeholder}
                  disabled={isLoading}
                  className="flex-1 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)]/50 focus:ring-1 focus:ring-[var(--primary)]/20 transition disabled:opacity-50"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center hover:opacity-90 transition disabled:opacity-30 cursor-pointer shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[9px] text-[var(--muted-foreground)] text-center mt-1.5 opacity-60">
                {t.poweredBy}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// --- Minimal Markdown Formatter ---
function formatMarkdown(text: string): string {
  return (
    text
      // Bold
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      // Italic
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      // Inline code
      .replace(
        /`(.*?)`/g,
        '<code class="px-1 py-0.5 rounded text-xs" style="background:rgba(255,255,255,0.08);color:var(--primary)">$1</code>',
      )
      // Links
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline hover:opacity-80 transition" style="color:var(--primary)">$1</a>',
      )
      // Unordered lists
      .replace(/^[-•] (.+)$/gm, "<li>$1</li>")
      .replace(
        /(<li>.*<\/li>\n?)+/g,
        '<ul class="list-disc list-inside space-y-1">$&</ul>',
      )
      // Ordered lists
      .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
      // Headers
      .replace(
        /^### (.+)$/gm,
        '<h4 class="font-semibold mt-2" style="color:var(--foreground)">$1</h4>',
      )
      .replace(
        /^## (.+)$/gm,
        '<h3 class="font-bold mt-2" style="color:var(--foreground)">$1</h3>',
      )
      // Line breaks
      .replace(/\n\n/g, '</p><p class="mb-2">')
      .replace(/\n/g, "<br/>")
  );
}
