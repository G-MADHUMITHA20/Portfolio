import {
  Code2,
  Cpu,
  Database,
  Globe,
  Users,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import { Container } from '@/components/ui';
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
  const { skills } = portfolioData;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section skills-section"
    >
      <Container>
        <header
          className={`section-heading reveal ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <h2 className="section-heading__title">{skills.heading}</h2>
        </header>

        <div
          className={`skills-matrix reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          {skills.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;

            return (
              <article key={category.id} className="skills-cell">
                <header className="skills-cell__header">
                  <h3 className="skills-cell__title">{category.title}</h3>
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
