import dynamic from 'next/dynamic';
import HeroOverlay from "@/app/components/ui/HeroOverlay";
import AboutSection from "@/app/components/ui/AboutSection";
import ProjectsSection from "@/app/components/ui/ProjectsSection";
import ExperienceTimeline from "@/app/components/ui/ExperienceTimeline";
import ContactForm from "@/app/components/ui/ContactForm";

const Scene = dynamic(() => import("@/app/components/3d/Scene"), { ssr: false });
const SkillSphere = dynamic(() => import("@/app/components/3d/SkillSphere"), { ssr: false });

export default function Home() {
  return (
    <div className="w-full text-white">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <Scene />
        <HeroOverlay />
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <section className="min-h-screen bg-black flex flex-col items-center justify-center relative py-20 border-t border-white/5" id="skills">
        <div className="absolute inset-0 bg-gradient-radial from-neon-blue/5 to-transparent opacity-50 pointer-events-none" />
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 relative z-10 text-center">
          Tech <span className="text-neon-blue">Stack</span>
        </h2>
        <div className="w-full max-w-4xl h-[600px] relative z-10">
          <SkillSphere />
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Experience Section */}
      <ExperienceTimeline />

      {/* Contact Section */}
      <ContactForm />

      <footer className="py-8 bg-black text-center text-gray-500 text-sm border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Mayank Daryani. Built with Next.js, Three.js & Tailwind.</p>
      </footer>
    </div>
  );
}
