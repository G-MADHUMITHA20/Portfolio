import { CalendarCheck, PenTool, Radio } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { Badge, Container, SectionHeader, Surface } from '@/components/ui';
import './ActivitiesSection.css';

const ACTIVITY_ICONS = {
  pen: PenTool,
  calendar: CalendarCheck,
};

export function ActivitiesSection() {
  const { activitiesSection } = siteConfig;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="activities"
      ref={sectionRef}
      className="section activities-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={activitiesSection.index}
            eyebrow={activitiesSection.eyebrow}
            title={activitiesSection.title}
            description={activitiesSection.description}
          />
        </div>

        <div className="activities-layout">
          <Surface
            elevated
            padding="md"
            className={`activities-org-panel reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div>
              <Badge variant="accent">
                <Radio size={12} aria-hidden="true" />
                <span>{activitiesSection.organization}</span>
              </Badge>
            </div>
            <h3 className="activities-org-panel__title">
              Technical community &amp; event leadership
            </h3>
            <p className="activities-org-panel__text">
              Collaborating within the IEEE Student Branch through technical
              writing, editorial leadership, and symposium coordination.
            </p>
          </Surface>

          <div
            className={`activities-timeline reveal reveal--delay-2 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            {activitiesSection.entries.map((entry) => {
              const Icon = ACTIVITY_ICONS[entry.icon] || PenTool;

              return (
                <article key={entry.id} className="activity-item">
                  <span className="activity-item__node" aria-hidden="true" />
                  <Surface interactive padding="md" className="activity-card">
                    <div className="activity-card__top">
                      <span className="activity-card__index">
                        {entry.index}
                      </span>
                      <Icon
                        size={16}
                        strokeWidth={1.75}
                        className="activity-card__icon"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="activity-card__role">{entry.role}</h3>
                      <p className="activity-card__context">{entry.context}</p>
                    </div>
                    <p className="activity-card__summary">{entry.summary}</p>
                  </Surface>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
