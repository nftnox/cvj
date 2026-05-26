/* ── i18n engine ──────────────────────────────────────────── */
let currentLang = localStorage.getItem('nerina_lang') || 'bs';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('nerina_lang', lang);
  const t = TRANSLATIONS[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (!t[key]) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t[key];
    } else if (key === 'hero.title') {
      el.innerHTML = t[key].replace(/\n/g, '<br>');
    } else {
      el.textContent = t[key];
    }
  });

  // Update desktop lang button label
  document.getElementById('langCurrent').textContent = lang.toUpperCase();

  // Update active states — desktop dropdown
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  // drawer
  document.querySelectorAll('.drawer-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ── Navbar scroll ────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ──────────────────────────────────────────── */
const burger   = document.getElementById('navBurger');
const drawer   = document.getElementById('navDrawer');
const overlay  = document.getElementById('drawerOverlay');

function openDrawer() {
  burger.classList.add('open');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  burger.classList.remove('open');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

burger.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});
overlay.addEventListener('click', closeDrawer);
document.querySelectorAll('.nav__drawer-link').forEach(l => l.addEventListener('click', closeDrawer));

/* ── Lang switcher — desktop ──────────────────────────────── */
const langBtn      = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');

langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = langDropdown.classList.toggle('open');
  langBtn.classList.toggle('open', open);
  langBtn.setAttribute('aria-expanded', open);
});
document.addEventListener('click', () => {
  langDropdown.classList.remove('open');
  langBtn.classList.remove('open');
  langBtn.setAttribute('aria-expanded', 'false');
});
document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    applyLang(btn.dataset.lang);
    langDropdown.classList.remove('open');
    langBtn.classList.remove('open');
  });
});

/* ── Lang switcher — drawer ───────────────────────────────── */
document.querySelectorAll('.drawer-lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

/* ── Active nav link on scroll ────────────────────────────── */
const sections = document.querySelectorAll('main section[id]');
const navLinks  = document.querySelectorAll('.nav__link');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'))}px 0px -60% 0px` });
sections.forEach(s => observer.observe(s));

/* ── Reveal on scroll ─────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  initReveal();
});
/* ── CATEGORY PANEL ──────────────────────────────────────── */
(function () {
  const panel      = document.getElementById('catPanel');
  const panelTitle = document.getElementById('catPanelTitle');
  const panelGrid  = document.getElementById('catPanelGrid');
  const closeBtn   = document.getElementById('catPanelClose');
  if (!panel) return;

  /* Image map — slike iz /slike/ foldera raspoređene po kategorijama */
  const IMG = {
    buketi:     [
      'slike/Flower-bouquet-for-wedding.jpg',
      'slike/bridalbouquet-f06d522274964347bfe902539b8fd477.jpg',
      'slike/Wedding-Peony.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-01.jpg'
    ],
    ruze:       [
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-01.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-31-Orchid.jpg',
      'slike/Wedding-Peony.jpg',
      'slike/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg'
    ],
    kutije:     [
      'slike/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg',
      'slike/Flower-bouquet-for-wedding.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-31-Orchid.jpg'
    ],
    vjencanja:  [
      'slike/bridalbouquet-f06d522274964347bfe902539b8fd477.jpg',
      'slike/Flower-bouquet-for-wedding.jpg',
      'slike/pngtree-wedding-arch-and-white-flowers-in-the-sky-image_2579565.jpg',
      'slike/Wedding-Flower-Decoration.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-01.jpg'
    ],
    dekoracije: [
      'slike/pngtree-wedding-arch-and-white-flowers-in-the-sky-image_2579565.jpg',
      'slike/Wedding-Flower-Decoration.jpg',
      'slike/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg'
    ],
    rodjendani: [
      'slike/Wedding-Peony.jpg',
      'slike/Flower-bouquet-for-wedding.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-01.jpg'
    ],
    events:     [
      'slike/Wedding-Flower-Decoration.jpg',
      'slike/pngtree-wedding-arch-and-white-flowers-in-the-sky-image_2579565.jpg',
      'slike/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg'
    ],
    pokloni:    [
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-31-Orchid.jpg',
      'slike/Wedding-Peony.jpg',
      'slike/Flower-bouquet-for-wedding.jpg'
    ],
    posebne:    [
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-01.jpg',
      'slike/Wedding-Flowers---10-Most-Popular-Flowers-for-a-Bridal-Bouquet-31-Orchid.jpg',
      'slike/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg',
      'slike/Wedding-Peony.jpg'
    ]
  };

  let activeCat = null;

  function openPanel(card) {
    const cat   = card.dataset.cat;
    const title = card.querySelector('.cat-card__title').textContent.trim();
    const imgs  = IMG[cat] || [];

    /* If clicking same card — close */
    if (activeCat === cat) { closePanel(); return; }

    /* Mark active card */
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    activeCat = cat;

    /* Build images */
    panelTitle.textContent = title;
    panelGrid.innerHTML = imgs.map(src =>
      `<div class="cat-panel__item">
         <img src="${src}" alt="${title}" loading="lazy">
       </div>`
    ).join('');

    /* Open panel */
    panel.classList.remove('open');
    void panel.offsetWidth; /* force reflow for re-animation */
    panel.classList.add('open');

    /* Smooth scroll to panel */
    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }

  function closePanel() {
    panel.classList.remove('open');
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
    activeCat = null;
  }

  /* Click + keyboard (Enter/Space) on cards */
  document.querySelectorAll('.cat-card[data-cat]').forEach(card => {
    card.addEventListener('click', () => openPanel(card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPanel(card); }
    });
  });

  closeBtn.addEventListener('click', closePanel);
})();

