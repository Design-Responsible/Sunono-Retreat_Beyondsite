// All interface motion for the site. Each block finds its own markup via
// data-* attributes, so sections can be swapped without touching this file.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)] as T[];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ── header: shade after scrolling, "more" menu, phone sheet ── */
const header = document.querySelector<HTMLElement>('[data-header]');
// nav pill takes a brand colour that contrasts with the section under the header
const TONES: Record<string, string> = { house: 'mint', plan: 'navy', gallery: 'navy', amenities: 'lilac', location: 'navy', guests: 'navy', know: 'blue', book: 'red' };
const toneSections = Object.keys(TONES).map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
const navLinks = $$<HTMLAnchorElement>('[data-for]');
const onScrollHeader = () => {
  header?.classList.toggle('scrolled', scrollY > 40);
  if (!header) return;
  const y = header.offsetHeight * 0.6;
  const cur = toneSections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  const tone = cur ? TONES[cur.id] : '';
  if (header.dataset.tone !== tone) { if (tone) header.dataset.tone = tone; else delete header.dataset.tone; }
  navLinks.forEach((a) => a.classList.toggle('on', !!cur && a.dataset.for === cur.id));
};

/* ── alternate nav: ?nav=section → one brand colour per section, contrasting with it ── */
if (header && new URLSearchParams(location.search).get('nav') === 'section') {
  header.classList.add('tone');
  const C = { navy: ['var(--navy)', '#fff'], red: ['var(--red)', '#fff'], mint: ['var(--mint)', 'var(--navy)'],
    lilac: ['var(--lilac)', 'var(--navy)'], blue: ['var(--pale-blue)', 'var(--navy)'] } as const;
  const tones: [string, keyof typeof C][] = [
    ['.hero', 'navy'], ['#house', 'red'], ['#plan', 'navy'], ['#gallery', 'red'], ['#amenities', 'mint'],
    ['#location', 'navy'], ['#guests', 'navy'], ['#events', 'red'], ['#know', 'lilac'], ['#book', 'red'], ['.closer', 'navy'], ['footer', 'blue'],
  ];
  const els = tones.map(([s, c]) => [document.querySelector<HTMLElement>(s), c] as const).filter(([e]) => e);
  const segs = $$<HTMLAnchorElement>('.seg', header);
  let last = '';
  const tone = () => {
    const y = 48; let cur = els[0];
    for (const pair of els) if (pair[0]!.getBoundingClientRect().top <= y) cur = pair;
    const id = cur[0]!.id, key = id + cur[1];
    if (key === last) return; last = key;
    const [bg, fg] = C[cur[1]];
    header.style.setProperty('--nav-bg', bg); header.style.setProperty('--nav-fg', fg);
    segs.forEach((a) => a.classList.toggle('on', !!id && a.getAttribute('href')!.endsWith('#' + id)));
  };
  addEventListener('scroll', tone, { passive: true }); tone();
}
addEventListener('scroll', onScrollHeader, { passive: true }); onScrollHeader();
$$('[data-more]').forEach((m) => {
  const b = m.querySelector('button')!;
  b.addEventListener('click', () => { const o = m.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', (e) => { if (!m.contains(e.target as Node)) { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
});
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
burger?.addEventListener('click', () => {
  const o = header!.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  document.body.style.overflow = o ? 'hidden' : '';
});
$$('[data-sheet] a').forEach((a) => a.addEventListener('click', () => { header!.classList.remove('menu-open'); document.body.style.overflow = ''; }));

/* ── scroll reveal ── */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal], [data-band]').forEach((el) => io.observe(el));

/* ── hero photo blinds ── */
$$('[data-blinds]').forEach((hero) => {
  const imgs = $$<HTMLImageElement>('img.ph', hero);
  const slatsEl = hero.querySelector<HTMLElement>('.slats')!;
  const bars = $$<HTMLElement>('[data-bar]', hero);
  const hold = +hero.dataset.hold!, dur = +hero.dataset.dur!, n = +hero.dataset.slats!;
  if (imgs.length < 2) return;
  let i = 0, timer = 0, visible = true;
  imgs.slice(1).forEach((im) => { im.loading = 'eager'; });
  const runBar = (k: number) => bars.forEach((b, j) => {
    b.style.transition = 'none'; b.style.transform = `scaleX(${j < k ? 1 : 0})`;
    if (j === k) requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transition = `transform ${hold + dur}ms linear`; b.style.transform = 'scaleX(1)'; }));
  });
  const next = () => {
    const nxt = (i + 1) % imgs.length;
    if (nxt === 0) runBar(-1);
    if (reduce) { imgs[i].classList.remove('is-on'); imgs[nxt].classList.add('is-on'); i = nxt; runBar(i); return schedule(); }
    slatsEl.innerHTML = '';
    // Each slat shows its own strip of one "object-fit: cover" image of the whole hero,
    // so the photo is never stretched, whatever the screen shape.
    const im = imgs[nxt], W = hero.clientWidth, H = hero.clientHeight;
    const ir = (im.naturalWidth || 16) / (im.naturalHeight || 9);
    const cw = W / H > ir ? W : H * ir, ch = W / H > ir ? W / ir : H;
    const ox = (W - cw) / 2, oy = (H - ch) * 0.6, sw = W / n;
    for (let s = 0; s < n; s++) {
      const sl = document.createElement('span');
      sl.style.backgroundImage = `url(${im.currentSrc || im.src})`;
      sl.style.backgroundSize = `${cw}px ${ch}px`;
      sl.style.backgroundPosition = `${ox - s * sw}px ${oy}px`;
      sl.style.transition = `transform ${dur * 0.55}ms cubic-bezier(.65,0,.35,1) ${(s / n) * dur * 0.45}ms`;
      slatsEl.appendChild(sl);
    }
    requestAnimationFrame(() => requestAnimationFrame(() => $$<HTMLElement>('span', slatsEl).forEach((sl) => (sl.style.transform = 'scaleY(1)'))));
    setTimeout(() => { imgs[i].classList.remove('is-on'); imgs[nxt].classList.add('is-on'); slatsEl.innerHTML = ''; i = nxt; }, dur + 40);
    runBar(nxt);
    schedule();
  };
  const schedule = () => { clearTimeout(timer); timer = window.setTimeout(() => (visible ? next() : schedule()), hold + dur); };
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
  runBar(0); schedule();
});

