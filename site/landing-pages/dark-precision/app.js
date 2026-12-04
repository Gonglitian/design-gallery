(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- command palette ---------- */
  const CMDS = [
    { ic: 'D', label: 'Deploy policy to fleet', meta: ['⌘', 'D'] },
    { ic: 'R', label: 'Replay episode', meta: ['G', 'R'] },
    { ic: 'C', label: 'Compare checkpoints', meta: ['G', 'C'] },
    { ic: 'T', label: 'Open teleop session', meta: ['⌘', 'T'] },
    { ic: 'E', label: 'Export dataset slice', meta: ['⌘', 'E'] },
    { ic: '?', label: 'Search documentation', meta: ['?'] },
  ];
  const input = document.getElementById('cmd'), list = document.getElementById('cmd-list'), toast = document.getElementById('toast');
  let items = [], active = 0;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function render() {
    const q = input.value.trim().toLowerCase();
    items = CMDS.filter(c => c.label.toLowerCase().includes(q));
    active = Math.min(active, Math.max(items.length - 1, 0));
    list.innerHTML = items.length ? items.map((c, i) => {
      const L = esc(c.label), hl = q ? L.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), m => `<mark>${m}</mark>`) : L;
      return `<li class="opt" role="option" id="opt-${i}" aria-selected="${i === active}"><span class="ic" aria-hidden="true">${c.ic}</span>${hl}<span class="meta">${c.meta.map(k => `<kbd>${k}</kbd>`).join('')}</span></li>`;
    }).join('') : '<li class="empty" role="option" aria-disabled="true">No commands found</li>';
    input.setAttribute('aria-activedescendant', items.length ? `opt-${active}` : '');
  }
  function run(i) { const c = items[i]; if (!c) return; toast.textContent = `Ran “${c.label}” (demo)`; toast.classList.add('on'); clearTimeout(run.t); run.t = setTimeout(() => toast.classList.remove('on'), 1800); }
  input.addEventListener('input', () => { active = 0; render(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { active = (active + 1) % Math.max(items.length, 1); render(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { active = (active - 1 + items.length) % Math.max(items.length, 1); render(); e.preventDefault(); }
    else if (e.key === 'Enter') { run(active); e.preventDefault(); }
    else if (e.key === 'Escape') { input.value = ''; active = 0; render(); }
  });
  list.addEventListener('mousemove', e => { const o = e.target.closest('.opt'); if (o) { const i = +o.id.split('-')[1]; if (i !== active) { active = i; render(); } } });
  list.addEventListener('click', e => { const o = e.target.closest('.opt'); if (o) run(+o.id.split('-')[1]); });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); } });
  render();

  /* ---------- fleet dots ---------- */
  const dots = document.querySelector('.dots');
  for (let i = 0; i < 48; i++) { const d = document.createElement('i'); if ([2,5,6,9,13,14,17,21,22,25,29,30,33,37,38,41,45].includes(i)) d.className = 'on'; if (i === 18 || i === 40) d.className = 'warn'; dots.append(d); }

  /* ---------- hover glow follows pointer ---------- */
  document.querySelectorAll('.tile').forEach(t => t.addEventListener('pointermove', e => {
    const r = t.getBoundingClientRect(); t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------- reveal ---------- */
  const rv = document.querySelectorAll('.rv');
  if (reduce) rv.forEach(n => n.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach((e, k) => { if (e.isIntersecting) { e.target.style.transitionDelay = `${k * 60}ms`; e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 }); rv.forEach(n => io.observe(n)); }
})();
