import AboutSection from "@/components/about";
import ContactSection from "@/components/contact";
import ExperienceSection from "@/components/experience";
import Footer from "@/components/footer";
import HeroSection from "@/components/Hero";
import SkillsSection from "@/components/skills";
import { ProjectsTimeline } from "@/components/projects";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsTimeline />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
