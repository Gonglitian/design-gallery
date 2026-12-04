(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll-spy: highlight the section whose top crossed 35% of the viewport
  const links = [...document.querySelectorAll('.spy a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const setCur = id => links.forEach(a => a.setAttribute('aria-current', String(a === map.get(id))));
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-35% 0px -60% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  setCur('about');

  // Paper cards: hover/focus plays a short clip (lazy-attached), never under reduced motion
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.paper[data-video]').forEach(card => {
      let v;
      const start = () => {
        if (!v) { v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: card.dataset.video }); v.setAttribute('aria-hidden', 'true'); card.querySelector('.thumb').append(v); }
        v.play().then(() => card.classList.add('playing')).catch(() => {});
      };
      const stop = () => { if (v) { v.pause(); card.classList.remove('playing'); } };
      card.addEventListener('mouseenter', start); card.addEventListener('mouseleave', stop);
      card.addEventListener('focusin', start); card.addEventListener('focusout', stop);
    });
  }

  // Theme toggle (persists)
  const btn = document.getElementById('theme'), root = document.documentElement;
  const sync = () => { const d = root.dataset.theme === 'dark'; btn.textContent = d ? 'Light' : 'Dark'; btn.setAttribute('aria-pressed', String(d)); };
  btn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('rh-theme', root.dataset.theme); } catch (e) {} sync(); });
  sync();
})();
