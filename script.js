/* =====================================================================
   Olamiposi & Ayodele wedding invitation
   ---------------------------------------------------------------------
   EVERYTHING you may want to edit lives in the CONFIG object below.
   The code underneath it should never need touching.
   Text marked [like this] is a placeholder waiting for the couple's words.
   ===================================================================== */
const CONFIG = {
  // The live web address of the site (must end with a slash).
  siteUrl: "https://gocportfolio.github.io/oa2027/",

  couple: {
    bride: { title: "Miss", given: "Olamiposi Blessing", surname: "Adedapo", known: "Olamiposi",
             parents: "Daughter of Mr Adeniran and Mrs Janet Adedapo" },
    groom: { title: "Mr", given: "Pelumi Ayodele", surname: "Adeosun", known: "Ayodele",
             parents: "Son of Mr Gbenga and Mrs Titilope Adeosun" },
    seal: "O&A",
    hashtag: "#TheRoyals'2027",
    tagline: "A chapter written in love"
  },

  event: {
    startISO: "2027-01-09T12:00:00+01:00",   // 12:00 PM Lagos time (WAT, UTC+1)
    timeZone: "Africa/Lagos",
    durationHours: 4,                        // used for the calendar entry (assumed: please confirm)
    dateLong: "Saturday, 9th January 2027",
    timeLine: "12:00 PM",
    city: "Ibadan, Oyo State",
    calendarTitle: "Olamiposi & Ayodele's Wedding"
  },

  venues: {
    ceremony: {
      tag: "Ceremony", name: "Providence Arena", sub: "Wedding Ceremony",
      address: "Providence Bus Stop, Joseph Ayoade Avenue, Alao Akala Road, behind Lof-Gas, Akobo, Ibadan 200132, Oyo",
      time: "12:00 PM",
      // Exact address as Google Maps shows it (so the pin lands correctly):
      mapQuery: "providence bustop, Joseph Ayoade avenue, Alao Akala Road, behind Lof-Gas, Akobo, Ibadan 200132, Oyo",
      mapsUrl: "https://maps.app.goo.gl/Q1cpNuDoJvPmxgbo8"   // optional pasted link; leave "" to build from mapQuery
    },
    reception: {
      tag: "Reception", name: "", sub: "", address: "", time: "",
      mapQuery: "", mapsUrl: "",
      tbc: "Reception venue and details will be announced soon."
    }
  },

  // Colours of the day. "metal: true" draws the swatch as shiny gold.
  colours: [
    { name: "White",      hex: "#ffffff" },
    { name: "Royal Blue", hex: "#0000ff" },
    { name: "Gold",       hex: "#c9a24a", metal: true }
  ],

  // Leave names empty to hide this section.
  fatherOfTheDay: { names: "", role: "" },

  story: {
    intro: "[Add your opening line here]",
    moments: [
      { label: "Where it began", title: "The Day We Met",
        text: "We met at a mutual friend's mum's birthday party.",
        photo: "g-purple-doorway" },
      { label: "[Moment two label]", title: "[Moment two title]",
        text: "[Write the second moment of your story here, in your own words.]",
        photo: "g-blue-lean" },
      { label: "[Moment three label]", title: "[Moment three title]",
        text: "[Write the third moment of your story here, in your own words.]",
        photo: "g-white-lean" }
    ],
    closing: "[Add your closing line here]"
  },

  toast: [
    "Lord, we thank You for the love that brought these two hearts together.",
    "May their home be built on faith and filled with laughter.",
    "May every chapter ahead be written in grace and joy.",
    "Through every season, may they hold fast to each other and to You.",
    "May their love grow deeper and sweeter with each passing year.",
    "To Olamiposi and Ayodele: a chapter written in love. Cheers!"
  ],

  rsvp: {
    // Google Apps Script Web App URL (see README). Also used as the check-in link inside each QR code.
    endpoint: "https://script.google.com/macros/s/AKfycbyclyGqE8zV5cxh_V2BbLm16VjANSZRWfVc4DTF9kROoXalUhqiWezDsAhyvqneJy22/exec",
    verifyBase: "",          // leave "" to use the endpoint above
    callNumber: "09155696721",
    whatsappNumber: "2349155696721",    // international format, no +
    maxGuests: 5
  },

  gifts: {
    message: "Your presence is the greatest gift of all. If you would like to bless us further, you may do so with a gift towards our new beginning.",
    bank: "Guaranty Trust Bank (GTB)",
    accountName: "Adeosun Pelumi",
    accountNumber: "0152385577"
  },

  faq: [
    { id: "dress", q: "What is the dress code?",
      a: ["We would love to see you in our colours of the day: White, Royal Blue and Gold."], swatches: true },
    { id: "parking", q: "Where can I park?",
      a: ["[Parking details are still being confirmed.] Please contact our wedding coordinator, Daniel, and he will guide you."] },
    { id: "stay", q: "Where can out-of-town guests stay?",
      a: ["[Accommodation details are still being confirmed.] Please contact our wedding coordinator, Daniel, for recommendations."] },
    { id: "contact", q: "Who is the contact person?", contact: { name: "Daniel", role: "our wedding coordinator" } },
    { id: "creator", q: "Who created this beautiful wedding website?",
      a: ["This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.",
          "Planning your wedding? Let's create yours too!"],
      cta: { label: "Chat with us on WhatsApp", phone: "2348027134537",
             message: "Hello G.O.C! I saw Olamiposi & Ayodele's wedding website and I would love one for my wedding." } }
  ],

  vendors: [
    { role: "Make-up Artist", name: "Charis Signatures" },
    { role: "Photographer & Videographer", name: "Kae Imagery" },
    { role: "Bride's Outfit", name: "Coral Luxe Empire" },
    { role: "Groom's Outfit", name: "GMAT Couture" },
    { role: "Videographer", name: "Tru Studio" },
    { role: "Content Creator", name: "King Visuals" },
    { role: "Website Design", name: "G.O.C | Brand Strategist × AI" }   // developer credit (last item)
  ],

  footer: {
    thanks: "Thank you for celebrating with us. Your love and prayers mean the world to us.",
    shareMessage: "You are invited to celebrate the wedding of Olamiposi & Ayodele on Saturday, 9th January 2027. Open your invitation here:"
  },

  // Hero slider photos are set in index.html (assets/hero-1..4.webp).
  // Gallery: full = big photo, sm = thumbnail. w/h = thumbnail size (stops layout shift).
  gallery: [
    {"f": "g-hug", "w": 520, "h": 748, "alt": "Olamiposi and Ayodele in royal blue, embracing and smiling at each other"},
    {"f": "g-white-door", "w": 520, "h": 806, "alt": "Olamiposi and Ayodele in white, standing in a stone church doorway"},
    {"f": "g-blue-stairs", "w": 520, "h": 427, "alt": "Olamiposi and Ayodele in royal blue, walking hand in hand down church steps"},
    {"f": "g-purple-fence", "w": 520, "h": 736, "alt": "Olamiposi in a sparkling dress and Ayodele in black, sitting together on a garden wall"},
    {"f": "g-white-lean", "w": 520, "h": 780, "alt": "Olamiposi leaning on Ayodele's shoulder, both in white, in front of a church"},
    {"f": "g-blue-palm", "w": 520, "h": 781, "alt": "The couple in royal blue, walking hand in hand beneath the church tower and a palm tree"},
    {"f": "g-purple-smile", "w": 520, "h": 781, "alt": "Olamiposi and Ayodele smiling together beside a grey garden fence"},
    {"f": "g-registry", "w": 520, "h": 693, "alt": "The couple in white at the Federal Marriage Registry in Ibadan"},
    {"f": "g-blue-lean", "w": 520, "h": 781, "alt": "Olamiposi resting her head on Ayodele's shoulder, both in royal blue"},
    {"f": "g-purple-doorway", "w": 520, "h": 781, "alt": "Olamiposi and Ayodele laughing and looking at each other in front of a carved wooden door"},
    {"f": "g-white-reflector", "w": 520, "h": 781, "alt": "Olamiposi and Ayodele in white in front of the church, her hand resting on his shoulder"},
    {"f": "g-blue-behind", "w": 520, "h": 781, "alt": "Ayodele in royal blue with Olamiposi standing behind him, her hands on his shoulders"},
    {"f": "g-purple-pose", "w": 520, "h": 780, "alt": "Olamiposi and Ayodele posing together beside a garden fence"},
    {"f": "g-white-stand", "w": 520, "h": 781, "alt": "Olamiposi and Ayodele standing side by side in white, in front of the church"},
    {"f": "g-purple-green", "w": 520, "h": 781, "alt": "Ayodele hugging Olamiposi from behind, with greenery around them"}
  ],

  music: { src: "assets/music.mp3", volume: 0.55 }
};

