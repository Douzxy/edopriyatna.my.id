"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";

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

export default function AboutPage() {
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
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Me</h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          I&apos;m a dedicated and creative full-stack web developer with a
          strong passion for building user-friendly, efficient, and impactful
          web applications. My coding journey began with curiosity and has grown
          into a professional path fueled by constant learning and real-world
          project experience.
        </p>
      </motion.div>

      {/* Education & Experience & Achiement */}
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
            Experience
          </h2>

          <CardItem
            imageSrc="/images/StafACT.jpg"
            alt="Student One Islamic School"
            title="Staff ICT – Student One Islamic School"
            subtitle="2025 - Present"
            description="At Student One Islamic School, I provide technical and administrative support, including developing a Laravel-based fisheries website, managing digital platforms, and assisting in academic and extracurricular activities."
          />

          <CardItem
            imageSrc="/images/ITTS.jpg"
            alt="Institut Teknologi Tangerang Selatan"
            title="IT Support – Institut Teknologi Tangerang Selatan"
            subtitle="Feb 2024 - May 2024"
            description="During my internship, I assisted with website development, maintained computer lab equipment, and supported day-to-day IT operations within the campus environment."
          />
        </motion.div>

        {/* Achiement */}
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
            Achiement
          </h2>

          <CardItem
            imageSrc="/images/lksbanten.jpg"
            alt="3rd Place – LKS Banten IT Software Solution for Business"
            title="3rd Place – LKS Banten"
            subtitle="2025"
            description="Won 3rd place in the provincial LKS competition (IT Software Solution for Business), showcasing competence in building software solutions aligned with business needs and industry standards."
          />
          <CardItem
            imageSrc="/images/lkstangsel.jpg"
            alt="1st Place – LKS Tangerang Selatan IT Software Solution for Business"
            title="1st Place – LKS Tangerang Selatan"
            subtitle="2025"
            description="Achieved 1st place in the city-level LKS (IT Software Solution for Business), demonstrating strong skills in business-oriented software development and problem-solving under pressure."
          />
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
            Education
          </h2>

          <CardItem
            imageSrc="/images/SmkAlAmanah.jpg"
            alt="SMK Al Amanah"
            title="SMK Al Amanah – RPL (Rekayasa Perangkat Lunak)"
            subtitle="2022 - 2025"
            description="At SMK Al Amanah, I focused on Software Engineering, building a strong foundation in programming, software development, and real project implementation. The hands-on curriculum gave me experience with web development, database management, and teamwork, helping me grow into an industry-ready developer."
          />
        </motion.div>
      </div>
    </section>
  );
}
