export interface CanvasFrameState {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  time: number;
  delta: number;
  reducedMotion: boolean;
  pointer: {
    x: number;
    y: number;
    active: boolean;
  };
}

export interface ManagedCanvasOptions {
  /** Maximum devicePixelRatio for Retina crispness without excessive GPU fill (default: 2) */
  maxDpr?: number;
  /** Track pointer coordinates relative to the canvas bounds */
  trackPointer?: boolean;
  /** Target max frames per second (default: 60) */
  fps?: number;
  /** Called whenever canvas dimensions or theme tokens change */
  onResize?: (width: number, height: number, dpr: number) => void;
  /** Called when color scheme or root attributes mutate */
  onThemeChange?: () => void;
  /** Frame render callback */
  onFrame: (state: CanvasFrameState) => void;
}

export interface ManagedCanvasController {
  pause: () => void;
  play: () => void;
  isPaused: () => boolean;
  redraw: () => void;
  destroy: () => void;
}

/**
 * Resolves a CSS color or custom property on an element to an RGB tuple.
 * Uses a tiny shared 1x1 offscreen canvas so modern CSS colors (oklch, light-dark, color-mix)
 * convert cleanly to numeric [r, g, b] for fast canvas drawing.
 */
let colorProbeCtx: CanvasRenderingContext2D | null = null;

export function resolveColorToRgb(
  el: Element,
  cssValue: string,
  fallback: [number, number, number] = [120, 120, 120]
): [number, number, number] {
  if (typeof document === 'undefined') return fallback;
  if (!colorProbeCtx) {
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    colorProbeCtx = probe.getContext('2d', { willReadFrequently: true });
  }
  const ctx = colorProbeCtx;
  if (!ctx) return fallback;

  let resolved = cssValue.trim();
  if (resolved.startsWith('--')) {
    resolved = getComputedStyle(el).getPropertyValue(resolved).trim();
  } else if (resolved === 'currentColor') {
    resolved = getComputedStyle(el).color.trim();
  }
  if (!resolved) return fallback;

  // light-dark() follows the color-scheme of the element, which the canvas does not know.
  if (resolved.includes('light-dark')) {
    const sample = document.createElement('span');
    sample.style.color = resolved;
    el.append(sample);
    resolved = getComputedStyle(sample).color;
    sample.remove();
  }

  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000000';
  ctx.fillStyle = resolved;
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  return [data[0] ?? fallback[0], data[1] ?? fallback[1], data[2] ?? fallback[2]];
}

/**
 * Mounts a Retina-aware, offscreen-pausing, reduced-motion-safe 2D canvas loop.
 * Designed to be called inside a Custom Element's connectedCallback and cleaned up in disconnectedCallback.
 */
export function mountManagedCanvas(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  options: ManagedCanvasOptions
): ManagedCanvasController {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      pause: () => {},
      play: () => {},
      isPaused: () => true,
      redraw: () => {},
      destroy: () => {},
    };
  }

  const maxDpr = options.maxDpr ?? 2;
  const frameInterval = 1000 / (options.fps ?? 60);

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId: number | null = null;
  let inViewport = true;
  let userPaused = false;
  let tabHidden = document.hidden;
  let lastTimestamp = 0;
  let elapsed = 0;

  const pointer = { x: -9999, y: -9999, active: false };
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const schemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
  let reducedMotion = motionQuery.matches;

  function renderOnce(now: number, delta: number) {
    if (!ctx || width <= 0 || height <= 0) return;
    options.onFrame({
      ctx,
      width,
      height,
      dpr,
      time: elapsed,
      delta,
      reducedMotion,
      pointer,
    });
    lastTimestamp = now;
  }

  function resize() {
    const rect = host.getBoundingClientRect();
    const nextWidth = Math.max(1, Math.round(rect.width));
    const nextHeight = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    if (nextWidth === width && nextHeight === height && nextDpr === dpr) return;

    width = nextWidth;
    height = nextHeight;
    dpr = nextDpr;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    options.onResize?.(width, height, dpr);
    renderOnce(performance.now(), 16.67);
  }

  function shouldAnimate() {
    return !reducedMotion && !userPaused && inViewport && !tabHidden;
  }

  function tick(now: number) {
    rafId = null;
    if (!shouldAnimate()) return;

    const rawDelta = lastTimestamp ? now - lastTimestamp : frameInterval;
    if (rawDelta >= frameInterval * 0.85) {
      const clampedDelta = Math.min(rawDelta, 64);
      elapsed += clampedDelta;
      renderOnce(now, clampedDelta);
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function syncLoop() {
    if (shouldAnimate()) {
      if (rafId === null) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    } else {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      renderOnce(performance.now(), 0);
    }
  }

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(host);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target === host) {
          inViewport = entry.isIntersecting;
        }
      }
      syncLoop();
    },
    { threshold: 0.01 }
  );
  intersectionObserver.observe(host);

  const handleVisibility = () => {
    tabHidden = document.hidden;
    syncLoop();
  };
  document.addEventListener('visibilitychange', handleVisibility);

  const handleMotionChange = (e: MediaQueryListEvent) => {
    reducedMotion = e.matches;
    syncLoop();
  };
  motionQuery.addEventListener('change', handleMotionChange);

  const notifyTheme = () => {
    options.onThemeChange?.();
    renderOnce(performance.now(), 0);
  };
  schemeQuery.addEventListener('change', notifyTheme);

  const rootObserver = new MutationObserver(notifyTheme);
  rootObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'data-theme', 'style'],
  });

  const handlePointerMove = (e: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (inside) {
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (reducedMotion) renderOnce(performance.now(), 0);
    } else if (pointer.active) {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }
  };

  const handlePointerLeave = () => {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
  };

  if (options.trackPointer) {
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.documentElement.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  }

  resize();
  syncLoop();

  return {
    pause() {
      userPaused = true;
      syncLoop();
    },
    play() {
      userPaused = false;
      syncLoop();
    },
    isPaused() {
      return userPaused;
    },
    redraw() {
      renderOnce(performance.now(), 0);
    },
    destroy() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      rootObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
      schemeQuery.removeEventListener('change', notifyTheme);
      if (options.trackPointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('blur', handlePointerLeave);
        document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      }
    },
  };
}

/** Connects the pause button inside a moving surface with its canvas. Returns the cleanup. */
export function bindMotionToggle(host: HTMLElement, controller: ManagedCanvasController): () => void {
  const button = host.querySelector<HTMLButtonElement>('[data-action="toggle"]');
  const toggle = () => {
    if (controller.isPaused()) controller.play();
    else controller.pause();
    button!.textContent = (controller.isPaused() ? button!.dataset.play : button!.dataset.pause)!;
  };
  button?.addEventListener('click', toggle);
  return () => button?.removeEventListener('click', toggle);
}
