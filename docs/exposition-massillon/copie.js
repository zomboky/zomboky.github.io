// Petit script de la copie : menu mobile, retour en haut, visionneuse des galeries.
(function () {
  var nav = document.getElementById('TINY_MENU');
  if (nav) {
    var btn = nav.querySelector('[data-testid=tinymenu-menubutton]');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('kgNViD');
      btn.setAttribute('aria-expanded', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('[data-testid$=-toggler]').forEach(function (t) {
      t.addEventListener('click', function () { t.closest('li').classList.toggle('aczmQ0'); });
    });
  }
  var top = document.querySelector('[id^=BACK_TO_TOP_BUTTON]');
  if (top) {
    top.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
    addEventListener('scroll', function () {
      var on = scrollY > 300;
      top.style.visibility = on ? 'visible' : ''; top.style.opacity = on ? 1 : ''; top.style.transition = on ? 'opacity .5s' : '';
    }, { passive: true });
  }

  var photos = [].slice.call(document.querySelectorAll('img[data-zoom]')), box, i;
  function show(n) {
    i = (n + serie.length) % serie.length;
    box.querySelector('img').src = serie[i].dataset.zoom;
    box.querySelector('p').textContent = serie[i].dataset.title || '';
  }
  var serie;
  function close() { if (box) { box.remove(); box = null; } }
  photos.forEach(function (ph) {
    ph.addEventListener('click', function () {
      serie = photos.filter(function (x) { return x.dataset.galerie === ph.dataset.galerie; });
      box = document.createElement('div'); box.id = 'visionneuse';
      box.innerHTML = '<img alt=""><p></p><button class="fermer" aria-label="Fermer">\u00d7</button>' +
        '<button class="prec" aria-label="Photo pr\u00e9c\u00e9dente">\u2039</button><button class="suiv" aria-label="Photo suivante">\u203a</button>';
      document.body.appendChild(box);
      box.addEventListener('click', function (e) {
        if (e.target.className === 'prec') show(i - 1);
        else if (e.target.className === 'suiv') show(i + 1);
        else if (e.target.tagName !== 'IMG') close();
      });
      show(serie.indexOf(ph));
    });
  });
  document.addEventListener('keydown', function (e) {
    if (!box) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
