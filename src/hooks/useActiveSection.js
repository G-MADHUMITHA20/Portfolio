import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently closest to the viewport reading zone.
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

      const scrollPosition = window.scrollY;
      const viewportBottom = scrollPosition + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (viewportBottom >= documentHeight - 24) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const offset = 130;
      let current = elements[0].id;

      for (const el of elements) {
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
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
