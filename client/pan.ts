/** Apply identical normalized translations to all images, even after a resize. */
export function bindPan(host: HTMLElement, signal: AbortSignal) {
  const view = host.querySelector<HTMLElement>('[data-viewport]')!;
  const images = view.querySelectorAll('img');
  const reset = host.querySelector<HTMLElement>('button[data-pan="reset"]')!;
  let scale = 1, x = 0, y = 0;
  const pointers = new Map<number, PointerEvent>();
  let tap: PointerEvent | undefined;

  function update(zoom: number, left: number, top: number) {
    scale = Math.max(1, Math.min(6, zoom));
    const limit = (scale - 1) * 50;
    x = Math.max(-limit, Math.min(limit, left));
    y = Math.max(-limit, Math.min(limit, top));
    images.forEach(img => {
      img.style.transform = `translate(${x}%, ${y}%) scale(${scale})`;
    });
    view.style.touchAction = scale > 1 || host instanceof HTMLDialogElement ? 'none' : 'pan-y';
    reset.textContent = Math.round(scale * 100) + '%';
    reset.setAttribute('aria-label', `${reset.dataset.label}: ${reset.textContent}`);
  }
  const restore = () => update(1, 0, 0);
  restore();

  host.addEventListener('click', event => {
    const action = (event.target as HTMLElement).closest('button')?.dataset.pan;
    if (action === 'in') update(scale + .5, x, y);
    if (action === 'out') update(scale - .5, x, y);
    if (action === 'reset') restore();
  }, { signal });
  host.addEventListener('keydown', event => {
    if (event.key === '+') update(scale + .5, x, y);
    else if (event.key === '-') update(scale - .5, x, y);
    else if (event.key === '0') restore();
    else if (scale > 1 && event.key.startsWith('Arrow')) {
      update(scale, x + (event.key === 'ArrowLeft' ? 8 : event.key === 'ArrowRight' ? -8 : 0),
        y + (event.key === 'ArrowUp' ? 8 : event.key === 'ArrowDown' ? -8 : 0));
    } else return;
    event.preventDefault();
  }, { signal });

  view.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    pointers.set(event.pointerId, event);
    tap = pointers.size === 1 ? event : undefined;
    view.setPointerCapture(event.pointerId);
  }, { signal });
  view.addEventListener('pointermove', event => {
    const old = pointers.get(event.pointerId);
    if (!old) return;
    if (tap && Math.hypot(event.clientX - tap.clientX, event.clientY - tap.clientY) > 6) tap = undefined;
    pointers.set(event.pointerId, event);
    const other = Array.from(pointers.values()).find(p => p.pointerId !== event.pointerId);
    if (other) {
      const distance = (p: PointerEvent) => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY);
      update(scale * distance(event) / Math.max(1, distance(old)), x, y);
    } else if (scale > 1) {
      const rect = images[0].parentElement!.getBoundingClientRect();
      update(scale, x + 100 * (event.clientX - old.clientX) / rect.width,
        y + 100 * (event.clientY - old.clientY) / rect.height);
    }
  }, { signal });
  // Panning without dragging (WCAG 2.5.7): a click moves that point to the centre.
  view.addEventListener('pointerup', event => {
    if (!tap || scale === 1) return;
    const { clientX, clientY } = event;
    const rect = Array.from(images, img => img.parentElement!.getBoundingClientRect())
      .find(r => clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom);
    if (rect) update(scale, x + 50 - 100 * (clientX - rect.left) / rect.width, y + 50 - 100 * (clientY - rect.top) / rect.height);
  }, { signal });
  view.addEventListener('lostpointercapture', event => pointers.delete(event.pointerId), { signal });
  return { restore, zoomed: () => scale > 1 };
}
