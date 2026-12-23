/* ——— PROTECTION ACTUALITÉS ——— */
const LOCK_PASS = 'mayonnaise';
let unlocked = false;
// Quand l'utilisateur clique sur "Déverrouiller" (avant vérification)
gtag('event', 'login_attempt', {
  event_category: 'actualites_lock',
  event_label: 'unlock_button_click'
});

// Quand le mot de passe est correct (accès réussi)
gtag('event', 'login_success', {
  event_category: 'actualites_lock',
  event_label: 'unlock_success'
});

// Quand le mot de passe est incorrect
gtag('event', 'login_failure', {
  event_category: 'actualites_lock',
  event_label: 'unlock_failure'
});
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('actualites-passform');
  const input = document.getElementById('actualites-passinput');
  const error = document.getElementById('actualites-error');
  const lockscreen = document.getElementById('actualites-lockscreen');
  const content = document.getElementById('actualites-locked-content');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (input.value === LOCK_PASS) {
      unlocked = true;
      lockscreen.style.display = 'none';
      content.style.display = '';
      input.value = '';
      error.classList.remove('show');
    } else {
      input.value = '';
      input.focus();
      error.textContent = 'Mot de passe incorrect';
      error.classList.add('show');
      setTimeout(() => error.classList.remove('show'), 2500);
    }
  });
});

// --- TRACKING GA4 SPA ---
function trackPageView() {
  const hash = window.location.hash || '#';
  const pagePath = window.location.pathname + hash;
  gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: document.title,
    page_location: window.location.href
  });
}

// Tracking au chargement initial
trackPageView();

// Tracking à chaque changement de hash (navigation SPA)
window.addEventListener('hashchange', function () {
  // Petit délai pour laisser le DOM se mettre à jour
  setTimeout(trackPageView, 100);
});

/* — SPA — */
const pages = document.querySelectorAll('.page');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('a[data-page]').forEach(a => a.classList.toggle('active', a.dataset.page === id));
}

function navigate(targetPage, href) {
  const anchor = href && href.startsWith('#') && href !== '#' + targetPage ? href : null;
  showPage(targetPage);
  if (anchor) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const target = document.querySelector(anchor);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  history.replaceState(null, '', href || '#' + targetPage);
}

// Délégation : fonctionne aussi pour les liens créés dynamiquement (feed d'accueil)
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-page]');
  if (!a) return;
  e.preventDefault();
  navigate(a.dataset.page, a.getAttribute('href'));
});

