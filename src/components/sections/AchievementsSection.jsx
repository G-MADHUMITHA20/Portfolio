import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { Badge, Container, SectionHeader, Surface } from '@/components/ui';
import './AchievementsSection.css';

export function AchievementsSection() {
  const { achievementsSection } = siteConfig;
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="section achievements-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={achievementsSection.index}
            eyebrow={achievementsSection.eyebrow}
            title={achievementsSection.title}
            description={achievementsSection.description}
          />
        </div>

        <div className="achievements-layout">
          <div
            className={`achievements-group reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="achievements-group__header">
              <span className="achievements-group__heading achievements-group__heading--accent">
                <Trophy size={14} aria-hidden="true" />
                <span>Achievements</span>
              </span>
              <span className="achievements-group__count">
                0{achievementsSection.achievements.length}
              </span>
            </div>

            <div className="award-list">
              {achievementsSection.achievements.map((item) => (
                <Surface
                  key={item.id}
                  as="article"
                  elevated
                  interactive
                  padding="md"
                  className="award-card"
                >
                  <div className="award-card__top">
                    <Badge variant="accent">{item.tag}</Badge>
                    <Award
                      size={16}
                      className="award-card__icon"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="award-card__title">{item.title}</h3>
                  <p className="award-card__detail">{item.detail}</p>
                </Surface>
              ))}
            </div>
          </div>

          <div
            className={`achievements-group reveal reveal--delay-2 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="achievements-group__header">
              <span className="achievements-group__heading">
                <BadgeCheck size={14} aria-hidden="true" />
                <span>Certifications</span>
              </span>
              <span className="achievements-group__count">
                0{achievementsSection.certifications.length}
              </span>
            </div>

            <div className="cert-ledger">
              {achievementsSection.certifications.map((cert) => (
                <article key={cert.id} className="cert-row">
                  <div className="cert-row__issuer">
                    <BadgeCheck
                      size={13}
                      className="cert-row__icon"
                      aria-hidden="true"
                    />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="cert-row__title">{cert.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