/* ── words light up while scrolling (01 statement) ── */
$$('[data-words]').forEach((h) => {
  const ws = $$('.w', h);
  const upd = () => {
    const r = h.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35));
    const k = Math.round(p * ws.length);
    ws.forEach((w, j) => w.classList.toggle('on', j < k));
  };
  if (reduce) return ws.forEach((w) => w.classList.add('on'));
  addEventListener('scroll', upd, { passive: true }); upd();
});

/* ── carousels with arrows (rooms, route) ── */
$$('[data-carousel]').forEach((c) => {
  const t = c.querySelector<HTMLElement>('[data-track]')!;
  const prev = c.querySelector<HTMLButtonElement>('[data-prev]')!, nxt = c.querySelector<HTMLButtonElement>('[data-next]')!;
  const step = () => (t.firstElementChild as HTMLElement).getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || '0');
  const upd = () => { prev.disabled = t.scrollLeft < 4; nxt.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; };
  prev.addEventListener('click', () => t.scrollBy({ left: -step() * 2 }));
  nxt.addEventListener('click', () => t.scrollBy({ left: step() * 2 }));
  t.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
});

/* ── amenities tabs with photo cross-fade ── */
$$('[data-tabs]').forEach((root) => {
  const tabs = $$<HTMLButtonElement>('[role=tab]', root), panels = $$('[data-panel]', root), photos = $$('[data-photo]', root);
  const sel = (k: number, focus = false) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === k)); t.tabIndex = j === k ? 0 : -1; });
    panels.forEach((p, j) => (p.hidden = j !== k));
    photos.forEach((p, j) => p.classList.toggle('on', j === k));
    if (focus) tabs[k].focus();
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => sel(k));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); sel((k + d + tabs.length) % tabs.length, true); }
    });
  });
});

/* ── location band: places light up in turn ── */
$$('[data-band]').forEach((b) => {
  const ps = $$('[data-place]', b); let k = 0;
  const shots = $$('[data-shot]', b), credits = $$('[data-credit]', b);
  const show = (n: number) => {
    k = n;
    ps.forEach((p, j) => { p.classList.toggle('on', j === n); p.setAttribute('aria-pressed', String(j === n)); });
    shots.forEach((s) => s.classList.toggle('on', +s.dataset.shot! === n));
    credits.forEach((c) => c.classList.toggle('on', +c.dataset.credit! === n));
  };
  let timer = 0;
  const start = () => { if (!reduce && ps.length > 1) timer = window.setInterval(() => show((k + 1) % ps.length), 3600); };
  ps.forEach((p, j) => p.addEventListener('click', () => { clearInterval(timer); show(j); }));
  start();
});

