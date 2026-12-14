import { Calendar, GraduationCap } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { Badge, Container, SectionHeader, Surface } from '@/components/ui';
import './EducationSection.css';

export function EducationSection() {
  const { education } = siteConfig;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section edu-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={education.index}
            eyebrow={education.eyebrow}
            title={education.title}
            description={education.description}
          />
        </div>

        <div className="edu-timeline">
          {education.entries.map((entry, idx) => {
            const isCurrent = entry.status === 'Current';
            const delayClass = idx === 0 ? 'reveal--delay-1' : 'reveal--delay-2';

            return (
              <article
                key={entry.id}
                className={`edu-item reveal ${delayClass} ${isInView ? 'reveal--visible' : ''}`.trim()}
              >
                <span
                  className={`edu-item__node ${isCurrent ? 'edu-item__node--current' : ''}`.trim()}
                  aria-hidden="true"
                />

                <Surface elevated={isCurrent} interactive padding="md" className="edu-card">
                  <div className="edu-card__top">
                    <div className="edu-card__meta">
                      <span className="edu-card__date">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{entry.duration}</span>
                      </span>
                      {entry.status ? (
                        <Badge variant="accent">{entry.status}</Badge>
                      ) : null}
                    </div>

                    {entry.primaryMetric ? (
                      <div className="edu-card__score-box">
                        <span className="edu-card__score-label">
                          {entry.primaryMetric.label}
                        </span>
                        <span className="edu-card__score-value">
                          {entry.primaryMetric.value}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <div className="edu-card__header">
                    <h3 className="edu-card__institution">
                      {entry.institution}
                    </h3>
                    {entry.credential ? (
                      <p className="edu-card__credential">
                        <GraduationCap
                          size={15}
                          aria-hidden="true"
                          style={{
                            display: 'inline',
                            verticalAlign: '-2px',
                            marginRight: 'var(--space-2)',
                            color: 'var(--color-accent)',
                          }}
                        />
                        {entry.credential}
                      </p>
                    ) : null}
                  </div>

                  {entry.milestones ? (
                    <div className="edu-milestones">
                      {entry.milestones.map((milestone) => (
                        <div key={milestone.label} className="edu-milestone">
                          <div className="edu-milestone__left">
                            <span className="edu-milestone__title">
                              {milestone.label}
                            </span>
                            <span className="edu-milestone__year">
                              {milestone.year}
                            </span>
                          </div>
                          <span className="edu-milestone__score">
                            {milestone.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </Surface>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
