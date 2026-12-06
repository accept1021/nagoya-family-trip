/* 나고야 가족여행 일정표 — 최소 인터랙션 */
(function () {
  'use strict';

  /* ---------------------------------------------- sticky nav highlight */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.subnav a[href^="#"]')
  );
  var targets = navLinks
    .map(function (a) {
      var el = document.querySelector(a.getAttribute('href'));
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  function setActive() {
    if (!targets.length) return;
    var y = window.scrollY + 120;
    var current = targets[0];
    targets.forEach(function (t) {
      if (t.el.offsetTop <= y) current = t;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a === current.link);
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      setActive();
      toggleTop();
      ticking = false;
    });
  }, { passive: true });

  /* ------------------------------------------------------ back to top */
  var topBtn = document.getElementById('totop');
  function toggleTop() {
    if (!topBtn) return;
    topBtn.classList.toggle('is-on', window.scrollY > 700);
  }
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------- checklist persistence */
  var KEY = 'nagoya-trip-checklist-v1';
  var boxes = Array.prototype.slice.call(
    document.querySelectorAll('#checklist-items input[type="checkbox"]')
  );

  function load() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(KEY) || '[]');
      boxes.forEach(function (b) {
        if (saved.indexOf(b.id) !== -1) b.checked = true;
      });
    } catch (e) { /* 저장소를 쓸 수 없는 환경이면 그냥 넘어갑니다 */ }
  }

  function save() {
    try {
      var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.id; });
      window.localStorage.setItem(KEY, JSON.stringify(on));
    } catch (e) { /* 무시 */ }
  }

  boxes.forEach(function (b) { b.addEventListener('change', save); });

  load();
  setActive();
  toggleTop();
})();