/* =====================================================================
   APP CODE (no need to edit below this line)
   ===================================================================== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var docEl = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
    } catch (e) { return null; }
    return null;
  }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') el.textContent = attrs[k];
      else if (k === 'class') el.className = attrs[k];
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return el;
  }
  var C = CONFIG;
  var params = new URLSearchParams(location.search);
  var guestName = (params.get('guest') || '').replace(/[<>]/g, '').trim().slice(0, 60);
  var names = C.couple.bride.known + ' & ' + C.couple.groom.known;
  var startMs = new Date(C.event.startISO).getTime();

  /* ---------- 1. fill text from CONFIG ---------- */
  $$('[data-cfg]').forEach(function (el) {
    var v = get(C, el.getAttribute('data-cfg'));
    if (v != null) {
      el.textContent = v;
      if (typeof v === 'string' && v.charAt(0) === '[') el.classList.add('is-placeholder');
    }
  });
  var toastTimer;
  function toast(msg) {
    var t = $('#toastMsg'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* colour swatches */
  function swatchList(target) {
    C.colours.forEach(function (c) {
      var i = h('i', { class: c.metal ? 'metal' : '' });
      if (!c.metal) i.style.background = c.hex;
      target.appendChild(h('li', { class: 'sw' }, i, h('span', { text: c.name })));
    });
  }
  swatchList($('#cardSwatches'));

  /* guest greeting */
  if (guestName) {
    var eg = $('#envGuest'); eg.textContent = 'Dear ' + guestName; eg.hidden = false;
    var dear = h('p', { class: 'card-dear gold-text', text: 'Dear ' + guestName + ',' });
    var inner = $('.card-inner'); inner.insertBefore(dear, inner.firstChild);
  }

  /* ---------- 2. music + mute button ---------- */
  var audio = null, muted = store('oa2027_muted') === '1', fadeTimer;
  var soundBtn = $('#soundBtn');
  function paintSound() {
    soundBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }
  function getAudio() {
    if (!audio) { audio = new Audio(C.music.src); audio.loop = true; audio.preload = 'auto'; audio.volume = 0; }
    return audio;
  }
  function fadeTo(v, ms, done) {
    var a = getAudio(); clearInterval(fadeTimer);
    var from = a.volume, t0 = performance.now();
    fadeTimer = setInterval(function () {
      var p = Math.min(1, (performance.now() - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (v - from) * p));
      if (p >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 50);
  }
  function startMusic() {
    if (muted) return;
    var a = getAudio();
    var p = a.play();
    if (p && p.then) p.then(function () { fadeTo(C.music.volume, 2200); }).catch(function () {});
  }
  soundBtn.addEventListener('click', function () {
    muted = !muted; store('oa2027_muted', muted ? '1' : '0'); paintSound();
    if (muted) { if (audio) fadeTo(0, 400, function () { audio.pause(); }); }
    else startMusic();
  });
  document.addEventListener('visibilitychange', function () {
    if (!audio || muted) return;
    if (document.hidden) audio.pause(); else if (introState !== 'idle') audio.play().catch(function () {});
  });
  paintSound();

  /* ---------- 3. envelope intro ---------- */
  var intro = $('#intro'), env = $('#env'), seal = $('#seal'), flap = $('#envFlap'),
      card = $('#envCard'), pocket = $('#envPocket'), hint = $('#introHint'),
      skipBtn = $('#skipBtn'), mainEl = $('#main'), footerEl = $('#footer'), lines = $('.env-lines'),
      introState = 'idle';
  var heroStarted = false;
  try { history.scrollRestoration = 'manual'; } catch (e) {}

  function lockPage() {
    docEl.classList.add('is-intro');
    mainEl.setAttribute('inert', ''); footerEl.setAttribute('inert', '');
  }
  function finishIntro() {
    if (introState === 'done') return;
    introState = 'done';
    try { intro.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); }); } catch (e) {}
    intro.classList.add('is-gone');
    docEl.classList.remove('is-intro');
    mainEl.removeAttribute('inert'); footerEl.removeAttribute('inert');
    window.scrollTo(0, 0);
    startHero();
    setTimeout(function () { loadHeroRest(); startLazy(); }, 300);
    try { mainEl.focus({ preventScroll: true }); } catch (e) {}
  }
  function sparkBurst() {
    var box = $('#sparks');
    for (var i = 0; i < 18; i++) {
      var s = h('span', { class: 'spark' }); box.appendChild(s);
      var ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 90;
      s.animate([
        { transform: 'translate(0,0) scale(.4)', opacity: 1 },
        { transform: 'translate(' + (Math.cos(ang) * dist) + 'px,' + (Math.sin(ang) * dist) + 'px) scale(1.2)', opacity: 1, offset: .5 },
        { transform: 'translate(' + (Math.cos(ang) * dist * 1.25) + 'px,' + (Math.sin(ang) * dist * 1.25 + 18) + 'px) scale(.2)', opacity: 0 }
      ], { duration: 800 + Math.random() * 300, easing: 'ease-out', fill: 'forwards' });
    }
  }
  async function openEnvelope() {
    if (introState !== 'idle') return;
    introState = 'opening';
    startMusic();
    seal.style.pointerEvents = 'none'; env.style.pointerEvents = 'none';
    if (reduce || !intro.animate) {
      await sleep(80);
      if (intro.animate) { try { await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }).finished; } catch (e) {} }
      finishIntro(); return;
    }
    var A = function (el, kf, o) { return el.animate(kf, Object.assign({ fill: 'forwards' }, o)); };
    var alive = function () { return introState === 'opening'; };
    A(hint, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
    A(skipBtn, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
    /* 1. seal presses in, then cracks */
    A(seal, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.88)' }], { duration: 150, easing: 'ease-out' });
    await sleep(150); if (!alive()) return;
    A($('.seal-l'), [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-38%,16%) rotate(-18deg)', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3,.1,.4,1)' });
    A($('.seal-r'), [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(38%,16%) rotate(18deg)', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3,.1,.4,1)' });
    A($('.seal-flower'), [{ opacity: 1, transform: 'rotate(-34deg) translate(0,0)' }, { opacity: 0, transform: 'rotate(-48deg) translate(-12px,22px)' }], { duration: 520, easing: 'ease-in' });
    A($('#envInvited'), [{ opacity: .92 }, { opacity: 0 }], { duration: 400 });
    sparkBurst();
    await sleep(200); if (!alive()) return;
    /* 2. flap opens in 3D */
    A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 850, easing: 'cubic-bezier(.45,.05,.3,1)' });
    setTimeout(function () { flap.classList.add('is-open'); lines.classList.add('flap-open'); }, 420);
    await sleep(800); if (!alive()) return;
    /* 3. photo slides up out of the envelope */
    var rest = card.getBoundingClientRect(), er = env.getBoundingClientRect();
    var rise = -(rest.height * 0.52 + er.height * 0.05);
    var up = A(card, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + rise + 'px)' }], { duration: 750, easing: 'cubic-bezier(.3,.7,.3,1)' });
    await sleep(900); if (!alive()) return;
    /* 4. photo grows to fill the screen, envelope drops away */
    var r = card.getBoundingClientRect();
    up.cancel();
    card.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;margin:0;z-index:30;will-change:transform';
    intro.appendChild(card);
    var s = Math.min(window.innerWidth * 0.94 / r.width, window.innerHeight * 0.8 / r.height);
    var dx = window.innerWidth / 2 - (r.left + r.width / 2), dy = window.innerHeight / 2 - (r.top + r.height / 2);
    A(card, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 950, easing: 'cubic-bezier(.55,.05,.2,1)' });
    A(env, [{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: 'translateY(' + (window.innerHeight * 0.55) + 'px) rotate(4deg)', opacity: 0 }], { duration: 900, easing: 'ease-in' });
    A(env.parentNode.querySelector('.env-guest'), [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
    await sleep(850); if (!alive()) return;
    /* 5. cross-fade into the page */
    mainEl.removeAttribute('inert'); footerEl.removeAttribute('inert');
    var fade = A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 750, easing: 'ease-in-out' });
    try { await fade.finished; } catch (e) {}
    finishIntro();
  }
  function skipIntro() {
    if (introState === 'done') return;
    startMusic();
    introState = 'skipped';
    finishIntro();
  }
  seal.addEventListener('click', function (e) { e.stopPropagation(); openEnvelope(); });
  env.addEventListener('click', openEnvelope);
  skipBtn.addEventListener('click', skipIntro);
  if (params.has('nointro')) { introState = 'idle'; finishIntro(); }
  else {
    lockPage();
    try { intro.focus({ preventScroll: true }); } catch (e) {}
    /* Escape also skips (keyboard users) */
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && introState === 'idle') skipIntro(); });
  }

  /* ---------- 4. hero slider ---------- */
  var slides = $$('.slide'), dotsBox = $('#heroDots'), cur = 0, heroTimer, heroPaused = false;
  var dotBtns = slides.map(function (s, i) {
    var b = h('button', { class: 'dot', type: 'button', 'aria-label': 'Show photo ' + (i + 1) + ' of ' + slides.length });
    b.addEventListener('click', function () { go(i); restartHero(); });
    dotsBox.appendChild(b); return b;
  });
  function paintDots() { dotBtns.forEach(function (b, i) { b.setAttribute('aria-current', i === cur ? 'true' : 'false'); }); }
  function go(i) {
    i = (i + slides.length) % slides.length;
    if (i === cur) return;
    var prev = slides[cur], next = slides[i];
    var im = next.querySelector('img');
    if (im.dataset.src && !im.getAttribute('src')) im.src = im.dataset.src;
    prev.classList.remove('is-active'); prev.classList.add('is-leaving');
    next.classList.add('is-active');
    setTimeout(function () { prev.classList.remove('is-leaving'); }, 1800);
    cur = i; paintDots();
  }
  function restartHero() { clearInterval(heroTimer); if (heroStarted && !reduce && !heroPaused) heroTimer = setInterval(function () { go(cur + 1); }, 5600); }
  function startHero() { heroStarted = true; restartHero(); }
  function loadHeroRest() {
    slides.forEach(function (s) { var im = s.querySelector('img'); if (im.dataset.src && !im.getAttribute('src')) im.src = im.dataset.src; });
  }
  paintDots();
  var hm = $('#heroMedia');
  hm.addEventListener('mouseenter', function () { heroPaused = true; clearInterval(heroTimer); });
  hm.addEventListener('mouseleave', function () { heroPaused = false; restartHero(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(heroTimer); else restartHero(); });
  (function swipe() {
    var x0 = null, y0 = 0;
    hm.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    hm.addEventListener('pointerup', function (e) {
      if (x0 == null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { go(cur + (dx < 0 ? 1 : -1)); restartHero(); }
    });
    hm.addEventListener('pointercancel', function () { x0 = null; });
  })();

  /* ---------- 5. countdown + calendar ---------- */
  var cdEls = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') }, lastVals = {};
  function pad(n) { return String(n).padStart(2, '0'); }
  function setCd(k, v) {
    var el = cdEls[k], t = k === 'd' ? String(v).padStart(2, '0') : pad(v);
    if (lastVals[k] === t) return;
    el.textContent = t;
    if (lastVals[k] !== undefined && !reduce) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
    lastVals[k] = t;
  }
  function tick() {
    var diff = startMs - Date.now();
    if (diff <= 0) { $('#cd').hidden = true; $('#cdDone').hidden = false; clearInterval(cdTimer); return; }
    var s = Math.floor(diff / 1000);
    setCd('d', Math.floor(s / 86400)); setCd('h', Math.floor(s % 86400 / 3600));
    setCd('m', Math.floor(s % 3600 / 60)); setCd('s', s % 60);
  }
  var cdTimer = setInterval(tick, 1000); tick();

  var cer = C.venues.ceremony;
  var endMs = startMs + C.event.durationHours * 3600000;
  function icsDate(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var calLocation = cer.name + ', ' + cer.address;
  var calDesc = 'Join us as we celebrate our union in marriage. ' + C.couple.hashtag +
    '\nCeremony: ' + cer.name + ', ' + cer.address +
    '\nRSVP: ' + C.rsvp.callNumber + '\nInvitation: ' + C.siteUrl;
  $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(C.event.calendarTitle) +
    '&dates=' + icsDate(startMs) + '/' + icsDate(endMs) + '&details=' + encodeURIComponent(calDesc) +
    '&location=' + encodeURIComponent(calLocation) + '&ctz=' + encodeURIComponent(C.event.timeZone);
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function buildICS() {
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Olamiposi and Ayodele//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:oa2027-wedding-' + startMs + '@invitation', 'DTSTAMP:' + icsDate(Date.now()),
      'DTSTART:' + icsDate(startMs), 'DTEND:' + icsDate(endMs),
      'SUMMARY:' + icsEsc(C.event.calendarTitle), 'LOCATION:' + icsEsc(calLocation), 'DESCRIPTION:' + icsEsc(calDesc),
      'URL:' + C.siteUrl,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(C.event.calendarTitle + ' is tomorrow'), 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  $('#calIcs').addEventListener('click', function () {
    var blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = h('a', { href: url, download: 'Olamiposi-and-Ayodele-Wedding.ics' });
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    toast('Calendar file downloaded');
  });

  /* ---------- 6. venues ---------- */
  function mapLinks(v) {
    var q = encodeURIComponent(v.mapQuery);
    return {
      open: v.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + q),
      dir: 'https://www.google.com/maps/dir/?api=1&destination=' + q + '&travelmode=driving'
    };
  }
  function venueCard(v) {
    var inner = h('div', { class: 'venue-in' }, h('p', { class: 'venue-tag', text: v.tag }));
    if (!v.name) {
      inner.appendChild(h('p', { class: 'venue-name', text: 'To be announced' }));
      inner.appendChild(h('p', { class: 'venue-tbc', text: v.tbc || 'Details coming soon.' }));
    } else {
      inner.appendChild(h('h3', { class: 'venue-name', text: v.name }));
      if (v.sub) inner.appendChild(h('p', { class: 'venue-sub', text: v.sub }));
      inner.appendChild(h('p', { class: 'venue-addr', text: v.address }));
      if (v.time) inner.appendChild(h('p', { class: 'venue-time', text: v.time }));
      if (v.mapQuery || v.mapsUrl) {
        var L = mapLinks(v);
        inner.appendChild(h('div', { class: 'venue-btns' },
          h('a', { class: 'btn btn-gold', href: L.open, target: '_blank', rel: 'noopener', text: 'Open in Google Maps' }),
          h('a', { class: 'btn btn-ghost-dark', href: L.dir, target: '_blank', rel: 'noopener', text: 'Get directions' })));
      }
    }
    return h('article', { class: 'venue reveal' }, inner);
  }
  var vg = $('#venueGrid');
  vg.appendChild(venueCard(C.venues.ceremony)); vg.appendChild(venueCard(C.venues.reception));

  /* father of the day */
  if (C.fatherOfTheDay.names) {
    $('#father').hidden = false; $('#faName').textContent = C.fatherOfTheDay.names; $('#faRole').textContent = C.fatherOfTheDay.role;
  }

  /* ---------- 7. story + gallery ---------- */
  var galBy = {};
  C.gallery.forEach(function (g) { galBy[g.f] = g; });
  var momentsEl = $('#moments');
  C.story.moments.forEach(function (m) {
    var g = galBy[m.photo];
    var li = h('li', { class: 'moment reveal' },
      h('p', { class: 'moment-label' + (m.label.charAt(0) === '[' ? ' is-placeholder' : ''), text: m.label }),
      h('h3', { class: 'moment-title' + (m.title.charAt(0) === '[' ? ' is-placeholder' : ''), text: m.title }),
      h('p', { class: 'moment-text' + (m.text.charAt(0) === '[' ? ' is-placeholder' : ''), text: m.text }));
    if (g) li.appendChild(h('div', { class: 'moment-photo' }, h('img', { src: 'assets/' + g.f + '-sm.webp', width: g.w, height: g.h, alt: g.alt, loading: 'lazy', decoding: 'async' })));
    momentsEl.appendChild(li);
  });

  var masonry = $('#masonry');
  C.gallery.forEach(function (g, i) {
    var b = h('button', { class: 'g-btn', type: 'button', 'aria-label': 'Open photo ' + (i + 1) + ' of ' + C.gallery.length + ': ' + g.alt },
      h('img', { src: 'assets/' + g.f + '-sm.webp', width: g.w, height: g.h, alt: g.alt, loading: 'lazy', decoding: 'async' }));
    b.addEventListener('click', function () { openLb(i); });
    masonry.appendChild(h('li', { class: 'reveal' }, b));
  });
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount'), lbClose = $('#lbClose'),
      lbPrev = $('#lbPrev'), lbNext = $('#lbNext'), lbIdx = 0, lbFrom = null;
  function lbShow(i) {
    var n = C.gallery.length; lbIdx = (i + n) % n;
    var g = C.gallery[lbIdx];
    lbImg.src = 'assets/' + g.f + '.webp'; lbImg.alt = g.alt; lbCap.textContent = g.alt;
    lbCount.textContent = (lbIdx + 1) + ' / ' + n;
    [1, -1].forEach(function (d) { var p = C.gallery[(lbIdx + d + n) % n]; new Image().src = 'assets/' + p.f + '.webp'; });
  }
  function openLb(i) {
    lbFrom = document.activeElement; lbShow(i); lb.hidden = false; docEl.classList.add('lb-open');
    mainEl.setAttribute('inert', ''); footerEl.setAttribute('inert', '');
    lbClose.focus();
  }
  function closeLb() {
    lb.hidden = true; docEl.classList.remove('lb-open');
    mainEl.removeAttribute('inert'); footerEl.removeAttribute('inert');
    if (lbFrom && lbFrom.focus) lbFrom.focus();
  }
  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', function () { lbShow(lbIdx - 1); });
  lbNext.addEventListener('click', function () { lbShow(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
    else if (e.key === 'Tab') {
      var f = [lbClose, lbPrev, lbNext], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  (function lbSwipe() {
    var x0 = null, y0 = 0;
    lb.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    lb.addEventListener('pointerup', function (e) {
      if (x0 == null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbShow(lbIdx + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------- 8. toast lines ---------- */
  var tl = $('#toastLines');
  C.toast.forEach(function (line, i) {
    tl.appendChild(h('p', { class: 'reveal' + (i === C.toast.length - 1 ? ' hl' : ''), text: line }));
  });

  /* ---------- 9. RSVP + QR pass ---------- */
  var form = $('#rsvpForm'), sel = $('#rsvpGuests'), status = $('#rsvpStatus'), doneBox = $('#rsvpDone'), passMount = $('#passMount');
  for (var gi = 1; gi <= C.rsvp.maxGuests; gi++) sel.appendChild(h('option', { value: gi, text: gi === 1 ? '1 guest (just me)' : gi + ' guests' }));
  if (guestName) $('#rsvpName').value = guestName;
  var callHref = 'tel:' + C.rsvp.callNumber;
  $('#rsvpCall').href = callHref;
  $('#rsvpWa').href = 'https://wa.me/' + C.rsvp.whatsappNumber;
  $$('input[name=attending]').forEach(function (r) {
    r.addEventListener('change', function () { $('#guestsField').hidden = r.value === 'no' && r.checked; $('#errAtt').textContent = ''; });
  });
  function waRsvpText() {
    var n = $('#rsvpName').value.trim() || '[my name]';
    var a = ($('input[name=attending]:checked') || {}).value;
    var att = a === 'yes' ? 'Yes, joyfully accept' : a === 'no' ? 'No, regretfully decline' : '[yes or no]';
    var g = a === 'no' ? '' : ' Number of guests: ' + sel.value + '.';
    return 'Hello, this is ' + n + '. I would like to RSVP for ' + names + "'s wedding on " + C.event.dateLong + '. Attending: ' + att + '.' + g;
  }
  $('#rsvpWa').addEventListener('click', function () {
    this.href = 'https://wa.me/' + C.rsvp.whatsappNumber + '?text=' + encodeURIComponent(waRsvpText());
  });

  function setErr(input, errEl, msg) {
    errEl.textContent = msg || '';
    if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    return !msg;
  }
  ['rsvpName', 'rsvpPhone'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { setErr(this, $('#' + (id === 'rsvpName' ? 'errName' : 'errPhone')), ''); });
  });
  function validate() {
    var bad = [];
    var name = $('#rsvpName').value.trim();
    if (!setErr($('#rsvpName'), $('#errName'), name.length < 2 ? 'Please enter your full name.' : '')) bad.push($('#rsvpName'));
    var digits = $('#rsvpPhone').value.replace(/\D/g, '');
    if (!setErr($('#rsvpPhone'), $('#errPhone'), (digits.length < 7 || digits.length > 15) ? 'Please enter a valid phone number.' : '')) bad.push($('#rsvpPhone'));
    var att = $('input[name=attending]:checked');
    if (!att) { $('#errAtt').textContent = 'Please choose one option.'; bad.push($('input[name=attending]')); } else $('#errAtt').textContent = '';
    if (att && att.value === 'yes') {
      var g = parseInt(sel.value, 10);
      if (!setErr(sel, $('#errGuests'), (g >= 1 && g <= C.rsvp.maxGuests) ? '' : 'Please choose the number of guests.')) bad.push(sel);
    }
    return bad;
  }
  /* unique code, e.g. OA27-K7M2QXP (letters/numbers that cannot be confused) */
  function makeCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '', buf = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < 7; i++) out += chars[buf[i] % chars.length];
    return 'OA27-' + out;
  }
  function verifyUrl(code) {
    var base = C.rsvp.verifyBase || C.rsvp.endpoint;
    return base ? base + (base.indexOf('?') > -1 ? '&' : '?') + 'code=' + encodeURIComponent(code) : code;
  }
  var qrPromise = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    if (!qrPromise) qrPromise = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = 'assets/qrcode.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    return qrPromise;
  }
  function fitText(ctx, text, maxW, size, weight, family) {
    var s = size;
    do { ctx.font = weight + ' ' + s + 'px ' + family; s -= 2; } while (ctx.measureText(text).width > maxW && s > 18);
    return text;
  }
  async function drawPass(cv, p) {
    try {
      if (document.fonts && document.fonts.load) {
        await Promise.race([Promise.all([document.fonts.load('600 40px Cinzel'), document.fonts.load('80px "Great Vibes"'), document.fonts.load('500 24px Montserrat')]), sleep(1500)]);
      }
    } catch (e) {}
    await loadQR();
    var W = 720, H = 1090, ctx = cv.getContext('2d');
    cv.width = W; cv.height = H;
    var HEAD = "Cinzel, Georgia, 'Times New Roman', serif", SCRIPT = "'Great Vibes', 'Snell Roundhand', cursive", LAB = "Montserrat, Arial, sans-serif";
    ctx.fillStyle = '#fdfcf8'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, W, 240); g.addColorStop(0, '#14289f'); g.addColorStop(1, '#060f5e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 250);
    ctx.textAlign = 'center'; ctx.fillStyle = '#f3df9b';
    ctx.font = '600 22px ' + LAB; if ('letterSpacing' in ctx) ctx.letterSpacing = '8px';
    ctx.fillText('ENTRY PASS', W / 2 + 4, 66);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    fitText(ctx, names, W - 70, 86, '', SCRIPT); ctx.fillText(names, W / 2, 168);
    ctx.font = '500 20px ' + LAB; if ('letterSpacing' in ctx) ctx.letterSpacing = '5px';
    ctx.fillText(C.couple.hashtag.toUpperCase(), W / 2 + 2, 220);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.strokeRect(18, 268, W - 36, H - 288);
    ctx.lineWidth = 1; ctx.strokeRect(28, 278, W - 56, H - 308);
    ctx.fillStyle = '#7a5a14'; ctx.font = '500 19px ' + LAB; if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
    ctx.fillText('GUEST', W / 2 + 3, 330);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.fillStyle = '#0b1f9e'; fitText(ctx, p.name, W - 150, 46, '600', HEAD); ctx.fillText(p.name, W / 2, 384);
    ctx.fillStyle = '#434a78'; ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Admits ' + p.guests + (p.guests === 1 ? ' guest' : ' guests'), W / 2, 430);
    /* QR */
    var qr = window.qrcode(0, 'M'); qr.addData(verifyUrl(p.code)); qr.make();
    var n = qr.getModuleCount(), quiet = 3, box = 400, cell = Math.floor(box / (n + quiet * 2)), qs = cell * (n + quiet * 2);
    var qx = Math.round((W - qs) / 2), qy = 456;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(qx - 8, qy - 8, qs + 16, qs + 16);
    ctx.strokeStyle = '#e4d6a8'; ctx.lineWidth = 2; ctx.strokeRect(qx - 8, qy - 8, qs + 16, qs + 16);
    ctx.fillStyle = '#060f5e';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(qx + (c + quiet) * cell, qy + (r + quiet) * cell, cell, cell);
    var by = qy + qs + 70;
    ctx.fillStyle = '#0b1f9e'; ctx.font = '600 38px ' + HEAD; if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    ctx.fillText(p.code, W / 2 + 2, by);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.fillStyle = '#434a78'; ctx.font = '500 22px ' + LAB;
    ctx.fillText(C.event.dateLong.replace('Saturday', 'Sat') + '  ·  ' + C.event.timeLine, W / 2, by + 52);
    ctx.font = '400 20px ' + LAB; ctx.fillText(C.venues.ceremony.name + ', Akobo, Ibadan', W / 2, by + 86);
    ctx.fillStyle = '#7a5a14'; ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Please show this pass at the entrance', W / 2, by + 126);
  }
  function passBlock(p) {
    var cv = h('canvas', { role: 'img', 'aria-label': 'Entry pass QR code for ' + p.name + ', code ' + p.code });
    var dl = h('button', { class: 'btn btn-gold', type: 'button', text: 'Download my pass' });
    var share = h('button', { class: 'btn btn-ghost-dark', type: 'button', text: 'Share / save pass', hidden: true });
    var actions = h('div', { class: 'pass-actions' }, dl, share);
    var wrap = h('div', { class: 'pass-wrap' }, cv, actions,
      h('p', { class: 'pass-tip', text: 'Please download or screenshot this pass. Your code is ' + p.code + '. You will show it at the entrance on the wedding day.' }));
    function toBlob() { return new Promise(function (res) { cv.toBlob(res, 'image/png'); }); }
    dl.addEventListener('click', async function () {
      var blob = await toBlob(); if (!blob) return;
      var url = URL.createObjectURL(blob), a = h('a', { href: url, download: 'Entry-Pass-' + p.code + '.png' });
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
      toast('Pass downloaded');
    });
    try {
      if (navigator.canShare && navigator.canShare({ files: [new File([''], 'x.png', { type: 'image/png' })] })) {
        share.hidden = false;
        share.addEventListener('click', async function () {
          var blob = await toBlob(); if (!blob) return;
          try { await navigator.share({ files: [new File([blob], 'Entry-Pass-' + p.code + '.png', { type: 'image/png' })], title: 'My entry pass' }); } catch (e) {}
        });
      }
    } catch (e) {}
    drawPass(cv, p).catch(function () { wrap.appendChild(h('p', { class: 'form-note bad', text: 'Could not draw the QR code. Your code is ' + p.code + '.' })); });
    return wrap;
  }
  function showSaved() {
    var raw = store('oa2027_pass'); if (!raw) return;
    var p; try { p = JSON.parse(raw); } catch (e) { return; }
    if (!p || !p.code) return;
    passMount.innerHTML = '';
    var again = h('button', { class: 'link-btn', type: 'button', text: 'Not you? Submit a different RSVP' });
    again.addEventListener('click', function () { store('oa2027_pass', null); passMount.hidden = true; passMount.innerHTML = ''; form.hidden = false; });
    passMount.appendChild(h('div', { class: 'done-card' }, h('p', { class: 'done-title', text: 'Your entry pass' }),
      h('p', { class: 'done-text', text: 'Welcome back, ' + p.name.split(' ')[0] + '. Your RSVP is already in.' }), passBlock(p), again));
    passMount.hidden = false; form.hidden = true;
  }
  var checkSvg = '<svg class="check" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="30"/><path d="M26 41l10 10 19-21"/></svg>';
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    status.className = 'form-note'; status.textContent = '';
    var bad = validate();
    if (bad.length) { bad[0].focus(); status.textContent = 'Please fix the highlighted fields.'; status.classList.add('bad'); return; }
    var attending = $('input[name=attending]:checked').value;
    var payload = {
      action: 'rsvp', code: attending === 'yes' ? makeCode() : '',
      name: $('#rsvpName').value.trim(), phone: $('#rsvpPhone').value.trim(),
      attending: attending === 'yes' ? 'Joyfully accept' : 'Regretfully decline',
      guests: attending === 'yes' ? parseInt(sel.value, 10) : 0,
      message: $('#rsvpMsg').value.trim(), guestLink: guestName, submittedAt: new Date().toISOString(), site: C.siteUrl
    };
    var btn = $('#rsvpSubmit');
    if ($('#rsvpHp').value) { /* honeypot filled: pretend success, send nothing */ finish(payload, true); return; }
    if (!C.rsvp.endpoint) {
      status.classList.add('bad');
      status.textContent = 'The online form is not connected yet. Please use the WhatsApp or Call buttons below to RSVP.';
      return;
    }
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      var ctrl = window.AbortController ? new AbortController() : null;
      var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
      await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined });
      clearTimeout(to);
      finish(payload, false);
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Send my RSVP';
      status.classList.add('bad');
      status.textContent = 'Sorry, we could not send that. Please check your connection and try again, or use WhatsApp or Call below.';
    }
  });
  function finish(p, silent) {
    form.hidden = true; passMount.hidden = true;
    var first = p.name.split(/\s+/)[0];
    var box = h('div', { class: 'done-card' });
    box.insertAdjacentHTML('afterbegin', checkSvg);
    if (p.code) {
      store('oa2027_pass', JSON.stringify({ code: p.code, name: p.name, guests: p.guests }));
      box.appendChild(h('p', { class: 'done-title', text: 'Thank you, ' + first + '!' }));
      box.appendChild(h('p', { class: 'done-text', text: 'Your RSVP is confirmed. Here is your personal entry pass. We cannot wait to celebrate with you!' }));
      box.appendChild(passBlock({ code: p.code, name: p.name, guests: p.guests }));
    } else {
      box.appendChild(h('p', { class: 'done-title', text: 'We will miss you, ' + first }));
      box.appendChild(h('p', { class: 'done-text', text: 'Thank you for letting us know. You will be in our hearts on the day.' }));
    }
    doneBox.innerHTML = ''; doneBox.appendChild(box); doneBox.hidden = false;
    doneBox.setAttribute('tabindex', '-1'); doneBox.setAttribute('role', 'status'); doneBox.setAttribute('aria-live', 'polite');
    doneBox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  showSaved();

  /* ---------- 10. gifts ---------- */
  $('#copyBtn').addEventListener('click', async function () {
    var num = C.gifts.accountNumber;
    try { await navigator.clipboard.writeText(num); }
    catch (e) {
      var ta = h('textarea', { 'aria-hidden': 'true' }); ta.value = num; ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) {} ta.remove();
    }
    toast('Account number copied');
  });

  /* ---------- 11. FAQ ---------- */
  var faqList = $('#faqList');
  C.faq.forEach(function (f, i) {
    var body = h('div', { class: 'faq-a' });
    (f.a || []).forEach(function (t) { body.appendChild(h('p', { text: t, class: t.charAt(0) === '[' ? '' : null })); });
    if (f.swatches) { var ul = h('ul', { class: 'swatches' }); swatchList(ul); body.appendChild(ul); }
    if (f.contact) {
      var intl = C.rsvp.callNumber.replace(/^0/, '234'), same = intl === C.rsvp.whatsappNumber;
      body.appendChild(h('p', null, 'Please reach out to ' + f.contact.name + ', ' + f.contact.role + ', on ',
        h('a', { href: 'tel:' + C.rsvp.callNumber, text: C.rsvp.callNumber }), same ? ' (call or WhatsApp).' : '.'));
      if (!same) body.appendChild(h('p', null, 'WhatsApp: ', h('a', { href: 'https://wa.me/' + C.rsvp.whatsappNumber, text: '+' + C.rsvp.whatsappNumber })));
    }
    if (f.cta) body.appendChild(h('a', { class: 'btn btn-wa', target: '_blank', rel: 'noopener', text: f.cta.label,
      href: 'https://wa.me/' + f.cta.phone + '?text=' + encodeURIComponent(f.cta.message) }));
    var qid = 'faq-q' + i, pid = 'faq-p' + i;
    var chevron = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    var q = h('button', { class: 'faq-q', type: 'button', id: qid, 'aria-expanded': 'false', 'aria-controls': pid }, h('span', { text: f.q }));
    q.insertAdjacentHTML('beforeend', chevron);
    var panel = h('div', { class: 'faq-panel', id: pid, role: 'region', 'aria-labelledby': qid, inert: '' }, h('div', null, body));
    var item = h('div', { class: 'faq-item reveal' }, h('h3', { style: 'margin:0;font-size:inherit' }, q), panel);
    q.addEventListener('click', function () {
      var open = !item.classList.contains('open');
      $$('.faq-item.open', faqList).forEach(function (o) {
        o.classList.remove('open'); o.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); o.querySelector('.faq-panel').setAttribute('inert', '');
      });
      if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); panel.removeAttribute('inert'); }
    });
    faqList.appendChild(item);
  });

  /* ---------- 12. vendors ---------- */
  var vl = $('#vendorList');
  C.vendors.forEach(function (v) {
    vl.appendChild(h('li', { class: 'reveal' }, h('span', { class: 'v-role', text: v.role }), h('span', { class: 'v-name', text: v.name })));
  });

  /* ---------- 13. footer / share ---------- */
  $('#shareWa').addEventListener('click', function () {
    window.open('https://wa.me/?text=' + encodeURIComponent(C.footer.shareMessage + ' ' + C.siteUrl), '_blank', 'noopener');
  });

  /* ---------- 14. reveal-on-scroll + lazy florals ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

  var lazyImgs = $$('img[data-lazy]');
  function loadLazy(im) { im.src = im.getAttribute('data-lazy'); im.addEventListener('load', function () { im.classList.add('is-in'); }); if (im.complete && im.naturalWidth) im.classList.add('is-in'); }
  var lazyStarted = false;
  function startLazy() {
    if (lazyStarted) return; lazyStarted = true;
    if ('IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { loadLazy(en.target); io2.unobserve(en.target); } });
      }, { rootMargin: '300px 0px' });
      lazyImgs.forEach(function (im) { io2.observe(im); });
    } else lazyImgs.forEach(loadLazy);
  }
  if (introState === 'done') startLazy();
})();
