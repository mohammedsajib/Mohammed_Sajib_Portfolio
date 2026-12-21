// Rotating typed titles with colors for the hero subtitle
(function () {
  var el = document.getElementById('typed-title');
  if (!el) return;
  var titles = [
    'AI/ML Engineer',
    'Machine Learning Engineer',
    'Python Developer',
    'NLP Enthusiast',
    'FastAPI Developer'
  ];
  var ti = 0, ci = titles[0].length, deleting = true;
  el.textContent = titles[0];
  function tick() {
    var word = titles[ti];
    if (deleting) {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % titles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 45);
    } else {
      word = titles[ti];
      ci++;
      el.textContent = word.slice(0, ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 85);
    }
  }
  setTimeout(tick, 1800);
})();
