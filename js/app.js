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
const links = document.querySelectorAll('a[data-page]');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  links.forEach(a => a.classList.toggle('active', a.dataset.page === id));
}

links.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();

  const targetPage = a.dataset.page;
  const href = a.getAttribute('href');          // ex: "#illu-2"
  const anchor = href && href !== '#' + targetPage ? href : null;

  showPage(targetPage);

  // Si c'est un lien vers une ancre interne (ex: #illu-2)
  if (anchor) {
    // Attendre que la section soit rendue (display:block) avant de scroller
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.querySelector(anchor);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  } else {
    // Pas d'ancre â†’ remonter en haut de la section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  history.replaceState(null, '', href || '#' + targetPage);
}));

// Chargement initial
const initHash = location.hash.slice(1);
showPage(initHash || 'index');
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

  open(id) { this.ch = id; this.p = 0; this.el.classList.add('active'); document.body.style.overflow = 'hidden'; this._render(); },
  close() { this.el.classList.remove('active'); document.body.style.overflow = ''; },

  _render() {
    const d = DATA[this.ch]; if (!d) return;
    this.title.textContent = d.title;
    this._buildChap(); this._buildThumbs(d.pages); this._go(0);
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
document.querySelectorAll('[data-manga-open]').forEach(el => el.addEventListener('click', () => MR.open(el.dataset.mangaOpen)));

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

