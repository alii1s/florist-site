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
  const CATS = { spread: 'Раскидистые букеты', round: 'Круглые букеты', comp: 'Композиции', basket: 'Корзины' };
  const RAW = {
    p01: ['round', 'soft', 'Круглый букет в крафт-бумаге в розовых тонах'],
    p03: ['basket', 'bright', 'Корзинка с оранжево-розовыми цветами и лентой'],
    p04: ['comp', 'soft deep', 'Композиция из розовых пионов в белом кашпо'],
    p05: ['spread', 'white', 'Воздушный белый букет с голубой лентой'],
    p06: ['round', 'bright deep', 'Круглый букет с голубыми гортензиями и розами'],
    p07: ['spread', 'bright', 'Яркий букет с красными пионами в прозрачной упаковке'],
    p08: ['basket', 'soft', 'Корзина с розовыми тюльпанами'],
    p09: ['basket', 'white soft', 'Большая корзина с кремово-розовыми розами'],
    p10: ['basket', 'deep', 'Корзина с сиренью и лентой'],
    p12: ['spread', 'deep', 'Букет с сиренью, ранункулюсами и розами'],
    p13: ['spread', 'bright', 'Весенний букет в жёлто-сиреневых тонах'],
    p14: ['spread', 'white soft', 'Нежный букет с тюльпанами в белой упаковке'],
    p15: ['spread', 'bright', 'Букет с оранжевыми розами и свисающим амарантом'],
    p16: ['spread', 'white', 'Букет из кремовых роз и гербер в тёплых тонах'],
    p17: ['spread', 'soft', 'Нежный розово-персиковый букет в белой упаковке'],
    p18: ['round', 'soft', 'Букет из ранункулюсов в розовой и чёрной упаковке'],
    p19: ['spread', 'soft', 'Лёгкий букет с пионовидными розами и эустомой'],
    p20: ['spread', 'deep bright', 'Контрастный букет с дельфиниумом и фритиллярией'],
    p21: ['round', 'bright deep', 'Букет из георгинов в крафт-бумаге'],
    p22: ['round', 'bright', 'Плотный букет из оранжевых кустовых хризантем'],
    p23: ['round', 'bright', 'Круглый букет из коралловых садовых роз'],
    p24: ['spread', 'soft', 'Нежный букет с розами и маттиолой'],
    p25: ['round', 'soft', 'Круглый розовый букет с гвоздиками и эвкалиптом'],
    p26: ['spread', 'bright', 'Букет с герберами в бирюзовой упаковке'],
    p27: ['spread', 'white soft', 'Букет с белыми пионами и розами'],
    p28: ['comp', 'soft deep', 'Композиция с лилиями и гортензией'],
    p29: ['spread', 'soft', 'Воздушный букет из розовых роз'],
    p30: ['basket', 'bright', 'Корзина с оранжевыми и розовыми цветами'],
    p31: ['comp', 'soft white', 'Коробка с нежными розами и эвкалиптом'],
    p32: ['basket', 'soft', 'Корзина с тюльпанами и эвкалиптом'],
    p33: ['comp', 'bright', 'Красные розы в шляпной коробке'],
    p34: ['basket', 'white', 'Весенняя корзина с нарциссами и цветущей веткой']
  };
  const ORDER = ['p23', 'p07', 'p12', 'p09', 'p06', 'p15', 'p03', 'p21', 'p27', 'p33', 'p19', 'p10', 'p17', 'p31', 'p22', 'p13',
    'p05', 'p29', 'p18', 'p30', 'p20', 'p25', 'p34', 'p01', 'p28', 'p24', 'p16', 'p08', 'p14', 'p04', 'p32', 'p26'];
  const WORKS = ORDER.map((id) => {
    const [cat, tags, alt] = RAW[id];
    return { id, cat, tags: tags.split(' '), alt, src: `img/${id}.webp` };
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
    const maxAmbient = () => (W < 700 ? 8 : 18);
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
      if (list.length || heroVisible) requestAnimationFrame(frame); else running = false;
    }
    function start() { if (!running && !reduce && !document.hidden) { running = true; requestAnimationFrame(frame); } }
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; if (heroVisible) start(); }, { threshold: 0.15 }).observe(hero);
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
  const counted = new WeakSet();
  function countUp(stats) {
    $$('[data-count]', stats).forEach((el) => {
      if (counted.has(el)) return;
      counted.add(el);
      const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
      if (reduce) return;
      const t0 = performance.now(), dur = 1400;
      (function tick(t) {
        const k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
        el.textContent = (to * e).toFixed(dec).replace('.', ',');
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }
  const revealEls = $$('[data-reveal]');
  const show = (el) => { el.classList.add('is-visible'); if (el.classList.contains('stats')) countUp(el); };
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach(show);
  }

  /* ============================================================
     Прокрутка: прогресс, шахматка, параллакс, манифест, цвет навигации
     ============================================================ */
  const progress = $('#progress');
  const checkerTrack = $('#checkerTrack'), checkerBox = $('.checkerboard');
  const aboutParallax = $('#aboutParallax'), aboutImg = $('img', aboutParallax);
  const heroImg = $('#heroImg');
  const manifesto = $('#manifesto');
  manifesto.innerHTML = manifesto.textContent.trim().split(/\s+/).map((w) => `<span class="mw">${w}</span>`).join(' ');
  const mw = $$('.mw', manifesto);
  const timeline = $('#timeline');
  const darkRooms = $$('.dark').filter((el) => !el.classList.contains('menu'));
  let ticking = false;

  function onScroll() {
    const y = scrollY, vh = innerHeight;
    progress.style.transform = `scaleX(${clamp(y / (root.scrollHeight - vh), 0, 1)})`;

    // навигация тёмная поверх кремовых комнат
    const probe = 30;
    const overDark = darkRooms.some((el) => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
    root.classList.toggle('nav-light', !overDark);

    // манифест: слова загораются по мере чтения
    const mr = manifesto.getBoundingClientRect();
    const mp = clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.3), 0, 1);
    const lit = Math.round(mp * mw.length);
    mw.forEach((w, i) => w.classList.toggle('lit', reduce || i < lit));

    // линия опыта прорисовывается
    const tr = timeline.getBoundingClientRect();
    timeline.style.setProperty('--p', reduce ? 1 : clamp((vh * 0.8 - tr.top) / tr.height, 0, 1).toFixed(3));

    if (!reduce) {
      const rect = checkerBox.getBoundingClientRect();
      const p = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      checkerTrack.style.transform = `translate3d(${(p * 48).toFixed(2)}px, 0, 0)`;

      if (innerWidth > 700) {
        const ar = aboutParallax.getBoundingClientRect();
        if (ar.top < vh && ar.bottom > 0) aboutImg.style.setProperty('--py', `${clamp((ar.top + ar.height / 2 - vh / 2) * -0.06, -38, 38).toFixed(1)}px`);
      }
      if (y < hero.offsetHeight) heroImg.style.setProperty('--py', `${(y * 0.25).toFixed(1)}px`);
    }
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ============================================================
     Курсор
     ============================================================ */
  if (finePointer && !reduce) {
    root.classList.add('has-cursor');
    const cur = $('#cursor'), label = $('.cursor-label', cur);
    let tx = 0, ty = 0, cx = 0, cy = 0, shown = false;
    addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; cx = tx; cy = ty; cur.classList.add('is-on'); }
    }, { passive: true });
    document.addEventListener('mouseleave', () => { shown = false; cur.classList.remove('is-on'); });
    (function loop() {
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', (e) => {
      const big = e.target.closest('[data-cursor]');
      const lnk = e.target.closest('a, button');
      cur.classList.toggle('is-view', !!big);
      cur.classList.toggle('is-link', !big && !!lnk);
      if (big) label.textContent = big.dataset.cursor;
    });
  }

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
      lbTg.href = tgLink(`Здравствуйте, Алиса! Хочу букет как этот: «${w.alt}».`);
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
  const visibleCards = () => cards.filter((c) => !c.classList.contains('is-dimmed'));
  cards.forEach((card) => card.addEventListener('click', () => {
    const list = visibleCards().map((c) => byId(c.dataset.id));
    openLightbox(list, Math.max(0, list.findIndex((w) => w.id === card.dataset.id)));
  }));
  $('[data-open="p23"]').addEventListener('click', () => openLightbox([byId('p23')], 0));

  const galleryStatus = $('#galleryStatus'), galleryReset = $('#galleryReset');
  function filterGallery(cat) {
    cards.forEach((c) => c.classList.toggle('is-dimmed', !!cat && RAW[c.dataset.id][0] !== cat));
    galleryStatus.textContent = cat ? CATS[cat].toLowerCase() : '';
    $('#galleryFilter').hidden = !cat;
  }
  galleryReset.addEventListener('click', () => { filterGallery(null); tiles.forEach((t) => t.classList.remove('is-active')); });

  /* ---- все работы ---- */
  const archive = $('#archive'), grid = $('#archiveGrid'), filtersEl = $('#archiveFilters'), archiveCount = $('#archiveCount');
  let archiveCat = 'all', built = false;
  // не квадратные фото: пропорции для плитки архива
  const SHAPE = { p07: [0.7, 1], p03: [1.5, 1], p05: [1.5, 1], p08: [1.5, 1], p10: [1.5, 1] };
  function buildArchive() {
    if (built) return;
    built = true;
    const counts = WORKS.reduce((a, w) => { a[w.cat] = (a[w.cat] || 0) + 1; return a; }, {});
    filtersEl.innerHTML = [['all', 'Все', WORKS.length], ...Object.entries(CATS).map(([k, v]) => [k, v, counts[k]])]
      .map(([k, v, n]) => `<button type="button" class="archive-filter${k === 'all' ? ' is-active' : ''}" role="tab" aria-selected="${k === 'all'}" data-cat="${k}">${v}<sup>${n}</sup></button>`).join('');
    grid.innerHTML = WORKS.map((w) => `<button type="button" class="archive-item" data-id="${w.id}" data-cursor="Смотреть">
      <span class="frame"><img src="${w.src}" alt="${w.alt}" width="${(SHAPE[w.id] || [1, 1])[0] * 600}" height="${(SHAPE[w.id] || [1, 1])[1] * 600}" loading="lazy"></span></button>`).join('');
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
  $$('[data-open-archive]').forEach((b) => b.addEventListener('click', () => openArchive(tiles.find((t) => t.classList.contains('is-active'))?.dataset.cat || 'all')));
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

  /* ============================================================
     Подбор букета
     ============================================================ */
  const tiles = $$('.filter-tile');
  // в плитках при наведении выглядывают две работы этого формата
  tiles.forEach((t) => {
    const fill = document.createElement('span'); fill.className = 'fill'; t.prepend(fill);
    WORKS.filter((w) => w.cat === t.dataset.cat).slice(0, 2).forEach((w) => {
      const img = document.createElement('img');
      img.className = 'peek'; img.src = w.src; img.alt = ''; img.loading = 'lazy';
      t.append(img);
    });
  });

  const STEPS = {
    occasion: { q: 'Какой у вас <em>повод</em>?', opts: ['День рождения', 'Свидание', 'Благодарность', 'Свадьба', 'Просто так'] },
    format: { q: 'Какой <em>формат</em> ближе?', opts: [['Раскидистый букет', 'spread'], ['Круглый букет', 'round'], ['Композиция', 'comp'], ['Корзина', 'basket'], ['Удивите меня', 'any']] },
    mood: { q: 'Какое <em>настроение</em> у букета?', opts: [['Нежное', 'soft'], ['Яркое', 'bright'], ['Светлое и воздушное', 'white'], ['Глубокое и насыщенное', 'deep']] },
    budget: { q: 'На какой <em>бюджет</em> ориентируемся?', opts: ['до 3 000 ₽', '3 000–6 000 ₽', 'от 6 000 ₽', 'Обсудим'] }
  };
  const drawer = $('#pickerDrawer'), content = $('#pickerContent'), meta = $('#pickerStepMeta'), bar = $('#pickerBar'), back = $('#pickerBack');
  let flow = [], step = 0, answers = {};
  const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

  function startPicker(cat) {
    answers = {};
    if (cat) { answers.format = { label: CATS[cat], val: cat }; flow = ['occasion', 'mood', 'budget']; }
    else flow = ['occasion', 'format', 'mood', 'budget'];
    step = 0;
    drawer.classList.add('is-open');
    renderPicker();
    if (!reduce) drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function renderPicker() {
    back.hidden = step === 0 || step >= flow.length;
    bar.style.setProperty('--p', (Math.min(step, flow.length) / flow.length).toFixed(3));
    if (step < flow.length) {
      const key = flow[step], s = STEPS[key];
      meta.textContent = `Шаг ${step + 1} из ${flow.length}` + (answers.format && key !== 'format' ? ` · ${answers.format.label}` : '');
      content.innerHTML = `<div class="picker-question">${s.q}</div><div class="picker-options"></div>`;
      const box = $('.picker-options', content);
      s.opts.forEach((o, i) => {
        const [label, val] = Array.isArray(o) ? o : [o, o];
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'picker-opt'; b.textContent = label; b.style.setProperty('--i', i);
        if (answers[key] && answers[key].val === val) b.classList.add('is-picked');
        b.addEventListener('click', () => {
          b.classList.add('is-picked');
          answers[key] = { label, val };
          if (key === 'format' && val !== 'any') { filterGallery(val); tiles.forEach((t) => t.classList.toggle('is-active', t.dataset.cat === val)); }
          setTimeout(() => { step++; renderPicker(); }, reduce ? 0 : 260);
        });
        box.append(b);
      });
      return;
    }
    // результат
    const { occasion: occ, format: fmt, mood, budget: bud } = answers;
    const fits = (w) => fmt.val === 'any' || w.cat === fmt.val;
    let pool = shuffle(WORKS.filter((w) => fits(w) && w.tags.includes(mood.val)));
    if (pool.length < 3) pool = pool.concat(shuffle(WORKS.filter((w) => fits(w) && !pool.includes(w))));
    if (pool.length < 3) pool = pool.concat(shuffle(WORKS.filter((w) => w.tags.includes(mood.val) && !pool.includes(w))));
    const picks = pool.slice(0, 3);
    const msg = `Здравствуйте, Алиса! Хочу заказать букет. Повод: ${occ.label}. Формат: ${fmt.label.toLowerCase()}. Настроение: ${mood.label.toLowerCase()}. Бюджет: ${bud.label}.`;
    meta.textContent = 'Подборка готова';
    content.innerHTML = `<div class="picker-question">Вот что я бы <em>предложила</em></div>
      <div class="picker-result-grid">${picks.map((w, i) => `<button type="button" class="picker-result-card" style="--i:${i}" data-i="${i}" data-cursor="Смотреть"><span class="frame"><img src="${w.src}" alt="${w.alt}"></span></button>`).join('')}</div>
      <p class="picker-summary">Повод: <b>${occ.label}</b> · формат: <b>${fmt.label.toLowerCase()}</b> · настроение: <b>${mood.label.toLowerCase()}</b> · бюджет: <b>${bud.label}</b>. Это ориентиры из моих работ — состав, оттенки и размер уточним под вас.</p>
      <div class="picker-actions"><a class="btn-cream" target="_blank" rel="noopener" href="${tgLink(msg)}">Обсудить в Telegram</a><button type="button" class="btn-outline-cream" id="pickerAgain">Подобрать заново</button></div>`;
    $$('.picker-result-card', content).forEach((b) => b.addEventListener('click', () => openLightbox(picks, +b.dataset.i)));
    $('#pickerAgain').addEventListener('click', () => startPicker(fmt.val !== 'any' && flow.length === 3 ? fmt.val : null));
    const r = drawer.getBoundingClientRect();
    Petals.burst(r.left + r.width / 2, clamp(r.top + 120, 80, innerHeight - 80), 30);
  }
  tiles.forEach((tile) => tile.addEventListener('click', () => {
    tiles.forEach((t) => t.classList.toggle('is-active', t === tile));
    filterGallery(tile.dataset.cat);
    startPicker(tile.dataset.cat);
  }));
  $('#pickerAny').addEventListener('click', () => { tiles.forEach((t) => t.classList.remove('is-active')); filterGallery(null); startPicker(null); });
  back.addEventListener('click', () => { if (step > 0) { step--; renderPicker(); } });
  $('#pickerClose').addEventListener('click', () => { drawer.classList.remove('is-open'); });

  /* ============================================================
     Цветочный квиз
     ============================================================ */
  const QUIZ = [
    { q: 'Какой срезанный цветок продолжает расти прямо в вазе?', o: ['Роза', 'Хризантема', 'Тюльпан', 'Гвоздика'], a: 2, why: 'Стебли тюльпанов в вазе вытягиваются ещё на несколько сантиметров и изгибаются к свету — поэтому букет из тюльпанов «гуляет» уже на следующий день.' },
    { q: 'Почему свежесрезанные нарциссы не ставят сразу в общую вазу с другими цветами?', o: ['Они быстро выпивают всю воду', 'Их сок выделяет слизь, которая вредит соседним цветам', 'Они слишком сильно пахнут', 'Они окрашивают воду'], a: 1, why: 'Нарциссы выделяют слизистый сок, из-за которого другие цветы вянут быстрее. Их сначала выдерживают отдельно несколько часов и потом не подрезают повторно.' },
    { q: 'Эустома и лизиантус — как они связаны?', o: ['Это одно и то же растение', 'Это разные виды роз', 'Лизиантус — это сухоцвет из эустомы', 'Это два разных растения'], a: 0, why: 'Это одно растение с двумя названиями. Его ещё называют японской или ирландской розой — за похожие на розу бутоны.' },
    { q: 'Откуда родом георгины?', o: ['Из Нидерландов', 'Из Японии', 'Из Мексики', 'Из Англии'], a: 2, why: 'Георгины пришли из Мексики — там это национальный цветок. В Европу их привезли только в конце XVIII века.' },
    { q: 'Как оживить поникшую гортензию в букете?', o: ['Посыпать стебли сахаром', 'Целиком погрузить соцветие в прохладную воду на пару часов', 'Поставить в горячую воду', 'Сбрызнуть лаком для волос'], a: 1, why: 'Гортензия пьёт воду не только стеблем, но и лепестками. Если её «искупать», соцветие часто снова становится упругим.' }
  ];
  const quizTrigger = $('#quizTrigger'), quizPanel = $('#quizPanel'), quizBody = $('#quizBody'), quizStep = $('#quizStep'), quizBar = $('#quizBar');
  let qi = 0, score = 0;
  function renderQuiz() {
    quizBar.style.setProperty('--p', (qi / QUIZ.length).toFixed(3));
    if (qi >= QUIZ.length) {
      const msgs = ['Есть куда расти — загляните к флористу :)', 'Неплохо для начала!', 'Уже кое-что знаете о цветах.', 'Отлично, вам почти можно в цветочный.', 'Хорошо разбираетесь в цветах!', 'Безупречно! Вы настоящий знаток.'];
      quizStep.textContent = 'Результат';
      quizBody.innerHTML = `<div class="quiz-score">${score}<small>/${QUIZ.length}</small></div>
        <p class="quiz-result-text">${msgs[score]}</p>
        <div class="picker-actions"><a class="btn-burgundy" target="_blank" rel="noopener" href="${TG}">Заказать букет</a><button type="button" class="btn-outline-ink" id="quizAgain">Пройти ещё раз</button></div>`;
      $('#quizAgain').addEventListener('click', () => { qi = 0; score = 0; renderQuiz(); });
      if (score >= 4) { const r = quizPanel.getBoundingClientRect(); Petals.burst(r.left + r.width / 2, clamp(r.top + 100, 80, innerHeight - 80), 40); }
      return;
    }
    const q = QUIZ[qi];
    quizStep.textContent = `Вопрос ${qi + 1} из ${QUIZ.length}`;
    quizBody.innerHTML = `<div class="quiz-q-text">${q.q}</div>
      <div class="quiz-answers">${q.o.map((t, i) => `<button type="button" class="quiz-ans-btn" style="--i:${i}" data-i="${i}">${t}</button>`).join('')}</div>
      <div class="quiz-foot"><p class="quiz-why"></p></div>`;
    $$('.quiz-ans-btn', quizBody).forEach((b) => b.addEventListener('click', () => {
      const ok = +b.dataset.i === q.a;
      if (ok) score++;
      $$('.quiz-ans-btn', quizBody).forEach((x) => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('is-correct'); });
      if (!ok) b.classList.add('is-wrong');
      quizBar.style.setProperty('--p', ((qi + 1) / QUIZ.length).toFixed(3));
      $('.quiz-why', quizBody).textContent = (ok ? 'Верно! ' : 'Не совсем. ') + q.why;
      const next = document.createElement('button');
      next.type = 'button'; next.className = 'btn-burgundy';
      next.textContent = qi === QUIZ.length - 1 ? 'Узнать результат' : 'Следующий вопрос';
      next.addEventListener('click', () => { qi++; renderQuiz(); });
      $('.quiz-foot', quizBody).append(next);
      next.focus({ preventScroll: true });
    }));
  }
  function setQuiz(open) {
    quizPanel.classList.toggle('is-open', open);
    quizTrigger.setAttribute('aria-expanded', String(open));
    if (open) { qi = 0; score = 0; renderQuiz(); }
  }
  quizTrigger.addEventListener('click', () => setQuiz(!quizPanel.classList.contains('is-open')));
  $('#quizClose').addEventListener('click', () => setQuiz(false));
})();
