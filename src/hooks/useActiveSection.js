import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently active based on the sticky header height
 * and each section's position in the viewport.
 */
export function useActiveSection(sectionIds, defaultId = 'home') {
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    if (!sectionIds?.length) return undefined;

    const getElements = () =>
      sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    const updateActiveFromScroll = () => {
      const elements = getElements();
      if (!elements.length) return;

      if (window.scrollY <= 8) {
        setActiveId(elements[0].id);
        return;
      }

      const viewportBottom = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (viewportBottom >= documentHeight - 4) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const header = document.querySelector('.site-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 68;
      const readingLine = headerHeight + 48;

      let current = elements[0].id;

      for (const el of elements) {
        const top = el.getBoundingClientRect().top;
        if (top <= readingLine) {
          current = el.id;
        }
      }

      setActiveId(current);
    };

    updateActiveFromScroll();

    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, [sectionIds]);

  return activeId;
}