// Chargement initial
const initHash = location.hash.slice(1);
if (document.getElementById(initHash)) showPage(initHash);
else showPage('index');
/* â€” DONNÃ‰ES CHAPITRES â€” */
const DATA = {
  'ch1': {
    title: 'Chapitre 1',
    pages: [
      'assets/img/bd/fantaryou/1/1.jpg',
      'assets/img/bd/fantaryou/1/2.jpg',
      'assets/img/bd/fantaryou/1/3.jpg',
      'assets/img/bd/fantaryou/1/4.jpg',
      'assets/img/bd/fantaryou/1/5.jpg',
      'assets/img/bd/fantaryou/1/6.jpg',
      'assets/img/bd/fantaryou/1/7.jpg',
      'assets/img/bd/fantaryou/1/8.jpg',
      'assets/img/bd/fantaryou/1/9.jpg',
      'assets/img/bd/fantaryou/1/10.jpg',
      'assets/img/bd/fantaryou/1/11.jpg',
      'assets/img/bd/fantaryou/1/12.jpg',
      'assets/img/bd/fantaryou/1/13.jpg',
      'assets/img/bd/fantaryou/1/14.jpg',
      'assets/img/bd/fantaryou/1/15.jpg',
      'assets/img/bd/fantaryou/1/16.jpg',
      'assets/img/bd/fantaryou/1/17.jpg',
      'assets/img/bd/fantaryou/1/18.jpg',
      'assets/img/bd/fantaryou/1/19.jpg',
      'assets/img/bd/fantaryou/1/20.jpg',
      'assets/img/bd/fantaryou/1/21.jpg',
      'assets/img/bd/fantaryou/1/22.jpg',
      'assets/img/bd/fantaryou/1/23.jpg',
      'assets/img/bd/fantaryou/1/24.jpg',
      'assets/img/bd/fantaryou/1/25.jpg',
      'assets/img/bd/fantaryou/1/26.jpg',
      'assets/img/bd/fantaryou/1/27.jpg',
      'assets/img/bd/fantaryou/1/28.jpg',
      'assets/img/bd/fantaryou/1/29.jpg',
      'assets/img/bd/fantaryou/1/30.jpg',
      'assets/img/bd/fantaryou/1/x.jpg'
    ]
  },
  'ch2': {
    title: 'Chapitre 2',
    pages: [
      'assets/img/bd/fantaryou/2/1.jpg',
      'assets/img/bd/fantaryou/2/2.jpg',
      'assets/img/bd/fantaryou/2/3.jpg',
      'assets/img/bd/fantaryou/2/4.jpg',
      'assets/img/bd/fantaryou/2/5.jpg',
      'assets/img/bd/fantaryou/2/6.jpg',
      'assets/img/bd/fantaryou/2/7.jpg',
      'assets/img/bd/fantaryou/2/8.jpg',
      'assets/img/bd/fantaryou/2/9.jpg',
      'assets/img/bd/fantaryou/2/10.jpg',
      'assets/img/bd/fantaryou/2/11.jpg',
      'assets/img/bd/fantaryou/2/12.jpg',
      'assets/img/bd/fantaryou/2/13.jpg',
      'assets/img/bd/fantaryou/2/14.jpg',
      'assets/img/bd/fantaryou/2/15.jpg',
      'assets/img/bd/fantaryou/2/16.jpg',
      'assets/img/bd/fantaryou/2/17.jpg',
      'assets/img/bd/fantaryou/2/18.jpg',
      'assets/img/bd/fantaryou/2/19.jpg',
      'assets/img/bd/fantaryou/2/20.jpg',
      'assets/img/bd/fantaryou/2/21.jpg',
      'assets/img/bd/fantaryou/2/22.jpg',
      'assets/img/bd/fantaryou/2/23.jpg',
      'assets/img/bd/fantaryou/2/24.jpg',
      'assets/img/bd/fantaryou/2/25.jpg',
      'assets/img/bd/fantaryou/2/26.jpg',
      'assets/img/bd/fantaryou/2/27.jpg',
      'assets/img/bd/fantaryou/2/28.jpg',
      'assets/img/bd/fantaryou/2/29.jpg',
      'assets/img/bd/fantaryou/2/x.jpg'
    ]
  },
  'ch3': {
    title: 'Chapitre 3',
    pages: [
      'assets/img/bd/fantaryou/3/1.jpg',
      'assets/img/bd/fantaryou/3/2.jpg',
      'assets/img/bd/fantaryou/3/3.jpg',
      'assets/img/bd/fantaryou/3/4.jpg',
      'assets/img/bd/fantaryou/3/5.jpg',
      'assets/img/bd/fantaryou/3/6.jpg',
      'assets/img/bd/fantaryou/3/7.jpg',
      'assets/img/bd/fantaryou/3/8.jpg',
      'assets/img/bd/fantaryou/3/9.jpg',
      'assets/img/bd/fantaryou/3/10.jpg',
      'assets/img/bd/fantaryou/3/11.jpg',
      'assets/img/bd/fantaryou/3/12.jpg',
      'assets/img/bd/fantaryou/3/13.jpg',
      'assets/img/bd/fantaryou/3/14.jpg',
      'assets/img/bd/fantaryou/3/15.jpg',
      'assets/img/bd/fantaryou/3/16.jpg',
      'assets/img/bd/fantaryou/3/17.jpg',
      'assets/img/bd/fantaryou/3/18.jpg',
      'assets/img/bd/fantaryou/3/19.jpg',
      'assets/img/bd/fantaryou/3/20.jpg',
      'assets/img/bd/fantaryou/3/21.jpg',
      'assets/img/bd/fantaryou/3/22.jpg',
      'assets/img/bd/fantaryou/3/23.jpg',
      'assets/img/bd/fantaryou/3/24.jpg',
      'assets/img/bd/fantaryou/3/25.jpg',
      'assets/img/bd/fantaryou/3/26.jpg',
      'assets/img/bd/fantaryou/3/27.jpg',
      'assets/img/bd/fantaryou/3/28.jpg',
      'assets/img/bd/fantaryou/3/29.jpg',
      'assets/img/bd/fantaryou/3/x.jpg'
    ]
  },
  'ch4': {
    title: 'Chapitre 4',
    pages: [
      'assets/img/bd/fantaryou/4/1.jpg',
      'assets/img/bd/fantaryou/4/2.jpg',
      'assets/img/bd/fantaryou/4/3.jpg',
      'assets/img/bd/fantaryou/4/4.jpg',
      'assets/img/bd/fantaryou/4/5.jpg',
      'assets/img/bd/fantaryou/4/6.jpg',
      'assets/img/bd/fantaryou/4/7.jpg',
      'assets/img/bd/fantaryou/4/8.jpg',
      'assets/img/bd/fantaryou/4/9.jpg',
      'assets/img/bd/fantaryou/4/10.jpg',
      'assets/img/bd/fantaryou/4/11.jpg',
      'assets/img/bd/fantaryou/4/12.jpg',
      'assets/img/bd/fantaryou/4/13.jpg',
      'assets/img/bd/fantaryou/4/14.jpg',
      'assets/img/bd/fantaryou/4/15.jpg',
      'assets/img/bd/fantaryou/4/16.jpg',
      'assets/img/bd/fantaryou/4/17.jpg',
      'assets/img/bd/fantaryou/4/18.jpg',
      'assets/img/bd/fantaryou/4/19.jpg',
      'assets/img/bd/fantaryou/4/20.jpg',
      'assets/img/bd/fantaryou/4/21.jpg',
      'assets/img/bd/fantaryou/4/22.jpg',
      'assets/img/bd/fantaryou/4/23.jpg',
      'assets/img/bd/fantaryou/4/24.jpg',
      'assets/img/bd/fantaryou/4/25.jpg',
      'assets/img/bd/fantaryou/4/26.jpg',
      'assets/img/bd/fantaryou/4/27.jpg',
      'assets/img/bd/fantaryou/4/28.jpg',
      'assets/img/bd/fantaryou/4/29.jpg',
      'assets/img/bd/fantaryou/4/30.jpg',
      'assets/img/bd/fantaryou/4/31.jpg',
      'assets/img/bd/fantaryou/4/x.jpg'
    ]
  },
  'ch5': {
    title: 'Chapitre 5',
    pages: [
      'assets/img/bd/fantaryou/5/1.jpg',
      'assets/img/bd/fantaryou/5/2.jpg',
      'assets/img/bd/fantaryou/5/3.jpg',
      'assets/img/bd/fantaryou/5/4.jpg',
      'assets/img/bd/fantaryou/5/5.jpg',
      'assets/img/bd/fantaryou/5/6.jpg',
      'assets/img/bd/fantaryou/5/7.jpg',
      'assets/img/bd/fantaryou/5/8.jpg',
      'assets/img/bd/fantaryou/5/9.jpg',
      'assets/img/bd/fantaryou/5/10.jpg',
      'assets/img/bd/fantaryou/5/11.jpg',
      'assets/img/bd/fantaryou/5/12.jpg',
      'assets/img/bd/fantaryou/5/13.jpg',
      'assets/img/bd/fantaryou/5/14.jpg',
      'assets/img/bd/fantaryou/5/15.jpg',
      'assets/img/bd/fantaryou/5/16.jpg',
      'assets/img/bd/fantaryou/5/17.jpg',
      'assets/img/bd/fantaryou/5/18.jpg',
      'assets/img/bd/fantaryou/5/19.jpg',
      'assets/img/bd/fantaryou/5/20.jpg',
      'assets/img/bd/fantaryou/5/21.jpg',
      'assets/img/bd/fantaryou/5/22.jpg',
      'assets/img/bd/fantaryou/5/23.jpg',
      'assets/img/bd/fantaryou/5/24.jpg',
      'assets/img/bd/fantaryou/5/25.jpg',
      'assets/img/bd/fantaryou/5/26.jpg',
      'assets/img/bd/fantaryou/5/27.jpg',
      'assets/img/bd/fantaryou/5/28.jpg',
      'assets/img/bd/fantaryou/5/29.jpg',
      'assets/img/bd/fantaryou/5/x.jpg'
    ]
  },
  'ch6': {
    title: 'Chapitre 6',
    pages: [
      'assets/img/bd/fantaryou/6/1.jpg',
      'assets/img/bd/fantaryou/6/2.jpg',
      'assets/img/bd/fantaryou/6/3.jpg',
      'assets/img/bd/fantaryou/6/4.jpg',
      'assets/img/bd/fantaryou/6/5.jpg',
      'assets/img/bd/fantaryou/6/6.jpg',
      'assets/img/bd/fantaryou/6/7.jpg',
      'assets/img/bd/fantaryou/6/8.jpg',
      'assets/img/bd/fantaryou/6/9.jpg',
      'assets/img/bd/fantaryou/6/10.jpg',
      'assets/img/bd/fantaryou/6/11.jpg',
      'assets/img/bd/fantaryou/6/12.jpg',
      'assets/img/bd/fantaryou/6/13.jpg',
      'assets/img/bd/fantaryou/6/14.jpg',
      'assets/img/bd/fantaryou/6/15.jpg',
      'assets/img/bd/fantaryou/6/16.jpg',
      'assets/img/bd/fantaryou/6/17.jpg',
      'assets/img/bd/fantaryou/6/18.jpg',
      'assets/img/bd/fantaryou/6/19.jpg',
      'assets/img/bd/fantaryou/6/20.jpg',
      'assets/img/bd/fantaryou/6/21.jpg',
      'assets/img/bd/fantaryou/6/22.jpg',
      'assets/img/bd/fantaryou/6/23.jpg',
      'assets/img/bd/fantaryou/6/24.jpg',
      'assets/img/bd/fantaryou/6/25.jpg',
      'assets/img/bd/fantaryou/6/26.jpg',
      'assets/img/bd/fantaryou/6/27.jpg',
      'assets/img/bd/fantaryou/6/28.jpg',
      'assets/img/bd/fantaryou/6/29.jpg',
      'assets/img/bd/fantaryou/6/30.jpg',
      'assets/img/bd/fantaryou/6/31.jpg',
      'assets/img/bd/fantaryou/6/32.jpg',
      'assets/img/bd/fantaryou/6/x.jpg'
    ]
  },
  'ch7': {
    title: 'Chapitre 7',
    pages: [
      'assets/img/bd/fantaryou/7/1.jpg',
      'assets/img/bd/fantaryou/7/2.jpg',
      'assets/img/bd/fantaryou/7/2.2.jpg',
      'assets/img/bd/fantaryou/7/3.jpg',
      'assets/img/bd/fantaryou/7/4.jpg',
      'assets/img/bd/fantaryou/7/5.jpg',
      'assets/img/bd/fantaryou/7/6.jpg',
      'assets/img/bd/fantaryou/7/7.jpg',
      'assets/img/bd/fantaryou/7/7.1.jpg',
      'assets/img/bd/fantaryou/7/8.jpg',
      'assets/img/bd/fantaryou/7/9.jpg',
      'assets/img/bd/fantaryou/7/10.jpg',
      'assets/img/bd/fantaryou/7/11.jpg',
      'assets/img/bd/fantaryou/7/12.jpg',
      'assets/img/bd/fantaryou/7/13.jpg',
      'assets/img/bd/fantaryou/7/14.jpg',
      'assets/img/bd/fantaryou/7/15.jpg',
      'assets/img/bd/fantaryou/7/16.jpg',
      'assets/img/bd/fantaryou/7/17.jpg',
      'assets/img/bd/fantaryou/7/18.jpg',
      'assets/img/bd/fantaryou/7/19.jpg',
      'assets/img/bd/fantaryou/7/20.jpg',
      'assets/img/bd/fantaryou/7/21.jpg',
      'assets/img/bd/fantaryou/7/22.jpg',
      'assets/img/bd/fantaryou/7/23.jpg',
      'assets/img/bd/fantaryou/7/24.jpg',
      'assets/img/bd/fantaryou/7/25.jpg',
      'assets/img/bd/fantaryou/7/26.jpg',
      'assets/img/bd/fantaryou/7/27.jpg',
      'assets/img/bd/fantaryou/7/28.jpg',
      'assets/img/bd/fantaryou/7/29.jpg',
      'assets/img/bd/fantaryou/7/30.jpg',
      'assets/img/bd/fantaryou/7/31.jpg',
      'assets/img/bd/fantaryou/7/32.jpg',
      'assets/img/bd/fantaryou/7/x.jpg'
    ]
  },
  'ch8': {
    title: 'Chapitre 8',
    pages: [
      'assets/img/bd/fantaryou/8/1.jpg',
      'assets/img/bd/fantaryou/8/2.jpg',
      'assets/img/bd/fantaryou/8/3.jpg',
      'assets/img/bd/fantaryou/8/4.jpg',
      'assets/img/bd/fantaryou/8/5.jpg',
      'assets/img/bd/fantaryou/8/6.jpg',
      'assets/img/bd/fantaryou/8/7.jpg',
      'assets/img/bd/fantaryou/8/8.jpg',
      'assets/img/bd/fantaryou/8/9.jpg',
      'assets/img/bd/fantaryou/8/10.jpg',
      'assets/img/bd/fantaryou/8/11.jpg',
      'assets/img/bd/fantaryou/8/12.jpg',
      'assets/img/bd/fantaryou/8/13.jpg',
      'assets/img/bd/fantaryou/8/14.jpg',
      'assets/img/bd/fantaryou/8/15.jpg',
      'assets/img/bd/fantaryou/8/16.jpg',
      'assets/img/bd/fantaryou/8/17.jpg',
      'assets/img/bd/fantaryou/8/18.jpg',
      'assets/img/bd/fantaryou/8/19.jpg',
      'assets/img/bd/fantaryou/8/20.jpg',
      'assets/img/bd/fantaryou/8/21.jpg',
      'assets/img/bd/fantaryou/8/22.jpg',
      'assets/img/bd/fantaryou/8/23.jpg',
      'assets/img/bd/fantaryou/8/24.jpg',
      'assets/img/bd/fantaryou/8/25.jpg',
      'assets/img/bd/fantaryou/8/26.jpg',
      'assets/img/bd/fantaryou/8/27.jpg',
      'assets/img/bd/fantaryou/8/28.jpg',
      'assets/img/bd/fantaryou/8/29.jpg',
      'assets/img/bd/fantaryou/8/30.jpg',
      'assets/img/bd/fantaryou/8/x.jpg'
    ]
  },
};

