import { useMemo } from 'react';
import { Building2, Calendar, ExternalLink, FileText } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useDocumentAvailability } from '@/hooks/useDocumentAvailability';
import { useInView } from '@/hooks/useInView';
import { resolvePublicUrl } from '@/utils/pdfAvailability';
import { Badge, Button, Container, Surface } from '@/components/ui';
import './ExperienceSection.css';

export function ExperienceSection() {
  const { experience } = portfolioData;
  const [sectionRef, isInView] = useInView();

  const documentUrls = useMemo(
    () =>
      experience.entries.flatMap((entry) =>
        (entry.documents || []).map((doc) => doc.url)
      ),
    [experience.entries]
  );

  const documentAvailability = useDocumentAvailability(documentUrls);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section exp-section"
    >
      <Container>
        <header
          className={`exp-header reveal ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <div className="exp-header__title-group">
            <span className="exp-header__index">{experience.index}</span>
            <h2 className="exp-header__title">{experience.heading}</h2>
          </div>
          <span className="exp-header__subtitle">{experience.subtitle}</span>
        </header>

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
                    <span className="exp-card__duration">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{entry.duration}</span>
                    </span>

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

                    {entry.documents?.length ? (
                      <div className="exp-card__documents">
                        {entry.documents.map((doc) => {
                          const isAvailable = Boolean(
                            documentAvailability[doc.url]
                          );
                          const resolvedUrl = resolvePublicUrl(doc.url);

                          return isAvailable ? (
                            <Button
                              key={doc.id}
                              as="a"
                              href={resolvedUrl}
                              target="_blank"
                              rel="noreferrer"
                              variant="secondary"
                              size="sm"
                              leftIcon={<FileText size={13} />}
                              rightIcon={<ExternalLink size={12} />}
                            >
                              {doc.label}
                            </Button>
                          ) : (
                            <Button
                              key={doc.id}
                              variant="secondary"
                              size="sm"
                              disabled
                              leftIcon={<FileText size={13} />}
                            >
                              {doc.label}
                            </Button>
                          );
                        })}
                      </div>
                    ) : null}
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
