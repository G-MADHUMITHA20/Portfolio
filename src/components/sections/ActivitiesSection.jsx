import { CalendarCheck, PenTool } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import { Container, Surface } from '@/components/ui';
import './ActivitiesSection.css';

const ACTIVITY_ICONS = {
  pen: PenTool,
  calendar: CalendarCheck,
};

export function ActivitiesSection() {
  const { activitiesSection } = portfolioData;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="activities"
      ref={sectionRef}
      className="section activities-section"
    >
      <Container>
        <header
          className={`section-heading reveal ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <span className="section-heading__index">
            {activitiesSection.index}
          </span>
          <h2 className="section-heading__title">
            {activitiesSection.heading}
          </h2>
        </header>

        <div
          className={`activities-grid reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          {activitiesSection.entries.map((entry) => {
            const Icon = ACTIVITY_ICONS[entry.icon] || PenTool;

            return (
              <Surface
                key={entry.id}
                as="article"
                elevated
                interactive
                padding="md"
                className="activity-card"
              >
                <div className="activity-card__top">
                  <span className="activity-card__index">{entry.index}</span>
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
            );
          })}
        </div>
      </Container>
    </section>
  );
}
