// src/scripts/counter.ts

/**
 * animateCounter — rAF-based counter with easeOutExpo curve
 * Triggered by IntersectionObserver on .hero-stats
 */

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function animateCounter(
  el: HTMLElement,
  target: number,
  duration: number = 800,
  suffix: string = '',
): void {
  const start = performance.now();

  function step(now: number): void {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutExpo(progress);
    const current = Math.round(eased * target);

    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

export function initCounters(): void {
  const statsEl = document.querySelector<HTMLElement>('.hero-stats');
  if (!statsEl) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counters =
            entry.target.querySelectorAll<HTMLElement>('[data-counter]');
          counters.forEach((counter) => {
            const target = parseInt(counter.dataset.counter ?? '0', 10);
            const suffix = counter.dataset.suffix ?? '';
            animateCounter(counter, target, 800, suffix);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  observer.observe(statsEl);
}
