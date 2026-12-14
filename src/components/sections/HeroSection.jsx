import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useResumeAvailability } from '@/hooks/useResumeAvailability';
import { resolvePublicUrl } from '@/utils/pdfAvailability';
import { Badge, Button, Container, Surface } from '@/components/ui';
import './HeroSection.css';

export function HeroSection() {
  const { personal, profile, hero, resumeSection } = portfolioData;
  const displayName = personal.name.trim();
  const { status } = useResumeAvailability(resumeSection.fileUrl);
  const isResumeAvailable = status === 'available';
  const resolvedResumeUrl = resolvePublicUrl(resumeSection.fileUrl);

  const dossierRows = [
    { key: 'Institution', value: profile.institution },
    { key: 'Discipline', value: profile.degree },
    { key: 'Target Role', value: profile.role },
    { key: 'Focus', value: profile.focus },
    { key: 'Location', value: personal.location?.trim() },
    { key: 'Email', value: personal.email?.trim() },
  ].filter((row) => Boolean(row.value));

  return (
    <section id="home" className="hero-section">
      <Container className="hero-grid">
        <div className="animate-fade-up">
          <Badge variant="status" dot>
            {profile.availability}
          </Badge>

          <h1 className="hero-title">
            {displayName ? (
              <>
                Hi, I&apos;m{' '}
                <span className="hero-title__name">{displayName}</span> —{' '}
                <span className="editorial-serif">aspiring</span> Full Stack
                Developer.
              </>
            ) : (
              <>
                Computer Science student &amp;{' '}
                <span className="editorial-serif">aspiring</span> Full Stack
                Developer.
              </>
            )}
          </h1>

          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <Button
              as="a"
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              as="a"
              href={isResumeAvailable ? resolvedResumeUrl : profile.resume.href}
              download={
                isResumeAvailable ? resumeSection.downloadFileName : undefined
              }
              variant="secondary"
              size="lg"
              leftIcon={<Download size={16} />}
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <Surface
          elevated
          padding="none"
          className="hero-dossier animate-fade-up animate-delay-1"
        >
          <div className="hero-dossier__header">
            <div className="hero-dossier__name">
              {displayName || profile.role}
            </div>
            <span className="hero-dossier__tag">CSE</span>
          </div>

          <div className="hero-dossier__rows">
            {dossierRows.map((row) => (
              <div key={row.key} className="hero-dossier__row">
                <span className="hero-dossier__key">{row.key}</span>
                <span className="hero-dossier__val">{row.value}</span>
              </div>
            ))}
          </div>
        </Surface>
      </Container>
    </section>
  );
}
