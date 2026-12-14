import { useEffect } from 'react';
import { Layout } from '@/components/layout';
import {
  AboutSection,
  AchievementsSection,
  ActivitiesSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  ResumeSection,
  SkillsSection,
} from '@/components/sections';
import { portfolioData } from '@/data/portfolioData';

export function App() {
  useEffect(() => {
    const name = portfolioData.personal.name.trim();
    document.title = name
      ? `${name} — CS Engineering & Full Stack Developer`
      : 'Portfolio — CS Engineering & Full Stack Developer';
  }, []);

  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <AchievementsSection />
      <ActivitiesSection />
      <ResumeSection />
      <ContactSection />
    </Layout>
  );
}

export default App;