/* â€” MANGA READER â€” */
const MR = {
  el: document.getElementById('mangaReader'),
  img: document.getElementById('mangaImg'),
  title: document.getElementById('mangaTitle'),
  counter: document.getElementById('mangaCounter'),
  fill: document.getElementById('mangaFill'),
  thumbs: document.getElementById('mangaThumbs'),
  toast: document.getElementById('mangaToast'),
  ch: null, p: 0, timer: null,

  open(id, start = 0) { this.ch = id; this.p = start; this.el.classList.add('active'); document.body.style.overflow = 'hidden'; this._render(start); },
  close() { this.el.classList.remove('active'); document.body.style.overflow = ''; },

  _render(start = 0) {
    const d = DATA[this.ch]; if (!d) return;
    this.title.textContent = d.title;
    this._buildChap(); this._buildThumbs(d.pages); this._go(start);
  },

  _go(i) {
    const d = DATA[this.ch]; if (!d) return;
    i = Math.max(0, Math.min(i, d.pages.length - 1));
    this.p = i; this.img.src = d.pages[i];
    this.img.alt = d.title + ' p.' + (i + 1);
    this.counter.textContent = (i + 1) + ' / ' + d.pages.length;
    this.fill.style.width = (d.pages.length > 1 ? i / (d.pages.length - 1) * 100 : 100) + '%';
    this.thumbs.querySelectorAll('.manga-thumb-item').forEach((t, j) => t.classList.toggle('active', j === i));
    const a = this.thumbs.querySelector('.manga-thumb-item.active');
    if (a) a.scrollIntoView({ inline: 'center', block: 'nearest' });
    saveProgress(this.ch, i); updateChapterCards();
  },

  next() { const d = DATA[this.ch]; if (d && this.p < d.pages.length - 1) this._go(this.p + 1); else this._toast('Fin du chapitre'); },
  prev() { if (this.p > 0) this._go(this.p - 1); },

  _buildThumbs(pages) {
    this.thumbs.innerHTML = '';
    pages.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src; img.alt = 'p.' + (i + 1); img.className = 'manga-thumb-item';
      img.addEventListener('click', () => this._go(i));
      this.thumbs.appendChild(img);
    });
  },

  _buildChap() {
    const sel = document.getElementById('mangaChap'); sel.innerHTML = '';
    Object.entries(DATA).forEach(([id, d]) => {
      const o = new Option(d.title, id, false, id === this.ch); sel.appendChild(o);
    });
  },

  _toast(msg) {
    this.toast.textContent = msg; this.toast.classList.add('show');
    clearTimeout(this.timer); this.timer = setTimeout(() => this.toast.classList.remove('show'), 2000);
  }
};

