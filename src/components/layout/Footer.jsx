import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Container, SocialIcon } from '@/components/ui';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__meta">
          <span>{siteConfig.profile.name}</span>
          <span aria-hidden="true">/</span>
          <span>{siteConfig.profile.institution}</span>
          <span aria-hidden="true">/</span>
          <span>{year}</span>
        </div>

        <div className="site-footer__links">
          {siteConfig.socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noreferrer' : undefined}
              className="site-footer__icon-link"
              aria-label={social.label}
            >
              <SocialIcon id={social.id} size={15} />
            </a>
          ))}
          <a
            href="#home"
            className="site-footer__icon-link"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
