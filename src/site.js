/* saluxly.com — the bar, the phone menu, the language links and the impulse through the mark.
   No analytics, no cookies, no third-party scripts, and nothing is ever sent from the page. */
(function () {
  'use strict';
  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STORAGE = 'saluxly-lang';

  function remember(lang) {
    try { localStorage.setItem(STORAGE, lang); } catch (e) { /* storage may be unavailable */ }
  }

  // --- The bar shrinks after 80 px.
  var bar = doc.querySelector('[data-bar]');
  function onScroll() {
    if (bar) bar.classList.toggle('scrolled', window.scrollY > 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Phone menu: a full-screen sheet; Esc and any link close it.
  var menuButton = doc.querySelector('[data-menu-button]');
  var menu = doc.querySelector('[data-menu]');
  function setMenu(open) {
    if (!menu || !menuButton) return;
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    doc.body.classList.toggle('menu-open', open);
    if (open) menu.querySelector('a').focus();
  }
  if (menuButton) {
    menuButton.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (event) { if (event.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); } });
  }

  // --- Language links (at the foot) keep the section the reader is in.
  var sections = Array.prototype.slice.call(doc.querySelectorAll('main section[id]'));
  function currentSection() {
    var line = window.scrollY + 120;
    var id = '';
    sections.forEach(function (section) { if (section.offsetTop <= line) id = section.id; });
    return id;
  }
  Array.prototype.forEach.call(doc.querySelectorAll('[data-lang]'), function (link) {
    link.addEventListener('click', function () {
      remember(link.getAttribute('data-lang'));
      var id = currentSection();
      if (id) link.href = link.href.split('#')[0] + '#' + id;
    });
  });

  // --- The impulse through the mark follows the scroll. Each live mark carries --p, from 0 (only
  // what has fired is lit) to 1 (the whole mark); the stylesheet draws each fiber from it. Three
  // places: the hero's mark fires as the page starts to move ("top"), the one beside the three
  // steps runs as they pass ("track"), and the last one as it comes up the screen ("enter").
  // Without this script, and with reduced motion, every mark is simply whole.
  var pulses = Array.prototype.slice.call(doc.querySelectorAll('[data-pulse]'));
  if (!reduceMotion && pulses.length && window.requestAnimationFrame) {
    var track = doc.querySelector('[data-track]');
    var list = track ? track.querySelector('.steps') : null;
    var steps = Array.prototype.slice.call(doc.querySelectorAll('[data-step]'));
    var queued = false;
    var unit = function (value) { return value < 0 ? 0 : value > 1 ? 1 : value; };
    var paint = function () {
      queued = false;
      var height = window.innerHeight;
      pulses.forEach(function (pulse) {
        var mode = pulse.getAttribute('data-pulse');
        var p = 1;
        if (mode === 'top') {
          // The sinus node is lit from the start; the rest fires over the first half screen of scroll.
          p = Math.max(0.1, unit(window.scrollY / (height * 0.5)));
        } else if (mode === 'track' && list) {
          var box = list.getBoundingClientRect();
          p = unit((height * 0.75 - box.top) / Math.max(1, box.height - height * 0.15));
        } else if (mode === 'enter') {
          p = unit((height * 0.95 - pulse.getBoundingClientRect().top) / (height * 0.45));
        }
        pulse.style.setProperty('--p', p.toFixed(3));
      });
      steps.forEach(function (step) { step.classList.toggle('on', step.getBoundingClientRect().top < height * 0.72); });
    };
    var queue = function () { if (!queued) { queued = true; window.requestAnimationFrame(paint); } };
    doc.documentElement.classList.add('js-pulse');
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    paint();
  }
})();