document.getElementById('mangaClose')?.addEventListener('click', () => MR.close());
document.getElementById('mangaPrev')?.addEventListener('click', () => MR.prev());
document.getElementById('mangaNext')?.addEventListener('click', () => MR.next());
document.querySelector('.manga-nav-zone-left')?.addEventListener('click', () => MR.prev());
document.querySelector('.manga-nav-zone-right')?.addEventListener('click', () => MR.next());
document.getElementById('mangaChap')?.addEventListener('change', e => { MR.ch = e.target.value; MR._render(); });
document.getElementById('mangaMode')?.addEventListener('change', e => { MR.el.classList.toggle('mode-webtoon', e.target.value === 'webtoon'); });
document.getElementById('mangaFill')?.parentElement.addEventListener('click', e => {
  const d = DATA[MR.ch]; if (!d) return;
  const r = e.currentTarget.getBoundingClientRect();
  MR._go(Math.round((e.clientX - r.left) / r.width * (d.pages.length - 1)));
});
document.addEventListener('keydown', e => {
  if (!MR.el?.classList.contains('active')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') MR.next();
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') MR.prev();
  if (e.key === 'Escape') MR.close();
});
let tx = 0;
MR.el?.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
MR.el?.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) dx < 0 ? MR.next() : MR.prev(); });
// Délégation : couvre la nav, la grille BD et les cartes de l'accueil
document.addEventListener('click', e => {
  const el = e.target.closest('[data-manga-open]');
  if (!el) return;
  MR.open(el.dataset.mangaOpen);
});

