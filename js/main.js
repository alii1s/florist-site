/* Алиса Дмитриева — флорист. Поведение сайта. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const TG = 'https://t.me/iamalllice';
  const PHONE = '+7 911 472-88-85';
  const tgLink = (text) => `${TG}?text=${encodeURIComponent(text)}`;

  /* ============================================================
     Работы
     ============================================================ */
  const CATS = { spread: 'Раскидистые букеты', round: 'Круглые букеты', comp: 'Композиции', basket: 'Корзины', wreath: 'Венки' };
  const RAW = {
    p01: ['round', 'Круглый букет в крафт-бумаге в розовых тонах'],
    p04: ['comp', 'Композиция из розовых пионов в белом кашпо'],
    p08: ['basket', 'Корзина с розовыми тюльпанами'],
    p12: ['spread', 'Букет с сиренью, ранункулюсами и розами'],
    p13: ['spread', 'Весенний букет в жёлто-сиреневых тонах'],
    p14: ['spread', 'Нежный букет с тюльпанами в белой упаковке'],
    p15: ['spread', 'Букет с оранжевыми розами и свисающим амарантом'],
    p16: ['spread', 'Букет из кремовых роз и гербер в тёплых тонах'],
    p17: ['spread', 'Нежный розово-персиковый букет в белой упаковке'],
    p18: ['round', 'Букет из ранункулюсов в розовой и чёрной упаковке'],
    p19: ['spread', 'Лёгкий букет с пионовидными розами и эустомой'],
    p20: ['spread', 'Контрастный букет с дельфиниумом и фритиллярией'],
    p21: ['round', 'Букет из георгинов в крафт-бумаге'],
    p22: ['round', 'Плотный букет из оранжевых кустовых хризантем'],
    p23: ['round', 'Круглый букет из коралловых садовых роз'],
    p24: ['spread', 'Нежный букет с розами и маттиолой'],
    p25: ['round', 'Круглый розовый букет с гвоздиками и эвкалиптом'],
    p26: ['spread', 'Букет с герберами в бирюзовой упаковке'],
    p27: ['spread', 'Букет с белыми пионами и розами'],
    p28: ['comp', 'Композиция с лилиями и гортензией'],
    p29: ['spread', 'Воздушный букет из розовых роз'],
    p30: ['basket', 'Корзина с оранжевыми и розовыми цветами'],
    p31: ['comp', 'Коробка с нежными розами и эвкалиптом'],
    p32: ['basket', 'Корзина с тюльпанами и эвкалиптом'],
    p33: ['comp', 'Красные розы в шляпной коробке'],
    p34: ['basket', 'Весенняя корзина с нарциссами и цветущей веткой'],
    p35: ['comp', 'Осенняя композиция с тыквами и физалисом'],
    p36: ['spread', 'Букет с гортензией и лотосом в бордовой упаковке'],
    p37: ['spread', 'Букет с розовыми и красными розами и тёмными ягодами'],
    p38: ['spread', 'Букет с бордовыми хризантемами в газетной упаковке'],
    p39: ['round', 'Два букета с гортензией и клематисом в розовой упаковке'],
    p40: ['spread', 'Осенний букет с красными розами и оранжевыми георгинами'],
    p41: ['spread', 'Букет с кремово-оранжевыми розами и тёмной листвой'],
    p42: ['round', 'Зелёный букет с гортензией и овечками из гвоздик'],
    p43: ['spread', 'Осенний букет с персиковыми розами и бордовыми хризантемами'],
    p44: ['spread', 'Зимний букет с елью, красными тюльпанами и ягодами'],
    p45: ['basket', 'Белая корзина с ярко-розовыми цветами'],
    p46: ['round', 'Букет с коралловыми розами и белыми хризантемами'],
    p47: ['comp', 'Новогодняя композиция с хвоей и красными ягодами'],
    p48: ['wreath', 'Венок из хвои с яркими лентами'],
    p49: ['wreath', 'Новогодний венок с хлопком и шарами'],
    p50: ['spread', 'Букет с фиолетовым аллиумом и дельфиниумом в чёрной упаковке'],
    p51: ['wreath', 'Венок из хвои с серебром и атласными лентами'],
    p52: ['comp', 'Зимняя композиция с хлопком в белой коробке'],
    p53: ['comp', 'Новогодняя композиция с елью и красными ягодами'],
    p54: ['wreath', 'Венок из гипсофилы и хвои с зелёной лентой'],
    p55: ['basket', 'Корзина с жёлтой мимозой'],
    p56: ['basket', 'Плетёная корзина с оранжевыми георгинами'],
    p57: ['basket', 'Корзина с гладиолусами и оранжевыми георгинами'],
    p58: ['comp', 'Букеты и цветы в шляпных коробках на витрине'],
    p59: ['spread', 'Букет с розовыми розами, георгинами и ромашкой'],
    p60: ['spread', 'Воздушный букет с нерине и нежными розами'],
    p61: ['basket', 'Корзина с красными розами и антуриумами'],
    p62: ['round', 'Букет с подсолнухами, георгинами и красными розами'],
    p63: ['spread', 'Букет с красными розами и жёлтыми хризантемами']
  };
  const ORDER = ['p62', 'p37', 'p56', 'p59', 'p47', 'p23', 'p50', 'p01', 'p61', 'p12', 'p40', 'p45', 'p21', 'p60', 'p49', 'p04',
    'p43', 'p17', 'p63', 'p19', 'p57', 'p27', 'p36', 'p33', 'p51', 'p46', 'p20', 'p31', 'p38', 'p54', 'p15', 'p08',
    'p41', 'p24', 'p52', 'p39', 'p22', 'p58', 'p29', 'p44', 'p30', 'p18', 'p35', 'p25', 'p13', 'p55', 'p28', 'p48',
    'p16', 'p34', 'p42', 'p14', 'p53', 'p32', 'p26'];
  const WORKS = ORDER.map((id) => {
    const [cat, alt] = RAW[id];
    return { id, cat, alt, src: `img/${id}.webp` };
  });
  const byId = (id) => WORKS.find((w) => w.id === id);

  /* ============================================================
     Тост, телефон, год, печать
     ============================================================ */
  const toast = $('#toast');
  let toastT;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-on'), 2200);
  }
  async function copyPhone() {
    try { await navigator.clipboard.writeText(PHONE); }
    catch {
      const t = document.createElement('textarea'); t.value = PHONE; document.body.append(t);
      t.select(); document.execCommand('copy'); t.remove();
    }
    say('Номер скопирован');
  }
  $('#copyPhone').addEventListener('click', copyPhone);
  $('#phoneLink').addEventListener('click', (e) => {
    if (!finePointer) return; // на телефоне — обычный звонок
    e.preventDefault(); copyPhone();
  });
  $('#year').textContent = new Date().getFullYear();
  $('#printBtn').addEventListener('click', () => window.print());
  $('#toTop').addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ============================================================
     Лепестки: падают над первым экраном, взрываются по поводу
     ============================================================ */
  const hero = $('#top');
  const Petals = (() => {
    const cv = $('#petals'), ctx = cv.getContext('2d');
    const colors = ['#e7a3b4', '#f2c9d3', '#fffdf0', '#d98aa6', '#f7dde2', '#c96f86'];
    let W = 0, H = 0, list = [], running = false, heroVisible = true, mx = -999, my = -999;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener('resize', resize);
    addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const maxAmbient = () => (W < 700 || !finePointer ? 0 : 14);
    const make = (x, y, burst) => ({
      x, y, s: 6 + Math.random() * 9,
      vx: burst ? (Math.random() - 0.5) * 11 : (Math.random() - 0.3) * 0.5,
      vy: burst ? -3 - Math.random() * 8 : 0.5 + Math.random() * 0.8,
      r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05,
      ph: Math.random() * 6.28, fl: Math.random() * 6.28,
      col: colors[(Math.random() * colors.length) | 0], burst, age: 0
    });
    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.scale(1, Math.abs(Math.cos(p.fl)) * 0.75 + 0.25);
      ctx.globalAlpha = p.burst ? clamp(1 - p.age / 150, 0, 1) : 0.9;
      ctx.fillStyle = p.col;
      const s = p.s;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.8, s * 0.75, 0, s);
      ctx.bezierCurveTo(-s * 0.8, s * 0.75, -s * 0.95, -s * 0.55, 0, -s);
      ctx.fill();
      ctx.restore();
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      if (heroVisible && list.filter((p) => !p.burst).length < maxAmbient() && Math.random() < 0.05) list.push(make(Math.random() * W, -20, false));
      list = list.filter((p) => {
        p.age++;
        if (p.burst) { p.vy += 0.18; p.vx *= 0.985; p.vy *= 0.99; }
        else { p.ph += 0.018; p.vx += Math.sin(p.ph) * 0.012; p.vx *= 0.99; }
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 16000 && d2 > 1) { const f = (1 - d2 / 16000) * 3.2, d = Math.sqrt(d2); p.vx += (dx / d) * f; p.vy += (dy / d) * f * 0.5; }
        p.x += p.vx; p.y += p.vy; p.r += p.vr; p.fl += 0.03;
        if (!p.burst && p.vy > 1.4) p.vy *= 0.97;
        draw(p);
        return p.y < H + 30 && p.x > -60 && p.x < W + 60 && !(p.burst && p.age > 150);
      });
      if (list.length || (heroVisible && maxAmbient())) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, W, H); }
    }
    function start() { if (!running && !reduce && !document.hidden) { running = true; requestAnimationFrame(frame); } }
    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      if (heroVisible) start(); else list = list.filter((p) => p.burst);
    }, { threshold: 0.15 }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
    return {
      start,
      burst(x, y, n = 28) { if (reduce) return; for (let i = 0; i < n; i++) list.push(make(x, y, true)); start(); }
    };
  })();
  hero.addEventListener('click', (e) => { if (!e.target.closest('a, button')) Petals.burst(e.clientX, e.clientY, 24); });

  /* ============================================================
     Прелоадер и первый экран
     ============================================================ */
  const loader = $('#loader');
  let introDone = false;
  function intro() {
    if (introDone) return;
    introDone = true;
    loader.classList.add('is-done');
    document.body.classList.remove('is-locked');
    setTimeout(() => {
      hero.classList.add('is-loaded');
      root.classList.add('is-ready');
      Petals.start();
      setTimeout(() => hero.classList.add('is-settled'), 1700);
    }, reduce ? 0 : 380);
    setTimeout(() => loader.remove(), 1300);
  }
  document.body.classList.add('is-locked');
  const minWait = new Promise((r) => setTimeout(r, reduce ? 0 : 1500));
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r)));
  Promise.all([minWait, loaded]).then(intro);
  setTimeout(intro, 4500);

  /* ============================================================
     Появление при прокрутке
     ============================================================ */
  const revealEls = $$('[data-reveal]');
  const show = (el) => {
    const pending = $$('img', el).filter((i) => !i.complete);
    const go = () => el.classList.add('is-visible');
    if (!pending.length) return go();
    pending.forEach((i) => { i.loading = 'eager'; });
    let done = false; const once = () => { if (!done) { done = true; go(); } };
    Promise.all(pending.map((i) => new Promise((res) => { i.addEventListener('load', res, { once: true }); i.addEventListener('error', res, { once: true }); }))).then(once);
    setTimeout(once, 2500);
  };
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach(show);
  }

  /* ============================================================
     Прокрутка: прогресс, шахматка, параллакс, цвет навигации
     ============================================================ */
  const progress = $('#progress');
  const checkerTrack = $('#checkerTrack'), checkerBox = $('.checkerboard');
  const aboutParallax = $('#aboutParallax'), aboutImg = $('img', aboutParallax);
  const heroImg = $('#heroImg');
  const timeline = $('#timeline');
  const darkRooms = $$('.dark').filter((el) => !el.classList.contains('menu'));
  let ticking = false;

  function onScroll() {
    ticking = false;
    const y = scrollY, vh = innerHeight, wide = innerWidth > 700;
    // сначала все замеры…
    const maxScroll = root.scrollHeight - vh;
    const overDark = darkRooms.some((el) => { const r = el.getBoundingClientRect(); return r.top <= 30 && r.bottom >= 30; });
    const tr = timeline.getBoundingClientRect();
    const cr = checkerBox.getBoundingClientRect();
    const ar = wide ? aboutParallax.getBoundingClientRect() : null;
    const heroH = hero.offsetHeight;
    // …потом все записи
    progress.style.transform = `scaleX(${clamp(y / maxScroll, 0, 1)})`;
    root.classList.toggle('nav-light', !overDark);
    if (tr.bottom > -vh && tr.top < vh * 2) timeline.style.setProperty('--p', reduce ? 1 : clamp((vh * 0.8 - tr.top) / tr.height, 0, 1).toFixed(3));
    if (reduce) return;
    if (cr.bottom > 0 && cr.top < vh) checkerTrack.style.transform = `translate3d(${(clamp((vh - cr.top) / (vh + cr.height), 0, 1) * 48).toFixed(2)}px, 0, 0)`;
    if (ar && ar.top < vh && ar.bottom > 0) aboutImg.style.transform = `scale(1.06) translate3d(0, ${clamp((ar.top + ar.height / 2 - vh / 2) * -0.06, -38, 38).toFixed(1)}px, 0)`;
    if (wide && y < heroH) heroImg.style.setProperty('--py', `${(y * 0.25).toFixed(1)}px`);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  /* ============================================================
     Слои поверх страницы: меню, архив, лайтбокс
     ============================================================ */
  const layers = [];
  function lock() {
    document.body.classList.toggle('is-locked', layers.length > 0);
    root.classList.toggle('layer-open', layers.some((l) => l !== 'menu'));
  }

  const menu = $('#menu'), menuBtn = $('#menuBtn'), mark = $('#mark');
  function setMenu(open) {
    if (open === menu.classList.contains('is-open')) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.classList.toggle('is-open', open);
    mark.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) layers.push('menu'); else layers.splice(layers.indexOf('menu'), 1);
    lock();
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('.menu-link, .menu-foot a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  mark.addEventListener('click', () => setMenu(false));

  /* ---- лайтбокс ---- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount'), lbTg = $('#lbTg');
  let lbList = [], lbIdx = 0;
  function lbRender(i, instant) {
    lbIdx = (i + lbList.length) % lbList.length;
    const w = lbList[lbIdx];
    const apply = () => {
      lbImg.src = w.src; lbImg.alt = w.alt;
      lbCount.textContent = lbList.length > 1 ? `${String(lbIdx + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}` : '';
      lbTg.href = tgLink(`Здравствуйте, Алиса! Хочу заказать такое: «${w.alt}».`);
      requestAnimationFrame(() => lbImg.classList.remove('is-swapping'));
    };
    if (instant || reduce) { apply(); return; }
    lbImg.classList.add('is-swapping');
    setTimeout(apply, 260);
  }
  function openLightbox(list, i) {
    lbList = list; lbRender(i, true);
    $$('.lb-nav', lb).forEach((b) => { b.hidden = list.length < 2; });
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    layers.push('lb'); lock();
    $('#lbClose').focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    layers.splice(layers.indexOf('lb'), 1); lock();
  }
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => lbRender(lbIdx - 1));
  $('#lbNext').addEventListener('click', () => lbRender(lbIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox-img-wrap')) closeLightbox(); });
  let sx = 0;
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && lbList.length > 1) lbRender(lbIdx + (dx < 0 ? 1 : -1)); }, { passive: true });

  /* ---- галерея на странице ---- */
  const cards = $$('.gallery-card');
  cards.forEach((card) => card.addEventListener('click', () => {
    const list = cards.map((c) => byId(c.dataset.id));
    openLightbox(list, Math.max(0, list.findIndex((w) => w.id === card.dataset.id)));
  }));
  const workPhoto = $('.work-photo-wrap');
  workPhoto.addEventListener('click', () => openLightbox([byId(workPhoto.dataset.open)], 0));


  /* ---- все работы ---- */
  const archive = $('#archive'), grid = $('#archiveGrid'), filtersEl = $('#archiveFilters'), archiveCount = $('#archiveCount');
  let archiveCat = 'all', built = false;
  // пропорции для плитки архива: обычное фото 3:4, здесь — исключения
  const SQUARE = 'p12 p13 p14 p15 p16 p18 p19 p21 p22 p23 p24 p25 p26 p27 p28 p29 p30 p31 p32 p33 p34'.split(' ');
  const SHAPE = { p04: [1154, 1280], p50: [810, 1440] };
  const shape = (id) => SHAPE[id] || (SQUARE.includes(id) ? [600, 600] : [600, 800]);
  function buildArchive() {
    if (built) return;
    built = true;
    const counts = WORKS.reduce((a, w) => { a[w.cat] = (a[w.cat] || 0) + 1; return a; }, {});
    filtersEl.innerHTML = [['all', 'Все', WORKS.length], ...Object.entries(CATS).map(([k, v]) => [k, v, counts[k]])]
      .map(([k, v, n]) => `<button type="button" class="archive-filter${k === 'all' ? ' is-active' : ''}" role="tab" aria-selected="${k === 'all'}" data-cat="${k}">${v}<sup>${n}</sup></button>`).join('');
    grid.innerHTML = WORKS.map((w) => `<button type="button" class="archive-item" data-id="${w.id}" data-cursor="Смотреть">
      <span class="frame"><img src="${w.src}" alt="${w.alt}" width="${shape(w.id)[0]}" height="${shape(w.id)[1]}" loading="lazy"></span></button>`).join('');
    $$('.archive-filter', filtersEl).forEach((b) => b.addEventListener('click', () => setArchiveCat(b.dataset.cat)));
    $$('.archive-item', grid).forEach((b) => b.addEventListener('click', () => {
      const list = archiveList();
      openLightbox(list, list.findIndex((w) => w.id === b.dataset.id));
    }));
  }
  const archiveList = () => WORKS.filter((w) => archiveCat === 'all' || w.cat === archiveCat);
  function stagger(items) {
    items.forEach((el, i) => {
      el.classList.remove('is-in');
      if (reduce) { el.classList.add('is-in'); return; }
      setTimeout(() => el.classList.add('is-in'), 80 + Math.min(i, 12) * 55);
    });
  }
  function setArchiveCat(cat) {
    archiveCat = cat;
    $$('.archive-filter', filtersEl).forEach((b) => {
      const on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on));
    });
    const items = $$('.archive-item', grid);
    items.forEach((el) => el.classList.toggle('is-hidden', cat !== 'all' && RAW[el.dataset.id][0] !== cat));
    archiveCount.textContent = archiveList().length;
    stagger(items.filter((el) => !el.classList.contains('is-hidden')));
  }
  function openArchive(cat = 'all') {
    buildArchive();
    setMenu(false);
    archive.classList.add('is-open'); archive.setAttribute('aria-hidden', 'false');
    archive.scrollTop = 0;
    layers.push('archive'); lock();
    setArchiveCat(cat);
  }
  function closeArchive() {
    if (!archive.classList.contains('is-open')) return;
    archive.classList.remove('is-open'); archive.setAttribute('aria-hidden', 'true');
    layers.splice(layers.indexOf('archive'), 1); lock();
  }
  $$('[data-open-archive]').forEach((b) => b.addEventListener('click', () => openArchive()));
  $('#archiveClose').addEventListener('click', closeArchive);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb.classList.contains('is-open')) closeLightbox();
      else if (archive.classList.contains('is-open')) closeArchive();
      else setMenu(false);
    }
    if (lb.classList.contains('is-open') && lbList.length > 1) {
      if (e.key === 'ArrowRight') lbRender(lbIdx + 1);
      if (e.key === 'ArrowLeft') lbRender(lbIdx - 1);
    }
  });
})();
