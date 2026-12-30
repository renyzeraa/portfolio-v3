import { Header } from './components/header';
import { HeroSection } from './components/sections/hero';
import { AboutMeSection } from './components/sections/about-me';
import { ServicesSection } from './components/sections/services';
import { WorkExperienceSection } from './components/sections/work-experience';
import { EducationSection } from './components/sections/education';
import { FaqSection } from './components/sections/faq';
import { Footer } from './components/footer';
import { LocaleContext } from './content';
import type { Locale } from './seo/site';

export function App({ locale }: { locale: Locale }) {
  return (
    <LocaleContext value={locale}>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <AboutMeSection />
          <ServicesSection />
          <WorkExperienceSection />
          {/* Seção de projetos pausada: para reativar, inclua <ProjectsSection /> aqui e 'projects' em SECTIONS no header */}
          <EducationSection />
          <FaqSection />
        </main>
        <Footer />
      </div>
    </LocaleContext>
  );
}
