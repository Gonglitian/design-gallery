(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const live = $('#live'), say = m => { live.textContent = ''; setTimeout(() => (live.textContent = m), 30); };
  const DEF = { accent: '#4f46e5', radius: 10, mode: 'light' };
  const SW = ['#4f46e5', '#0f766e', '#c2410c', '#be123c', '#7c3aed', '#0369a1', '#171717'];
  let st = { ...DEF, ...(JSON.parse(localStorage.getItem('kit-theme') || 'null') || {}) };

  /* ---- contrast helper: choose white/black ink for the accent ---- */
  const lum = hex => { const c = hex.replace('#', '').match(/../g).map(h => { const v = parseInt(h, 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const inkFor = hex => ratio(hex, '#ffffff') >= 4.5 ? '#ffffff' : '#111111';

  function apply(save = true) {
    root.style.setProperty('--accent', st.accent);
    root.style.setProperty('--accent-ink', inkFor(st.accent));
    root.style.setProperty('--radius', st.radius + 'px');
    root.dataset.theme = st.mode;
    $('#radius').value = st.radius; $('#radius-v').textContent = st.radius + 'px';
    $$('#swatches [data-c]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === st.accent)));
    $('#swatches input').value = st.accent;
    $$('#mode button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === st.mode)));
    $('#out').value = `:root{\n  --accent: ${st.accent};\n  --accent-ink: ${inkFor(st.accent)};\n  --radius: ${st.radius}px;\n}\n/* mode: ${st.mode} → <html data-theme="${st.mode}"> */`;
    if (save) try { localStorage.setItem('kit-theme', JSON.stringify(st)); } catch (e) {}
  }

  /* ---- build swatches ---- */
  const sw = $('#swatches');
  SW.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.dataset.c = c; b.style.background = c; b.setAttribute('aria-label', `Accent ${c}`); b.onclick = () => { st.accent = c; apply(); }; sw.append(b); });
  const pick = Object.assign(document.createElement('input'), { type: 'color' }); pick.setAttribute('aria-label', 'Custom accent color');
  pick.oninput = () => { st.accent = pick.value; apply(); }; sw.append(pick);

  $('#radius').oninput = e => { st.radius = +e.target.value; apply(); };
  $$('#mode button').forEach(b => b.onclick = () => { st.mode = b.dataset.mode; apply(); });
  $('#modeBtn').onclick = () => { st.mode = st.mode === 'dark' ? 'light' : 'dark'; apply(); say(`${st.mode} mode`); };
  $('#reset').onclick = () => { st = { ...DEF }; apply(); say('Theme reset'); };

  /* ---- dialog ---- */
  const dlg = $('#themePanel'), open = () => { dlg.show(); $('#tpClose').focus(); }, close = () => { dlg.close(); $('#themeBtn').focus(); };
  $('#themeBtn').onclick = () => dlg.open ? close() : open();
  $$('[data-open-theme]').forEach(b => b.onclick = open);
  $('#tpClose').onclick = close;
  dlg.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); close(); } });

  /* ---- copy ---- */
  const copy = async (text, btn) => { try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); } const o = btn.textContent; btn.textContent = 'Copied'; say('Copied to clipboard'); setTimeout(() => (btn.textContent = o), 1400); };
  $('#copyTokens').onclick = e => copy($('#out').value, e.currentTarget);
  $$('[data-copy]').forEach(b => b.onclick = () => copy($(b.dataset.copy).innerText, b));

  /* ---- switch ---- */
  $$('.switch').forEach(s => s.onclick = () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true')));

  /* ---- tabs (roving tabindex + arrow keys) ---- */
  $$('[role=tablist]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const sel = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); t.focus(); };
    tabs.forEach((t, i) => { t.onclick = () => sel(t); t.onkeydown = e => { if (e.key === 'ArrowRight') sel(tabs[(i + 1) % tabs.length]); if (e.key === 'ArrowLeft') sel(tabs[(i - 1 + tabs.length) % tabs.length]); }; });
  });

  /* ---- TOC scroll-spy ---- */
  const toc = $$('.toc a'), byId = new Map(toc.map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) toc.forEach(a => a.setAttribute('aria-current', String(a === byId.get(e.target.id)))); }), { rootMargin: '-20% 0px -70% 0px' });
  byId.forEach((_, id) => io.observe(document.getElementById(id)));

  apply(false);
})();
