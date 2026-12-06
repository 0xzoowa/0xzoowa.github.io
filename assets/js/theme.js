/* Theme toggle + the little face that watches your cursor. No dependencies. */
(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var btn = document.querySelector('.theme-toggle');
  var chrome = { dark: '#14121c', light: '#f6f5fb' };

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', chrome[theme]);
    if (btn) btn.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }

  apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  var face = document.querySelector('.character-face');
  var body = document.querySelector('.character');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  if (face && body && !calm && fine) {
    window.addEventListener('pointermove', function (e) {
      var r = body.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      var dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      face.style.transform = 'translate(' + (dx * 22).toFixed(1) + 'px,' + (dy * 16).toFixed(1) + 'px)';
    }, { passive: true });
  }
})();