/* — PROGRESSION DE LECTURE — */
const PROGRESS_KEY = 'fantaryou:progress';
function saveProgress(ch, p) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify({ ch, p })); } catch (_) { }
}
function lastRead() {
  try {
    const v = JSON.parse(localStorage.getItem(PROGRESS_KEY) || 'null');
    return v && DATA[v.ch] ? v : null;
  } catch (_) { return null; }
}
function updateChapterCards() {
  const last = lastRead();
  document.querySelectorAll('[data-chapter-card]').forEach(card => {
    const id = card.dataset.chapterCard;
    const d = DATA[id]; if (!d) return;
    const total = d.pages.length;
    const pagesEl = card.querySelector('[data-chapter-pages]');
    const fill = card.querySelector('[data-chapter-fill]');
    const state = card.querySelector('[data-chapter-state]');
    if (pagesEl) pagesEl.textContent = total + ' pages';
    if (last && last.ch === id) {
      const p = Math.min(last.p, total - 1);
      if (fill) fill.style.width = (total > 1 ? p / (total - 1) * 100 : 100) + '%';
      if (state) state.textContent = p >= total - 1 ? 'Chapitre terminé' : 'Page ' + (p + 1) + ' / ' + total;
    } else {
      if (fill) fill.style.width = '0%';
      if (state) state.textContent = card.classList.contains('is-new') ? 'Nouveau · non commencé' : 'Non commencé';
    }
  });
  const btn = document.getElementById('bdContinue');
  const label = document.getElementById('bdContinueLabel');
  if (btn && label) {
    if (last) {
      btn.dataset.chapter = last.ch;
      const d = DATA[last.ch];
      const p = Math.min(last.p, d.pages.length - 1);
      label.textContent = 'Continuer · ' + d.title + ' · p.' + (p + 1);
    } else {
      btn.dataset.chapter = 'ch8';
      label.textContent = 'Lire le chapitre 8';
    }
  }
}
document.getElementById('bdContinue')?.addEventListener('click', e => {
  const last = lastRead();
  const ch = e.currentTarget.dataset.chapter || 'ch8';
  MR.open(ch, last && last.ch === ch ? last.p : 0);
});
updateChapterCards();

