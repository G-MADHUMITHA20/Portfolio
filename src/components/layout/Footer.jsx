import { getSocialLinks, portfolioData } from '@/data/portfolioData';
import { Container } from '@/components/ui';
import './Footer.css';

export function Footer() {
  const displayName = portfolioData.personal.name.trim();
  const footerLinks = getSocialLinks(portfolioData.personal).filter(
    (item) => item.id === 'linkedin' || item.id === 'github'
  );

  if (!displayName && footerLinks.length === 0) {
    return null;
  }

  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        {displayName ? (
          <div className="site-footer__name">{displayName}</div>
        ) : (
          <div />
        )}

        {footerLinks.length > 0 ? (
          <nav className="site-footer__links" aria-label="Footer links">
            {footerLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="site-footer__text-link"
              >
                {social.label}
              </a>
            ))}
          </nav>
        ) : null}
      </Container>
    </footer>
  );
}