/* ── LIGHTBOX (galerija + kategorije) ────────────────────── */
(function () {
  const lightbox  = document.getElementById('lightbox');
  const lbClose   = document.getElementById('lightboxClose');
  const lbPrev    = document.getElementById('lightboxPrev');
  const lbNext    = document.getElementById('lightboxNext');
  const lbFrame   = document.getElementById('lightboxFrame');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbCounter = document.getElementById('lightboxCounter');
  if (!lightbox) return;

  /* Active image list — populated dynamically */
  let images  = [];   /* [{ src, alt }] */
  let current = 0;

  function renderFrame(idx) {
    if (!images.length) return;
    const item = images[idx];
    lbFrame.innerHTML = '';

    if (item.src) {
      /* Real image */
      const img = document.createElement('img');
      img.src   = item.src;
      img.alt   = item.alt || '';
      img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;border-radius:var(--radius-lg);';
      lbFrame.appendChild(img);
    }
    lbCaption.textContent = item.alt || '';
    lbCounter.textContent = (idx + 1) + ' / ' + images.length;

    /* Hide nav arrows when only 1 image */
    lbPrev.style.display = images.length > 1 ? '' : 'none';
    lbNext.style.display = images.length > 1 ? '' : 'none';
  }

  function open(idx) {
    current = ((idx % images.length) + images.length) % images.length;
    renderFrame(current);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Open from category panel ── */
  /* Uses event delegation — catches even dynamically added items */
  document.addEventListener('click', e => {
    const item = e.target.closest('.cat-panel__item');
    if (!item) return;

    /* Collect all visible cat-panel images */
    const panelGrid = item.closest('.cat-panel__grid');
    if (!panelGrid) return;
    const allItems = Array.from(panelGrid.querySelectorAll('.cat-panel__item'));
    images  = allItems.map(el => {
      const img = el.querySelector('img');
      return { src: img ? img.src : '', alt: img ? img.alt : '' };
    });
    const idx = allItems.indexOf(item);
    open(idx);
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click',  () => open(current - 1));
  lbNext.addEventListener('click',  () => open(current + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  open(current - 1);
    if (e.key === 'ArrowRight') open(current + 1);
  });

  /* Touch swipe in lightbox */
  let touchX = 0;
  lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) open(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });
})();

/* ── TESTIMONIALS SLIDER ──────────────────────────────────── */
(function () {
  const track     = document.getElementById('testTrack');
  const prevBtn   = document.getElementById('testPrev');
  const nextBtn   = document.getElementById('testNext');
  const dotsCont  = document.getElementById('testDots');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.test__card'));
  let current  = 0;
  let timer;

  function getVisible() {
    const w = window.innerWidth;
    if (w <= 560) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  function maxIdx() { return Math.max(0, cards.length - getVisible()); }

  function buildDots() {
    dotsCont.innerHTML = '';
    for (let i = 0; i <= maxIdx(); i++) {
      const b = document.createElement('button');
      b.className = 'test__dot' + (i === current ? ' active' : '');
      b.setAttribute('aria-label', 'Slajd ' + (i + 1));
      b.setAttribute('role', 'tab');
      b.addEventListener('click', () => goto(i));
      dotsCont.appendChild(b);
    }
  }

  function updateDots() {
    dotsCont.querySelectorAll('.test__dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
  }

  function goto(idx) {
    current = Math.max(0, Math.min(idx, maxIdx()));
    const card = cards[0];
    if (!card) return;
    const gap    = parseFloat(getComputedStyle(track).gap) || 24;
    const offset = current * (card.offsetWidth + gap);
    track.style.transform = 'translateX(-' + offset + 'px)';
    updateDots();
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goto(current < maxIdx() ? current + 1 : 0), 5000);
  }

  prevBtn.addEventListener('click', () => goto(current > 0 ? current - 1 : maxIdx()));
  nextBtn.addEventListener('click', () => goto(current < maxIdx() ? current + 1 : 0));

  const slider = track.closest('.test__slider');
  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', resetTimer);
  }

  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goto(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  window.addEventListener('resize', () => { buildDots(); goto(0); });

  buildDots();
  resetTimer();
})();

/* ── SCROLL TO TOP ────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 420);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── CONTACT FORM ─────────────────────────────────────────── */
(function () {
  const form    = document.getElementById('contactForm');
  const msgEl   = document.getElementById('formMsg');
  const submitBtn = document.getElementById('cfSubmitBtn');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = form.querySelector('#cf-name').value.trim();
    const email = form.querySelector('#cf-email').value.trim();
    const msg   = form.querySelector('#cf-msg').value.trim();

    if (!name || !email || !msg) {
      showMsg('Molimo popunite sva obavezna polja (ime, email, poruka).', false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('Unesite ispravnu email adresu.', false);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Šalje se...';

    setTimeout(() => {
      showMsg('Hvala! Vaša poruka je poslana. Odgovorićemo u roku od 24 sata. 🌸', true);
      form.reset();
      submitBtn.disabled = false;
      submitBtn.querySelector('span').setAttribute('data-i18n', 'contact.form.submit');
      submitBtn.querySelector('span').textContent = 'Pošalji poruku';
    }, 1200);
  });

  function showMsg(text, ok) {
    msgEl.textContent = text;
    msgEl.style.display = 'block';
    msgEl.style.background  = ok ? 'rgba(201,116,138,.1)' : 'rgba(220,53,69,.07)';
    msgEl.style.border      = ok ? '1px solid rgba(201,116,138,.3)' : '1px solid rgba(220,53,69,.2)';
    msgEl.style.color       = ok ? 'var(--c-rose-dark)' : '#c0392b';
    if (ok) setTimeout(() => { msgEl.style.display = 'none'; }, 7000);
  }
})();