/* — FEED ACCUEIL : DERNIERS CONTENUS PAR CATÉGORIE — */
const LATEST = [
  {
    cat: 'BD', date: 'Déc. 2026', title: 'Fantaryou — Chapitre 8', badge: 'Nouveau',
    desc: 'Le nouveau chapitre est en ligne. Lecture page par page ou en scroll vertical.',
    img: 'assets/img/bd/fantaryou/8/0.jpg', cta: 'Lire', manga: 'ch8', featured: true
  },
  {
    cat: 'Illustration', date: 'Dernière série', title: 'Partie III',
    desc: 'Trois nouvelles planches abstraites à agrandir dans la galerie.',
    img: 'assets/img/illustrations/abstact/017.jpg', cta: 'Voir', page: 'illustration', href: '#illu-3'
  },
  {
    cat: 'Boutique', date: 'Hammani', title: 'T-shirt col montant écologique',
    desc: 'Le dernier article disponible sur la boutique Hammani.',
    img: 'assets/img/model-1.jpg', cta: 'Voir l\'article',
    url: 'https://hammani.org/produit/t-shirt-col-montant-ecologique-unisexe/'
  },
  {
    cat: 'Game', date: 'Dernier jeu', title: 'Ferme des premières récoltes',
    desc: 'Le dernier jeu en ligne : gérez votre ferme dans le navigateur.',
    img: 'assets/img/lesFilles.png', cta: 'Jouer',
    url: 'https://ferme-premieres-recoltes-react-verc.vercel.app/'
  },
  {
    cat: 'Blog · Jardinage', date: '2026', title: 'Le potager',
    desc: 'Fiches des légumes et carnet de saison.',
    img: 'assets/img/jardinage/legumes/tomates.jpg', cta: 'Ouvrir', page: 'jardinage', href: '#jardinage'
  }
];

