import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <SkillsSection />
    <ExperienceSection />
    <ProjectsSection />
    <EducationSection />
    <ContactSection />
    <footer className="py-8 text-center text-sm font-mono border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 animated-bg-grid opacity-10" />
      <p className="relative z-10 text-gradient-rainbow">© 2025 Anandaraj M. Built with passion & precision.</p>
    </footer>
  </div>
);

export default Index;
