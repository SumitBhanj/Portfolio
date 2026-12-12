/* Sumit Bhanj Portfolio — plain JavaScript, no libraries */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Scroll-driven 3D welcome intro ---------- */
  var intro = $('#top'), stage = $('#stage'), text = $('#wtext'), hint = $('#hint'), nav = $('#nav');
  var RED = [225, 6, 0], DARK = [11, 11, 11];
  var ease = function (p) { return p * p * (3 - 2 * p); };
  var mix = function (p) {
    return 'rgb(' + RED.map(function (a, i) { return Math.round(a + (DARK[i] - a) * p); }).join(',') + ')';
  };

  function progress() {
    var h = intro.offsetHeight - window.innerHeight;
    return Math.min(1, Math.max(0, window.scrollY / h));
  }
  function render() {
    var p = progress(), e = ease(p);
    text.style.animation = 'none';
    text.style.transform = 'translate3d(0,' + (-e * 55) + 'vh,' + (-e * 320) + 'px) rotateX(' + (-e * 90) + 'deg)';
    text.style.opacity = Math.max(0, 1 - Math.max(0, p - 0.35) / 0.55);
    stage.style.background = mix(Math.max(0, (p - 0.25) / 0.75));
    hint.style.opacity = Math.max(0, 1 - p * 5);
    var n = Math.min(1, Math.max(0, (p - 0.55) / 0.3));   // navbar fades in late in the transition
    nav.style.opacity = n;
    nav.style.visibility = n > 0 ? 'visible' : 'hidden';
    nav.style.pointerEvents = n > 0.2 ? 'auto' : 'none';
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { render(); ticking = false; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', render);
  render();

  /* ---------- 2. Reveal sections as they enter the screen ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  /* ---------- 3. Menu + search overlays ---------- */
  var menu = $('#menu'), search = $('#search'), mBtn = $('#mBtn'), sBtn = $('#sBtn'), q = $('#q');
  var lastFocus = null;

  function openOverlay(o) {
    closeOverlays(true);
    lastFocus = document.activeElement;
    o.classList.add('open');
    document.body.classList.add('no-scroll');
    mBtn.setAttribute('aria-expanded', String(o === menu));
    setTimeout(function () { (o === search ? q : o.querySelector('a')).focus({ preventScroll: true }); }, 150);
  }
  // keepLock = true when another overlay is about to open straight away
  function closeOverlays(keepLock) {
    menu.classList.remove('open');
    search.classList.remove('open');
    mBtn.setAttribute('aria-expanded', 'false');
    if (!keepLock) document.body.classList.remove('no-scroll');
  }
  mBtn.addEventListener('click', function () {
    menu.classList.contains('open') ? (closeOverlays(), restoreFocus()) : openOverlay(menu);
  });
  sBtn.addEventListener('click', function () { openOverlay(search); renderResults(''); });
  function restoreFocus() { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeOverlays(); restoreFocus(); } });
  document.querySelectorAll('[data-close]').forEach(function (b) {
    b.addEventListener('click', function () { closeOverlays(); restoreFocus(); });
  });

  /* ---------- 4. Go to a section (menu, search, brand, buttons) ---------- */
  function goTo(hash) {
    var target = hash === '#top' ? null : document.querySelector(hash);
    if (hash !== '#top' && !target) return;
    // 1) release the scroll lock FIRST, otherwise the page cannot move
    closeOverlays();
    // 2) wait one frame so the page is scrollable again, then scroll
    requestAnimationFrame(function () {
      var y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', hash === '#top' ? location.pathname : hash);
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    goTo(a.getAttribute('href'));
  });

  /* ---------- 5. Search ---------- */
  var index = [
    ['#about', 'About', 'Sumit Bhanj Hyderabad profile career Madhapur ITER'],
    ['#skills', 'Skills', 'Java Advanced Java Python JavaScript SQL Spring Boot ReactJS NodeJS Angular HTML5 CSS3 REST API MySQL Git GitHub Actions Docker Postman VS Code OOP DBMS Operating Systems DSA'],
    ['#experience', 'Experience', 'MECON Techriff Codegnan intern trainee weather API automation'],
    ['#projects', 'Projects', 'Flight Booking fake image detection ResNet50 CNN watermarking deepfake'],
    ['#education', 'Education', 'B.Tech CSE CGPA 7.05 CBSE Khurda Road school'],
    ['#certifications', 'Certifications', 'Core Java Lakshya Generative AI Oracle Codegnan'],
    ['#contact', 'Contact', 'email LinkedIn GitHub phone hire']
  ];
  function renderResults(value) {
    var v = value.trim().toLowerCase(), ul = $('#res');
    ul.innerHTML = '';
    var hits = index.filter(function (i) { return !v || (i[1] + ' ' + i[2]).toLowerCase().indexOf(v) > -1; });
    if (!hits.length) { ul.innerHTML = '<li class="none">No match. Try “Java”, “Docker” or “internship”.</li>'; return; }
    hits.forEach(function (h) {
      var li = document.createElement('li'), a = document.createElement('a'),
          b = document.createElement('b'), s = document.createElement('span');
      a.href = h[0];
      b.textContent = h[1];
      s.textContent = h[2].split(' ').slice(0, 6).join(' ') + '…';
      a.appendChild(b); a.appendChild(s); li.appendChild(a); ul.appendChild(li);
    });
  }
  q.addEventListener('input', function () { renderResults(q.value); });
})();