/* ── FAQ accordion ── */
$$('[data-acc]').forEach((it) => {
  const b = it.querySelector('button')!;
  b.addEventListener('click', () => { const o = it.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); });
});

/* ── a day at the house: hover / tap expands a slot ── */
$$('[data-day]').forEach((d) => {
  const ss = $$('[data-slot]', d);
  const on = (k: number) => ss.forEach((s, j) => s.classList.toggle('on', j === k));
  ss.forEach((s, k) => { s.addEventListener('mouseenter', () => on(k)); s.addEventListener('focus', () => on(k)); s.addEventListener('click', () => on(k)); });
});

/* ── hero booking bar: pick dates + guests, then hand them to the pricing section ── */
$$<HTMLFormElement>('[data-hero-book]').forEach((f) => {
  const inp = f.querySelector<HTMLInputElement>('[data-in]')!, out = f.querySelector<HTMLInputElement>('[data-out]')!;
  const minN = +f.dataset.min!, maxN = +f.dataset.max!, maxG = +f.dataset.guestsMax!;
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const add = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  let guests = 2;
  inp.min = iso(new Date());
  const sync = () => {
    const a = inp.valueAsDate;
    if (a) {
      out.min = iso(add(a, minN)); out.max = iso(add(a, maxN));
      if (!out.valueAsDate || out.valueAsDate < add(a, minN) || out.valueAsDate > add(a, maxN)) out.valueAsDate = add(a, minN);
    }
    f.querySelector('[data-in-text]')!.textContent = a ? fmt(a) : 'Add date';
    f.querySelector('[data-out-text]')!.textContent = out.valueAsDate ? fmt(out.valueAsDate) : 'Add date';
    f.querySelector('[data-g-out]')!.textContent = String(guests);
  };
  inp.addEventListener('change', sync); out.addEventListener('change', sync);
  $$<HTMLButtonElement>('[data-g]', f).forEach((b) => b.addEventListener('click', () => { guests = clamp(guests + +b.dataset.g!, 1, maxG); sync(); }));
  // open the native picker on click where supported
  [inp, out].forEach((i) => i.addEventListener('click', () => { try { i.showPicker(); } catch {} }));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    // booking page set in content.ts (site.bookingUrl): go straight there
    // and carry the chosen dates and guests along, so the booking form there can fill them in
    if (f.dataset.booking) {
      const u = new URL(f.dataset.booking, location.href);
      const us = (v: string) => { const [y, m, d] = v.split('-'); return `${m}/${d}/${y}`; }; // that form's date format: mm/dd/yyyy
      if (inp.value) u.searchParams.set('arrive', us(inp.value));
      if (out.value) u.searchParams.set('leave', us(out.value));
      u.searchParams.set('guests', String(guests));
      u.searchParams.set('request', 'Book');
      location.href = u.toString(); return;
    }
    if (!inp.valueAsDate) { try { inp.showPicker(); } catch { inp.focus(); } return; }
    const nights = Math.round((out.valueAsDate!.getTime() - inp.valueAsDate.getTime()) / 864e5);
    dispatchEvent(new CustomEvent('sunono:dates', { detail: { arrive: inp.value, nights, guests } }));
    // phones: land on the Ask Feda form (pre-filled with the dates); wider screens: the whole section fits
    const target = innerWidth < 900 ? document.getElementById('ask-tom') : document.getElementById('book');
    target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  sync();
});

