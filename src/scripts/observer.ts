// src/scripts/observer.ts

/**
 * IntersectionObserver that adds 'revealed' class to elements with:
 * .reveal, .reveal-group, .heading-wipe, .pipeline-stage, .cert-border
 *
 * threshold: 0.15
 * rootMargin: '0px 0px -60px 0px'
 * triggerOnce: true (unobserve after trigger)
 */
export function initObserver(): void {
  const selectors = [
    '.reveal',
    '.reveal-group',
    '.heading-wipe',
    '.pipeline-stage',
    '.cert-border',
  ];

  const elements = document.querySelectorAll<HTMLElement>(selectors.join(', '));

  if (elements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    },
  );

  elements.forEach((el) => observer.observe(el));
}
