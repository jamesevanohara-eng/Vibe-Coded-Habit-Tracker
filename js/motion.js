// Pointer spotlight on cards and a ripple on button presses.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = '.stat, .panel, .habit-card, .challenge-card, .entry-card';

  document.addEventListener('pointermove', e => {
    const card = e.target.closest(cards);
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - box.left}px`);
    card.style.setProperty('--my', `${e.clientY - box.top}px`);
  });

  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('button')) return;
    const ring = document.createElement('span');
    ring.className = 'ripple';
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
    document.body.append(ring);
    ring.addEventListener('animationend', () => ring.remove());
  });
})();
