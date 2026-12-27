let activeScrollRaf: number | null = null;
let cleanupInterrupt: (() => void) | null = null;

export function cancelSmoothScroll(): void {
  if (activeScrollRaf !== null) {
    window.cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }
  if (cleanupInterrupt) {
    cleanupInterrupt();
    cleanupInterrupt = null;
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Deliberate cinematic scroll so visitors can preview the entire site
 * on their way to the selected section. Cancels immediately if the user
 * scrolls manually, touches, or presses a navigation key.
 */
export function smoothScrollToY(
  targetY: number,
  options?: { minMs?: number; maxMs?: number },
  onComplete?: () => void
): void {
  cancelSmoothScroll();

  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
  const clampedTarget = Math.max(0, Math.min(targetY, maxScroll));
  const startY = window.scrollY;
  const distance = clampedTarget - startY;

  if (Math.abs(distance) < 4) {
    onComplete?.();
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: clampedTarget, behavior: 'auto' });
    onComplete?.();
    return;
  }

  // Slow, readable glide proportional to distance (e.g., 1000px ~ 1500ms, 4000px ~ 4400ms)
  const minMs = options?.minMs ?? 1500;
  const maxMs = options?.maxMs ?? 4500;
  const duration = Math.max(minMs, Math.min(Math.abs(distance) * 1.1, maxMs));
  const startTime = performance.now();

  const abort = () => cancelSmoothScroll();
  window.addEventListener('wheel', abort, { passive: true, once: true });
  window.addEventListener('touchstart', abort, { passive: true, once: true });
  window.addEventListener('keydown', abort, { passive: true, once: true });

  cleanupInterrupt = () => {
    window.removeEventListener('wheel', abort);
    window.removeEventListener('touchstart', abort);
    window.removeEventListener('keydown', abort);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const nextY = startY + distance * easeInOutCubic(progress);

    window.scrollTo({ top: nextY, behavior: 'auto' });

    if (progress < 1) {
      activeScrollRaf = window.requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
      onComplete?.();
    }
  };

  activeScrollRaf = window.requestAnimationFrame(step);
}

export function smoothScrollToElement(
  el: HTMLElement,
  offset = 96,
  onComplete?: () => void
): void {
  const rect = el.getBoundingClientRect();
  const targetY = window.scrollY + rect.top - offset;
  smoothScrollToY(targetY, undefined, onComplete);
}

export function smoothScrollToSection(sectionId: string, customOffset?: number): void {
  if (sectionId === 'home') {
    smoothScrollToY(0, { minMs: 1500, maxMs: 4500 });
    return;
  }
  const el = document.getElementById(sectionId);
  if (!el) return;
  const offset = customOffset ?? (window.innerWidth <= 1023 ? 80 : 98);
  smoothScrollToElement(el, offset);
}