(function renderLatest() {
  const feed = document.getElementById('latestFeed');
  if (!feed) return;
  feed.innerHTML = '';
  LATEST.forEach(item => {
    const el = document.createElement(item.manga ? 'button' : 'a');
    el.className = 'latest-card' + (item.featured ? ' is-featured' : '');
    if (item.manga) { el.type = 'button'; el.dataset.mangaOpen = item.manga; }
    else if (item.url) { el.href = item.url; el.target = '_blank'; el.rel = 'noopener'; }
    else { el.href = item.href || '#' + item.page; el.dataset.page = item.page; }
    el.innerHTML =
      '<span class="latest-media"><img src="' + item.img + '" alt="" loading="lazy">' +
      '<span class="latest-cat">' + item.cat + '</span>' +
      (item.badge ? '<span class="latest-badge">' + item.badge + '</span>' : '') + '</span>' +
      '<span class="latest-body"><span class="latest-date">' + item.date + '</span>' +
      '<span class="latest-title">' + item.title + '</span>' +
      '<span class="latest-desc">' + item.desc + '</span>' +
      '<span class="latest-cta">' + item.cta + '</span></span>';
    feed.appendChild(el);
  });
})();

/* — GALERIE ILLUSTRATION : LIGHTBOX — */
const LB = {
  el: document.getElementById('lightbox'),
  img: document.getElementById('lbImg'),
  title: document.getElementById('lbTitle'),
  count: document.getElementById('lbCount'),
  items: [], idx: 0,
  open(list, i) {
    this.items = list; this.idx = i;
    this.el.classList.add('active');
    document.body.style.overflow = 'hidden';
    this._show();
    document.getElementById('lbClose').focus();
  },
  close() {
    this.el.classList.remove('active');
    document.body.style.overflow = '';
  },
  _show() {
    const it = this.items[this.idx]; if (!it) return;
    this.img.classList.add('is-switching');
    const src = it.dataset.art;
    const pre = new Image();
    pre.onload = () => {
      this.img.src = src;
      this.img.alt = it.dataset.artTitle || '';
      this.title.textContent = it.dataset.artTitle || '';
      this.count.textContent = (this.idx + 1) + ' / ' + this.items.length;
      this.img.classList.remove('is-switching');
    };
    pre.src = src;
  },
  next() { this.idx = (this.idx + 1) % this.items.length; this._show(); },
  prev() { this.idx = (this.idx - 1 + this.items.length) % this.items.length; this._show(); }
};

