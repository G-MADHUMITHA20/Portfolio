import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useActiveSection } from '@/hooks/useActiveSection';
import { Button, Container } from '@/components/ui';
import './Navbar.css';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(
    () => siteConfig.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`.trim()}
    >
      <Container className="site-header__inner">
        <a href="#home" className="site-header__brand">
          <span className="site-header__mark" aria-hidden="true">
            {siteConfig.profile.initials}
          </span>
          <span className="site-header__name">{siteConfig.profile.name}</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`site-nav__link ${isActive ? 'site-nav__link--active' : ''}`.trim()}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <Button
            as="a"
            href="#contact"
            variant="primary"
            size="sm"
            rightIcon={<ArrowUpRight size={14} />}
          >
            Let&apos;s Connect
          </Button>
        </div>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>

      {mobileOpen ? (
        <div id="mobile-navigation" className="site-mobile-menu">
          <Container>
            <ul className="site-mobile-menu__list">
              {siteConfig.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`site-mobile-menu__link ${isActive ? 'site-mobile-menu__link--active' : ''}`.trim()}
                      onClick={handleNavClick}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="site-mobile-menu__footer">
              <Button
                as="a"
                href="#contact"
                variant="primary"
                size="sm"
                rightIcon={<ArrowUpRight size={14} />}
                onClick={handleNavClick}
              >
                Let&apos;s Connect
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
