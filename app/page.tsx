import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { PortfolioFooter } from "@/components/portfolio/portfolio-footer";
import { PortfolioHeader } from "@/components/portfolio/portfolio-header";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { StackSection } from "@/components/portfolio/stack-section";

export default function Home() {
  return (
    <main className="portfolio-shell min-h-screen overflow-hidden font-mono">
      <div className="portfolio-grid-bg pointer-events-none fixed inset-0" />
      <div className="portfolio-glow pointer-events-none fixed inset-x-0 top-0 h-96" />

      <div className="relative mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-5 lg:px-8">
        <PortfolioHeader />
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
        <PortfolioFooter />
      </div>
    </main>
  );
}
