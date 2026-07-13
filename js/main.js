/* ===== MAGIC WOMAN · main.js ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var intro = document.getElementById('intro');
  function closeIntro() { if (intro) { intro.classList.add('done'); setTimeout(function () { intro.style.display = 'none'; }, 750); } }
  if (intro) { if (reduce) intro.style.display = 'none'; else { document.getElementById('intro-skip').addEventListener('click', closeIntro); setTimeout(closeIntro, 2700); } }

  var header = document.getElementById('site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('burger'), nav = document.querySelector('.nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; }); });

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
    setTimeout(function () { reveals.forEach(function (r) { if (r.getBoundingClientRect().top < window.innerHeight) r.classList.add('in'); }); }, 1500);
  } else reveals.forEach(function (r) { r.classList.add('in'); });

  // hours: Tue–Fri 10–18, Sat 9:30–17, Sun+Mon closed
  var TABLE = { 2: [[10, 18]], 3: [[10, 18]], 4: [[10, 18]], 5: [[10, 18]], 6: [[9.5, 17]] };
  var DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function fmt(h) { var H = Math.floor(h), M = Math.round((h - H) * 60); return H + ':' + (M >= 30 ? '30' : '00'); }
  function romeNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' })); }
  function openClose(d) { var w = TABLE[d.getDay()] || [], h = d.getHours() + d.getMinutes() / 60; for (var i = 0; i < w.length; i++) if (h >= w[i][0] && h < w[i][1]) return w[i][1]; return null; }
  function updateLive() {
    var d = romeNow(), close = openClose(d), dot = document.getElementById('live-dot'), txt = document.getElementById('live-text');
    if (!dot) return; var en = LANG === 'en', day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    if (close !== null) { dot.className = 'open'; txt.textContent = (en ? 'Open now · closes at ' : 'Aperto ora · chiude alle ') + fmt(close); return; }
    dot.className = 'closed'; var info = null, w = TABLE[day] || [];
    for (var i = 0; i < w.length; i++) if (h < w[i][0]) { info = { d: day, t: w[i][0], off: 0 }; break; }
    if (!info) for (var k = 1; k <= 7; k++) { var nd = (day + k) % 7; if (TABLE[nd]) { info = { d: nd, t: TABLE[nd][0][0], off: k }; break; } }
    var name = info.off === 0 ? (en ? 'today' : 'oggi') : (en ? DAYS_EN[info.d] : DAYS_IT[info.d]);
    txt.textContent = (en ? 'Closed · opens ' + name + ' at ' : 'Chiuso · apre ' + name + ' alle ') + fmt(info.t);
  }

  var LANG = 'it';
  var EN = {
    'intro.skip': 'Enter →', 'brand.sub': 'Hair salon · Lambrate',
    'nav.mestiere': 'The craft', 'nav.perche': 'Why us', 'nav.rev': 'Reviews', 'nav.dove': 'Find us', 'cta.book': 'Book',
    'hero.kicker': 'A women-run hair salon · from the heart of Lambrate',
    'hero.title': 'Your hair,<br><em>reborn.</em>',
    'hero.sub': "For over 25 years, on Via Conte Rosso, Sara and her team study each head of hair case by case. Smoothing, keratin, colour and care: our speciality is bringing hair back to life, even the most damaged.",
    'hero.cta1': 'Book an appointment', 'hero.cta2': 'What we do', 'hero.live': 'Checking hours…', 'hero.f2': '★ 4.0 · 25+ years in Lambrate',
    'mestiere.kicker': 'The craft', 'mestiere.h2': 'Bringing hair back into shape.',
    'mestiere.lead': "Not one treatment for everyone: first we look at the hair, then we choose the right one. That's how «ruined» hair becomes soft, glossy and tidy again.",
    's.1t': 'Smoothing &amp; keratin', 's.1p': 'Our signature. Keratin and collagen for silky hair and a smooth effect that lasts months: just a blow-dry and the styling is perfect.',
    's.2t': 'Colour &amp; correction', 's.2p': 'Colour, touch-ups and correcting jobs done badly elsewhere, with care for the health of the hair.',
    's.3t': 'Cut &amp; blow-dry', 's.3p': 'A cut tailored to your face and a blow-dry, for a result that lasts at home too.',
    's.4t': 'Care &amp; treatments', 's.4p': 'Restorative treatments and home-care products recommended for your case. Nails and beauty too.',
    'perche.kicker': 'Why Magic Woman', 'perche.h2': 'A salon of women, for your hair.',
    'perche.p1': "Magic Woman is a women-run salon: owner <b>Sara</b> with <b>Cinzia</b>, <b>Fatima</b> and the team. A Lambrate landmark for over twenty-five years, with those illustrated windows everyone on Via Conte Rosso knows.",
    'p.1t': 'Every case is different', 'p.1p': 'Each head of hair is studied before suggesting a treatment.',
    'p.2t': 'Expert hands', 'p.2p': 'Over 25 years of work and clients who have always come back.',
    'p.3t': 'A welcoming place', 'p.3p': 'Air-conditioned salon, courtesy and care in every detail.',
    'rev.kicker': 'What clients say', 'rev.h2': "4.0 ★ · and hair «you can't recognise»",
    'dove.kicker': 'Find us', 'dove.h2': 'On Via Conte Rosso,<br>in the heart of Lambrate.',
    'dove.addr': 'Address', 'dove.hours': 'Hours', 'dove.hoursv': 'Tue–Fri 10–18 · Sat 9:30–17 · Sun & Mon closed', 'dove.phone': 'Phone', 'dove.book': 'Appointments', 'dove.route': 'Get directions', 'dove.call': 'Call',
    'faq.h2': 'Frequently asked',
    'faq.q1': 'Where is Magic Woman?', 'faq.a1': 'At Via Conte Rosso 10, in Lambrate (Milan).',
    'faq.q2': 'When are you open?', 'faq.a2': 'Tuesday to Friday 10–18, Saturday 9:30–17. Closed Sunday and Monday.',
    'faq.q3': 'What do you do?', 'faq.a3': 'A women-run hair salon: smoothing and keratin, colour and correction, cut and blow-dry, hair care and treatments. Nails and beauty too.',
    'faq.q4': 'How do I book?', 'faq.a4': 'By calling 02 215 3890. By appointment: every head of hair is studied case by case.',
    'foot.sub': 'Hair salon · Lambrate · Milan', 'foot.where': 'Where', 'foot.hours': 'Hours', 'foot.hours2': 'Sat 9:30–17 · Sun/Mon closed', 'foot.contact': 'Contact',
    'foot.disclaimer': 'Demo website. Some hair images are editorial (AI-generated) placeholders for illustration; real photos of the salon and content gathered from public sources (Google Maps). Hours, services and prices are indicative, to be confirmed with the salon.',
    'ab.call': 'Call', 'ab.book': 'Book', 'ab.route': 'Directions'
  };
  var IT = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) { IT[el.getAttribute('data-i18n')] = el.innerHTML; });
  function setLang(lang) {
    LANG = lang; var dict = lang === 'en' ? EN : IT;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'), v = dict[k]; if (v == null && lang === 'en') v = IT[k]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-lang') === lang); });
    updateLive();
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  updateLive(); setInterval(updateLive, 60000);
})();
