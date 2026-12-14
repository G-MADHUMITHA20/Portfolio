import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Container, SectionHeader, SocialIcon } from '@/components/ui';
import './AboutSection.css';

const PILLAR_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  briefcase: Briefcase,
  cpu: Cpu,
};

export function AboutSection() {
  const { about, socialLinks } = siteConfig;

  return (
    <section id="about" className="section">
      <Container>
        <SectionHeader
          index={about.index}
          eyebrow={about.eyebrow}
          title={about.title}
        />

        <div className="about-layout">
          <div className="about-narrative">
            <p className="about-lead">{about.leadStatement}</p>

            <div className="about-paragraphs">
              {about.paragraphs.map((text, idx) => (
                <p key={idx} className="about-paragraph">
                  {text}
                </p>
              ))}
            </div>

            <div className="about-connect">
              <h3 className="about-connect__title">
                Social &amp; Developer Profiles
              </h3>
              <div className="about-connect__grid">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noreferrer' : undefined}
                    className="about-connect__link"
                  >
                    <div className="about-connect__left">
                      <span className="about-connect__icon">
                        <SocialIcon id={social.id} size={16} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="about-connect__label">
                          {social.label}
                        </div>
                        <div className="about-connect__handle">
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="about-connect__arrow" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="about-pillars">
            {about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Layers;
              return (
                <article key={pillar.index} className="about-pillar">
                  <div className="about-pillar__top">
                    <span className="about-pillar__index">{pillar.index}</span>
                    <Icon
                      size={17}
                      strokeWidth={1.75}
                      className="about-pillar__icon"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="about-pillar__title">{pillar.title}</h3>
                  <p className="about-pillar__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
