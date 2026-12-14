import { Building2, Calendar } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { Badge, Container, SectionHeader, Surface } from '@/components/ui';
import './ExperienceSection.css';

export function ExperienceSection() {
  const { experience } = siteConfig;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section exp-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={experience.index}
            eyebrow={experience.eyebrow}
            title={experience.title}
            description={experience.description}
          />
        </div>

        <div className="exp-timeline">
          {experience.entries.map((entry, idx) => {
            const delayClass = idx === 0 ? 'reveal--delay-1' : 'reveal--delay-2';
            const isPrimaryIdentity = entry.identity === 'solidpro';

            return (
              <article
                key={entry.id}
                className={`exp-entry exp-entry--${entry.identity} reveal ${delayClass} ${isInView ? 'reveal--visible' : ''}`.trim()}
              >
                <span className="exp-entry__node" aria-hidden="true" />

                <Surface
                  elevated={isPrimaryIdentity}
                  interactive
                  padding="lg"
                  className="exp-card"
                >
                  <div className="exp-card__identity">
                    <div className="exp-card__brand-row">
                      <div className="exp-card__monogram" aria-hidden="true">
                        {entry.monogram}
                      </div>
                      <span className="exp-card__duration">
                        <Calendar size={13} aria-hidden="true" />
                        <span>{entry.duration}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="exp-card__role">{entry.role}</h3>
                      <p className="exp-card__company">
                        <Building2
                          size={14}
                          className="exp-card__company-icon"
                          aria-hidden="true"
                        />
                        <span>{entry.company}</span>
                      </p>
                    </div>

                    <div className="exp-card__tags">
                      {entry.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant={isPrimaryIdentity ? 'accent' : 'neutral'}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="exp-card__details">
                    <span className="exp-card__label">Key Contributions</span>
                    <ul className="exp-card__list">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="exp-card__list-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Surface>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
