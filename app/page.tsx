import Hero from "@/components/hero";
import About from "@/components/about";
import Project from "@/components/project";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import SoftSkill from "@/components/soft-skill";
import Experience from "@/components/experience";
import Certification from "@/components/certification";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden ">
      <Hero />
      <About />
      <SoftSkill />
      <Experience />
      <Certification />
      <Project />
      <Contact />
      <Footer />
    </main>
  );
}
