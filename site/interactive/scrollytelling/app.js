(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fig = document.getElementById('fig'), stage = document.getElementById('stage');
  const cap = document.getElementById('cap'), bars = [...document.querySelectorAll('.progress i')];
  const NAMES = ['Observation', 'Encoder', 'Tokens', 'Policy', 'Action chunk', 'Closed loop'];
  let step = 0, visible = false, mounted = false, raf = 0, t0 = 0;

  /* ---- 1. 图进入画面才渲染：克隆 <template> 中的 SVG ---- */
  const mount = () => {
    if (mounted) return; mounted = true;
    stage.replaceChildren(document.getElementById('fig-tpl').content.cloneNode(true));
    buildWaypoints(); tick(performance.now());
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { mount(); loop(); } else cancelAnimationFrame(raf); }, { rootMargin: '100px' }).observe(fig);

  /* ---- 2. 文字步进：中线穿过哪张卡，就切到哪一步 ---- */
  const steps = [...document.querySelectorAll('.step')];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(+e.target.dataset.step); }), { rootMargin: matchMedia('(max-width: 900px)').matches ? '-62% 0px -30% 0px' : '-45% 0px -45% 0px' });
  steps.forEach(s => io.observe(s));
  function setStep(n) {
    step = n; fig.dataset.step = n;
    steps.forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
    bars.forEach((b, i) => b.classList.toggle('on', i <= n));
    cap.textContent = `Step ${n + 1} — ${NAMES[n]}`;
    t0 = performance.now();
    if (reduce) tick(t0);
  }

  /* ---- 3. 机械臂：沿轨迹做两连杆逆运动学 ---- */
  const BASE = { x: 150, y: 530 }, L1 = 150, L2 = 160;
  let path, len = 0;
  function buildWaypoints() {
    path = stage.querySelector('.traj'); len = path.getTotalLength();
    const g = stage.querySelector('#wps'), mini = stage.querySelector('#mini-wps');
    for (let i = 0; i < 8; i++) {
      const p = path.getPointAtLength(len * i / 7);
      g.insertAdjacentHTML('beforeend', `<circle class="wp" cx="${p.x}" cy="${p.y}" r="5"/>`);
      mini.insertAdjacentHTML('beforeend', `<circle class="wp" cx="${548 + i * 28}" cy="${520 - Math.sin(i / 7 * Math.PI) * 26}" r="6"/>`);
    }
  }
  function ik(x, y) {
    const dx = x - BASE.x, dy = y - BASE.y, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 1);
    const a2 = Math.acos((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2));
    const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
    const ex = BASE.x + L1 * Math.cos(a1), ey = BASE.y + L1 * Math.sin(a1);
    return { ex, ey, x: ex + L2 * Math.cos(a1 + a2), y: ey + L2 * Math.sin(a1 + a2) };
  }
  function draw(p) {
    const k = ik(p.x, p.y), $ = id => stage.querySelector(id);
    $('#l1').setAttribute('x2', k.ex); $('#l1').setAttribute('y2', k.ey);
    $('#l2').setAttribute('x1', k.ex); $('#l2').setAttribute('y1', k.ey); $('#l2').setAttribute('x2', k.x); $('#l2').setAttribute('y2', k.y);
    $('#j2').setAttribute('cx', k.ex); $('#j2').setAttribute('cy', k.ey); $('#ee').setAttribute('cx', k.x); $('#ee').setAttribute('cy', k.y);
  }
  function tick(now) {
    if (!mounted) return;
    let u = 0;
    if (step >= 4) u = reduce ? 1 : ((now - t0) / 3200) % 1;      // 跟踪动作块
    const s = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; // easeInOutCubic
    const p = path.getPointAtLength(len * s);
    const sway = (reduce || step >= 4) ? 0 : Math.sin(now / 900) * 4;   // 待机微动
    draw({ x: p.x + sway, y: p.y });
  }
  function loop() { if (reduce || !visible) return; tick(performance.now()); raf = requestAnimationFrame(loop); }
})();
