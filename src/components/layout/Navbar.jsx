import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/hooks/useTheme';
import { Button, Container } from '@/components/ui';
import './Navbar.css';

function scrollToSection(href) {
  const id = href.replace(/^#/, '');
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const behavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, '', '#home');
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  const scrollMarginTop =
    parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
  const targetTop =
    target.getBoundingClientRect().top + window.scrollY - scrollMarginTop;

  window.scrollTo({ top: Math.max(0, targetTop), behavior });
  window.history.replaceState(null, '', `#${id}`);
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'home');
  const brandLabel = portfolioData.personal.name.trim();
  const isDark = theme === 'dark';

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

  const handleNavClick = (event, href) => {
    event.preventDefault();
    const wasOpen = mobileOpen;
    setMobileOpen(false);

    if (wasOpen) {
      window.requestAnimationFrame(() => scrollToSection(href));
    } else {
      scrollToSection(href);
    }
  };

  const themeToggleLabel = isDark
    ? 'Switch to light theme'
    : 'Switch to dark theme';

  return (
    <header
      className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`.trim()}
    >
      <Container className="site-header__inner">
        <a
          href="#home"
          className="site-header__brand"
          onClick={(event) => handleNavClick(event, '#home')}
        >
          {brandLabel ? (
            <span className="site-header__name">{brandLabel}</span>
          ) : (
            <span className="sr-only">Home</span>
          )}
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`site-nav__link ${isActive ? 'site-nav__link--active' : ''}`.trim()}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon-btn"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Button
            as="a"
            href="#contact"
            variant="primary"
            size="sm"
            rightIcon={<ArrowUpRight size={14} />}
            onClick={(event) => handleNavClick(event, '#contact')}
          >
            Let&apos;s Connect
          </Button>
        </div>

        <div className="site-header__mobile-controls">
          <button
            type="button"
            className="site-header__icon-btn"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="site-header__icon-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </Container>

      {mobileOpen ? (
        <div id="mobile-navigation" className="site-mobile-menu">
          <Container>
            <ul className="site-mobile-menu__list">
              {portfolioData.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`site-mobile-menu__link ${isActive ? 'site-mobile-menu__link--active' : ''}`.trim()}
                      onClick={(event) => handleNavClick(event, item.href)}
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
                onClick={(event) => handleNavClick(event, '#contact')}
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
