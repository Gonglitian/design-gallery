(function () {
  var b = document.getElementById('theme-toggle'); if (!b) return;
  var root = document.documentElement;
  function paint(d) {
    root.classList.toggle('dark', d);
    b.textContent = d ? 'Dark' : 'Light';
    b.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme');
  }
  paint(root.classList.contains('dark'));
  b.addEventListener('click', function () {
    var d = !root.classList.contains('dark');
    try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch (e) {}
    paint(d);
  });
})();
