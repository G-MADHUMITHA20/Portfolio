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

export function App() {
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
