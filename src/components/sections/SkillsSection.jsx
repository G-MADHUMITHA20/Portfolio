import {
  Code2,
  Cpu,
  Database,
  Globe,
  Users,
  Wrench,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { Container, SectionHeader } from '@/components/ui';
import './SkillsSection.css';

const CATEGORY_ICONS = {
  code: Code2,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
  users: Users,
};

export function SkillsSection() {
  const { skills } = siteConfig;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section skills-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={skills.index}
            eyebrow={skills.eyebrow}
            title={skills.title}
            description={skills.description}
          />
        </div>

        <div
          className={`skills-matrix reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          {skills.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;

            return (
              <article key={category.id} className="skills-cell">
                <header className="skills-cell__header">
                  <div className="skills-cell__title-group">
                    <span className="skills-cell__index">{category.index}</span>
                    <h3 className="skills-cell__title">{category.title}</h3>
                  </div>
                  <Icon
                    size={16}
                    strokeWidth={1.75}
                    className="skills-cell__icon"
                    aria-hidden="true"
                  />
                </header>

                <ul className="skills-cell__items">
                  {category.items.map((item) => (
                    <li key={item} className="skill-chip">
                      <span className="skill-chip__dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