/* ── price estimate ── */
$$<HTMLFormElement>('[data-price]').forEach((f) => {
  const price = +f.dataset.price!, fees: [string, number][] = JSON.parse(f.dataset.fees!);
  const st = { nights: 3, guests: 2 };
  const arrive = f.querySelector<HTMLInputElement>('[data-arrive]')!;
  const d0 = new Date(); d0.setDate(d0.getDate() + 14);
  arrive.valueAsDate = d0; arrive.min = new Date().toISOString().slice(0, 10);
  const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const money = (v: number) => '$' + v.toLocaleString('en-US');
  const render = () => {
    const a = arrive.valueAsDate || d0, dep = new Date(a); dep.setDate(dep.getDate() + st.nights);
    f.querySelector('[data-arrive-text]')!.textContent = fmt(a);
    f.querySelector('[data-depart-text]')!.textContent = 'to ' + fmt(dep);
    f.querySelector('[data-nights]')!.textContent = String(st.nights);
    f.querySelector('[data-guests]')!.textContent = String(st.guests);
    f.querySelector('[data-line-label]')!.textContent = `${money(price)} × ${st.nights} nights`;
    f.querySelector('[data-line-total]')!.textContent = money(price * st.nights);
    f.querySelector('[data-total]')!.textContent = money(price * st.nights + fees.reduce((s, [, v]) => s + v, 0));
  };
  const lim = { nights: [2, 28], guests: [1, 4] } as const;
  $$<HTMLButtonElement>('[data-inc],[data-dec]', f).forEach((b) => b.addEventListener('click', () => {
    const k = (b.dataset.inc || b.dataset.dec) as 'nights' | 'guests';
    st[k] = clamp(st[k] + (b.dataset.inc ? 1 : -1), lim[k][0], lim[k][1]); render();
  }));
  arrive.addEventListener('change', render);
  addEventListener('sunono:dates', (e) => {
    const d = (e as CustomEvent).detail;
    arrive.value = d.arrive; st.nights = clamp(d.nights, lim.nights[0], lim.nights[1]); st.guests = clamp(d.guests, lim.guests[0], lim.guests[1]);
    render();
  });
  render();
});