document.querySelectorAll('.art-card').forEach((card, i, all) => {
  card.addEventListener('click', () => {
    const part = card.closest('.art-grid');
    const list = part ? [...part.querySelectorAll('.art-card')] : [...all];
    LB.open(list, list.indexOf(card));
  });
});

if (LB.el) {
  document.getElementById('lbClose')?.addEventListener('click', () => LB.close());
  document.getElementById('lbPrev')?.addEventListener('click', () => LB.prev());
  document.getElementById('lbNext')?.addEventListener('click', () => LB.next());
  LB.el.addEventListener('click', e => {
    if (e.target === LB.el || e.target.classList.contains('lightbox-stage')) LB.close();
  });
  document.addEventListener('keydown', e => {
    if (!LB.el.classList.contains('active')) return;
    if (e.key === 'Escape') LB.close();
    if (e.key === 'ArrowRight') LB.next();
    if (e.key === 'ArrowLeft') LB.prev();
  });
  let ltx = 0;
  LB.el.addEventListener('touchstart', e => { ltx = e.touches[0].clientX; }, { passive: true });
  LB.el.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - ltx;
    if (Math.abs(dx) > 50) dx < 0 ? LB.next() : LB.prev();
  });
}

/* — TILT LUDIQUE (pointeur fin uniquement) — */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.art-card, .chapter-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = 'perspective(900px) rotateX(' + (-y * 8).toFixed(2) + 'deg) rotateY(' + (x * 10).toFixed(2) + 'deg) translateY(-6px) scale(1.02)';
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

/* â€” ACCORDÃ‰ON NAV â€” */
document.querySelectorAll('.nav-toggle').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation(); // ne pas dÃ©clencher le lien parent

    const group = btn.closest('.nav-item-group');
    const isOpen = group.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);

    const sub = group.querySelector('.nav-sub');
    sub.setAttribute('aria-hidden', !isOpen);
  });
});

