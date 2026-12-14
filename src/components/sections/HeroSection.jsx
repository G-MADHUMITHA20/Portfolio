import { ArrowRight, Download } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Badge, Button, Container, SocialIcon, Surface } from '@/components/ui';
import './HeroSection.css';

export function HeroSection() {
  const { profile, hero, socialLinks } = siteConfig;

  const dossierRows = [
    { key: 'Institution', value: profile.institution },
    { key: 'Discipline', value: profile.degree },
    { key: 'Target Role', value: profile.role },
    { key: 'Focus', value: profile.focus },
    { key: 'Email', value: profile.email },
  ];

  return (
    <section id="home" className="hero-section">
      <Container className="hero-grid">
        <div className="animate-fade-up">
          <Badge variant="status" dot>
            {profile.availability}
          </Badge>

          <p className="hero-eyebrow">
            <span className="hero-eyebrow__dot" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="hero-title">
            Hi, I&apos;m{' '}
            <span className="hero-title__name">{profile.name}</span> —{' '}
            <span className="editorial-serif">aspiring</span> Full Stack
            Developer.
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
              href={profile.resume.href}
              download={profile.resume.download ? profile.resume.fileName : undefined}
              variant="secondary"
              size="lg"
              leftIcon={<Download size={16} />}
            >
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div className="hero-socials">
            <span className="hero-socials__label">Profiles</span>
            <div className="hero-socials__list">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  className="hero-social-link"
                  aria-label={social.label}
                >
                  <SocialIcon id={social.id} size={14} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <Surface
          elevated
          padding="none"
          className="hero-dossier animate-fade-up animate-delay-1"
        >
          <div className="hero-dossier__header">
            <div className="hero-dossier__identity">
              <div className="hero-dossier__monogram" aria-hidden="true">
                {profile.initials}
              </div>
              <div>
                <div className="hero-dossier__name">{profile.name}</div>
                <div className="hero-dossier__sub">
                  Editable Profile · {profile.initials}
                </div>
              </div>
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