/* ── gallery lightbox ── */
$$('[data-lightbox-group]').forEach((g) => {
  const dlg = g.closest('section')!.querySelector<HTMLDialogElement>('[data-lightbox-dialog]')!;
  const tiles = $$<HTMLButtonElement>('[data-lightbox]', g);
  const slot = dlg.querySelector<HTMLElement>('[data-lb-slot]')!, cap = dlg.querySelector<HTMLElement>('[data-lb-cap]')!;
  let k = 0;
  const show = (j: number) => {
    k = (j + tiles.length) % tiles.length;
    const src = tiles[k].querySelector('img')!;
    const im = new Image(); im.src = src.currentSrc || src.src; im.alt = src.alt;
    slot.replaceChildren(im); cap.textContent = src.alt;
  };
  tiles.forEach((t, j) => t.addEventListener('click', () => { show(j); dlg.showModal(); }));
  dlg.querySelector('[data-lb-close]')!.addEventListener('click', () => dlg.close());
  dlg.querySelector('[data-lb-prev]')!.addEventListener('click', () => show(k - 1));
  dlg.querySelector('[data-lb-next]')!.addEventListener('click', () => show(k + 1));
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

/* ── room viewer: each room card opens its own photos ── */
{
  const dlg = document.querySelector<HTMLDialogElement>('[data-room-dialog]');
  if (dlg) {
    const slot = dlg.querySelector<HTMLElement>('[data-rv-slot]')!, cap = dlg.querySelector<HTMLElement>('[data-rv-cap]')!;
    const nm = dlg.querySelector<HTMLElement>('[data-rv-name]')!, kk = dlg.querySelector<HTMLElement>('[data-rv-k]')!;
    let set: [string, string][] = [], k = 0;
    const show = (j: number) => {
      k = (j + set.length) % set.length;
      const im = new Image(); im.src = set[k][0]; im.alt = set[k][1];
      slot.replaceChildren(im); cap.textContent = k === 0 ? '' : set[k][1]; kk.textContent = `${k + 1} / ${set.length}`;
    };
    $$<HTMLButtonElement>('[data-room-open]').forEach((b) => b.addEventListener('click', () => {
      set = JSON.parse(b.dataset.roomOpen!); nm.textContent = b.dataset.roomName!;
      dlg.classList.toggle('single', set.length < 2); show(0); dlg.showModal();
    }));
    dlg.querySelector('[data-rv-close]')!.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-rv-prev]')!.addEventListener('click', () => show(k - 1));
    dlg.querySelector('[data-rv-next]')!.addEventListener('click', () => show(k + 1));
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }
}

/* ── photo closer: chip grows into a full-screen window, then three lines ── */
$$('[data-closer]').forEach((sec) => {
  if (reduce) return;
  const win = sec.querySelector<HTMLElement>('[data-closer-win]')!, line = sec.querySelector<HTMLElement>('[data-closer-line]')!;
  const slot = sec.querySelector<HTMLElement>('[data-chip-slot]')!, chip = sec.querySelector<HTMLElement>('[data-chip-img]')!;
  const imgs = $$('[data-step-img]', sec), steps = $$('[data-step]', sec);
  const upd = () => {
    const r = sec.getBoundingClientRect();
    const total = r.height - innerHeight;
    const p = clamp(-r.top / total);
    const s = slot.getBoundingClientRect();
    const grow = clamp((p - 0.06) / 0.42); // pill → full screen before the footer slides over it
    const e = grow < .5 ? 4 * grow ** 3 : 1 - (-2 * grow + 2) ** 3 / 2;
    const w = s.width + (innerWidth - s.width) * e, h = s.height + (innerHeight - s.height) * e;
    const cx = s.left + s.width / 2, cy = s.top + s.height / 2;
    win.style.width = `${w}px`; win.style.height = `${h}px`;
    win.style.left = `${cx + (innerWidth / 2 - cx) * e}px`; win.style.top = `${cy + (innerHeight / 2 - cy) * e}px`;
    win.style.borderRadius = `${40 * (1 - e)}px`;
    line.style.opacity = String(1 - clamp((grow - .6) / .3));
    win.style.setProperty('--shade', String(clamp((p - 0.3) / 0.08)));
    chip.classList.toggle('on', p < 0.34);
    const sp = clamp((p - 0.36) / 0.6) * steps.length;
    const cur = Math.min(steps.length - 1, Math.floor(sp));
    steps.forEach((st, j) => { st.classList.toggle('on', p > .36 && j === cur); st.classList.toggle('past', p > .36 && j < cur); });
    imgs.forEach((im, j) => im.classList.toggle('on', j === cur));
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
});

/* ── footer giant wordmark rises in ── */
$$('[data-giant] span').forEach((sp) => {
  // fit the name to the full width of the wrap, whatever the name is
  const fit = () => {
    sp.style.fontSize = '100px'; sp.style.display = 'inline-block';
    const w = sp.getBoundingClientRect().width, avail = sp.parentElement!.clientWidth;
    sp.style.fontSize = `${(100 * avail) / w}px`; sp.style.display = 'block';
  };
  document.fonts.ready.then(fit); addEventListener('resize', fit); fit();
  if (reduce) return sp.style.setProperty('--gy', '0%');
  const upd = () => { const r = sp.getBoundingClientRect(); const p = clamp((innerHeight - r.top) / (r.height * 1.4)); sp.style.setProperty('--gy', `${(1 - p) * 30}%`); };
  addEventListener('scroll', upd, { passive: true }); upd();
});

/* ── scroll-scrubbed hero (frame sequence on a canvas, Skyline style) ── */
$$('[data-scrub]').forEach((sec) => {
  if (reduce) return;
  const n = +sec.dataset.frames!, base = sec.dataset.base!;
  const cv = sec.querySelector<HTMLCanvasElement>('canvas')!, ctx = cv.getContext('2d')!;
  const bar = sec.querySelector<HTMLElement>('[data-scrub-bar]');
  const set = innerWidth <= 760 ? 's' : 'l';
  const frames: (HTMLImageElement | null)[] = Array(n).fill(null);
  let cur = -1, want = 0;
  const url = (i: number) => `${base}/${set}/f${String(i + 1).padStart(3, '0')}.webp`;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(cv.clientWidth * d); cv.height = Math.round(cv.clientHeight * d); cur = -1; draw();
  };
  // nearest frame that has loaded, so scrolling never shows a blank
  const nearest = (i: number) => { for (let k = 0; k < n; k++) { if (frames[i - k]) return i - k; if (frames[i + k]) return i + k; } return -1; };
  const draw = () => {
    const i = nearest(want); if (i < 0 || i === cur) return;
    const im = frames[i]!, W = cv.width, H = cv.height, r = im.naturalWidth / im.naturalHeight;
    const w = W / H > r ? W : H * r, h = W / H > r ? W / r : H;
    ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); cur = i;
    sec.classList.add('ready');
  };
  const load = (i: number) => new Promise<void>((res) => {
    if (frames[i]) return res();
    const im = new Image(); im.decoding = 'async'; im.src = url(i);
    im.onload = () => { frames[i] = im; if (Math.abs(i - want) < Math.abs(nearest(want) - want) || cur < 0) draw(); res(); };
    im.onerror = () => res();
  });
  const upd = () => {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
    const p = clamp(-r.top / total);
    want = Math.round(p * (n - 1));
    if (bar) bar.style.transform = `scaleX(${p})`;
    sec.style.setProperty('--p', p.toFixed(3));
    requestAnimationFrame(draw);
  };
  // first frame now, then a coarse pass, then fill in the gaps
  (async () => {
    await load(0); size();
    const order: number[] = [];
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < n; i += step) if (!order.includes(i)) order.push(i);
    for (let k = 0; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(load));
  })();
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', size); upd();
});
