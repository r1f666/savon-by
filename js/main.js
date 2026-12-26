(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Мобильное меню
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.top')) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  // Подсветка раздела в нижней навигации
  var dockLinks = document.querySelectorAll('.dock a[data-nav]');
  if (dockLinks.length) {
    var path = window.location.pathname.replace(/\/index\.html$/, '/');
    dockLinks.forEach(function (a) {
      var key = a.getAttribute('data-nav');
      var active = (key === 'home' && path === '/') ||
                   (key === 'catalog' && path.indexOf('/catalog') === 0) ||
                   (key === 'blog' && path.indexOf('/blog') === 0);
      a.classList.toggle('is-active', active);
    });
  }

  // Фильтр каталога
  var chips = document.querySelector('.chips');
  if (chips) {
    var cards = document.querySelectorAll('.card');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var f = b.getAttribute('data-filter');
      chips.querySelectorAll('.chip').forEach(function (c) {
        c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        card.hidden = !(f === 'all' || card.getAttribute('data-cat') === f);
      });
    });
  }

  // Цели аналитики (впишите номер счётчика Яндекс.Метрики в YM_ID)
  var YM_ID = 0;
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-goal]');
    if (!el) return;
    var goal = el.getAttribute('data-goal');
    try {
      if (typeof window.ym === 'function' && YM_ID) window.ym(YM_ID, 'reachGoal', goal);
      if (typeof window.gtag === 'function') window.gtag('event', goal, { event_category: 'contact' });
    } catch (err) {}
  });
})();
