import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Project from "@/components/project";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden ">
      <Hero />
      <About />
      <Services />
      <Project />
      <Contact />
      <Footer />
    </main>
  );
}
