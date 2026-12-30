/** Coalesce viewport changes, including layout shifts during image/font loading. */
export function watchScroll(target: Element, render: () => void) {
  let frame = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  };
  const observer = new ResizeObserver(schedule);
  observer.observe(target);
  observer.observe(document.body);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  render();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

export function progress(top: number, height: number) {
  return Math.min(1, Math.max(0, -top / Math.max(1, height - innerHeight)));
}
