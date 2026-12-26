// Plays Lottie files from assets/lottie/. The drawn capybara stays if a file is missing.
(() => {
  const moods = ['sleeping', 'tea', 'celebrate', 'chilling'];
  const players = {};
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const moodNow = () => {
    const h = new Date().getHours();
    if (pct() === 100) return 'celebrate';
    if (h >= 22 || h < 6) return 'sleeping';
    return h < 12 ? 'tea' : 'chilling';
  };

  function show() {
    const player = players[moodNow()];
    if (player) document.getElementById('heroCapy').replaceChildren(player);
  }

  const baseRender = render;
  render = () => { baseRender(); show(); };

  moods.forEach(async mood => {
    try {
      const res = await fetch(`assets/lottie/${mood}.json`);
      if (!res.ok || !window.lottie) return;
      const box = document.createElement('div');
      box.className = 'lottie-box';
      const anim = lottie.loadAnimation({
        container: box, renderer: 'svg', loop: true,
        autoplay: !still, animationData: await res.json()
      });
      if (still) anim.goToAndStop(0, true);
      players[mood] = box;
      show();
    } catch (err) {
      console.info(`No Lottie file for "${mood}"`, err);
    }
  });
})();
