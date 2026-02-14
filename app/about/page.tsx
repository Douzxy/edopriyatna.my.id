"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useLanguage } from "@/components/language-provider";
import { dictionaries } from "@/app/data/dictionaries";

const ParticleBackground = dynamic(
  () => import("@/components/particlesAbout"),
  {
    ssr: false,
  },
);

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
  }),
};

const CardItem = ({
  imageSrc,
  title,
  subtitle,
  description,
  alt,
}: {
  imageSrc: string;
  title: string;
  subtitle: string;
  description: string;
  alt: string;
}) => (
  <div className="flex flex-col items-center md:flex-row md:items-start gap-4 md:gap-6 bg-[#111] p-5 md:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center md:text-left">
    <div className="w-28 h-28 md:w-24 md:h-24 flex items-center justify-center">
      <Image
        src={imageSrc}
        alt={alt}
        width={112}
        height={112}
        loading="lazy"
        className="rounded-xl object-cover shadow-md w-full h-full"
      />
    </div>
    <div className="flex-1">
      <h3 className="font-semibold text-lg md:text-xl text-white">{title}</h3>
      <p className="text-sm text-gray-400 mb-1 md:mb-2">{subtitle}</p>
      <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

// Image paths for each section (static, not translated)
const experienceImages = ["/images/StafACT.jpg", "/images/ITTS.jpg"];
const experienceAlts = [
  "Student One Islamic School",
  "Institut Teknologi Tangerang Selatan",
];
const achievementImages = ["/images/lksbanten.jpg", "/images/lkstangsel.jpg"];
const educationImages = ["/images/SmkAlAmanah.jpg"];
const educationAlts = ["SMK Al Amanah"];

export default function AboutPage() {
  const { language } = useLanguage();
  const t = dictionaries[language];
  const page = t.aboutPage;

  return (
    <section className="relative w-full bg-[var(--background)] text-white py-16 px-4 sm:px-6 md:px-12 lg:px-24 overflow-hidden min-h-screen">
      {/* Particle Background */}
      <div className="hidden sm:block">
        <ParticleBackground />
      </div>

      {/* Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 relative z-10 px-2"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">{page.title}</h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          {page.description}
        </p>
      </motion.div>

      {/* Education & Experience & Achievement */}
      <div className="space-y-16 sm:space-y-20 max-w-5xl mx-auto relative z-10 px-2">
        {/* Experience */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          custom={2}
          className="space-y-8"
        >
          <h2 className="text-3xl font-semibold flex items-center gap-3 text-[#569CD6]">
            <Briefcase />
            {page.experienceTitle}
          </h2>

          {page.experiences.map(
            (
              exp: { title: string; subtitle: string; description: string },
              index: number,
            ) => (
              <CardItem
                key={index}
                imageSrc={experienceImages[index] || "/images/default.jpg"}
                alt={experienceAlts[index] || exp.title}
                title={exp.title}
                subtitle={exp.subtitle}
                description={exp.description}
              />
            ),
          )}
        </motion.div>

        {/* Achievement */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          custom={2}
          className="space-y-8"
        >
          <h2 className="text-3xl font-semibold flex items-center gap-3 text-[#FFD700]">
            <Briefcase />
            {page.achievementTitle}
          </h2>

          {page.achievements.map(
            (
              ach: {
                title: string;
                subtitle: string;
                description: string;
                alt: string;
              },
              index: number,
            ) => (
              <CardItem
                key={index}
                imageSrc={achievementImages[index] || "/images/default.jpg"}
                alt={ach.alt}
                title={ach.title}
                subtitle={ach.subtitle}
                description={ach.description}
              />
            ),
          )}
        </motion.div>

        {/* Education */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          custom={1}
          className="space-y-8"
        >
          <h2 className="text-3xl font-semibold flex items-center gap-3 text-[#4EC9B0]">
            <GraduationCap />
            {page.educationTitle}
          </h2>

          {page.education.map(
            (
              edu: { title: string; subtitle: string; description: string },
              index: number,
            ) => (
              <CardItem
                key={index}
                imageSrc={educationImages[index] || "/images/default.jpg"}
                alt={educationAlts[index] || edu.title}
                title={edu.title}
                subtitle={edu.subtitle}
                description={edu.description}
              />
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
}
