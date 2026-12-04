(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero video: autoplay only when motion is allowed; toggle button for WCAG 2.2.2
  const hv = document.getElementById('heroVideo'), tg = document.getElementById('heroToggle');
  const setBtn = p => { tg.textContent = p ? '►' : '❚❚'; tg.setAttribute('aria-label', p ? 'Play background video' : 'Pause background video'); tg.setAttribute('aria-pressed', String(p)); };
  if (hv) {
    if (!reduce) hv.play().catch(() => setBtn(true)); else setBtn(true);
    tg.addEventListener('click', () => { hv.paused ? (hv.play(), setBtn(false)) : (hv.pause(), setBtn(true)); });
  }

  // Mini nav appears after hero
  const mini = document.getElementById('mini'), hero = document.querySelector('.hero');
  new IntersectionObserver(([e]) => mini.classList.toggle('on', !e.isIntersecting), { threshold: 0.05 }).observe(hero);

  // Lazy videos: attach src when near viewport, play only while visible
  const vids = document.querySelectorAll('video[data-src]');
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src) { v.src = v.dataset.src; }
      if (!reduce) v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: '200px 0px' });
  vids.forEach(v => { io.observe(v); if (reduce) v.controls = true; });

  // Reveal on scroll
  const rv = document.querySelectorAll('.rv');
  if (reduce) rv.forEach(n => n.classList.add('in'));
  else { const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { threshold: 0.15 }); rv.forEach(n => ro.observe(n)); }

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const text = document.querySelector(b.dataset.copy).innerText;
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    b.textContent = 'Copied'; b.classList.add('done');
    setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('done'); }, 1600);
  }));
})();
