/* =========================================================
   Carta de cumpleaños — animación y decoración
   ========================================================= */
(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const scene = $('#scene');
  const stage = $('#stage');
  const replay = $('#replay');
  const deco = $('#deco');
  const balloonsLayer = $('#balloons');

  const isSmall = window.innerWidth < 600;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Figuras SVG ---------- */

  const HEART = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
  const SPARK = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0z"/></svg>';

  const SHAPES = [
    HEART,
    STAR,
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="3.5"/></svg>',
    '<svg viewBox="0 0 24 24"><polygon points="12,3 22,21 2,21" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M1 12c3-7 5-7 8 0s5 7 8 0 4-5 6-3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'
  ];

  const SHAPE_COLORS = ['#ff9fc2', '#ffc27a', '#ffe66d', '#8be0b0', '#74d3f0', '#8fb3ff', '#b69cff', '#f7a1ff'];

  const BALLOON_COLORS = [
    ['#ffd3e3', '#ff9ec4'], ['#cfe6ff', '#8cc4f7'], ['#d4ffca', '#8fe3a0'],
    ['#fffbc2', '#f6e27a'], ['#ecd6ff', '#b996f0'], ['#ffe0bd', '#ffb673'],
    ['#b9f8ff', '#5fd8ea']
  ];

  /* ---------- Fondo: figuras flotantes y destellos ---------- */

  function buildDeco() {
    const count = isSmall ? 16 : 30;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const d = rand(12, 24);
      el.className = 'shape';
      el.style.setProperty('--x', rand(0, 96) + '%');
      el.style.setProperty('--s', rand(14, 38) + 'px');
      el.style.setProperty('--c', pick(SHAPE_COLORS));
      el.style.setProperty('--d', d + 's');
      el.style.setProperty('--delay', -rand(0, d) + 's');
      el.style.setProperty('--dx', rand(-90, 90) + 'px');
      el.style.setProperty('--r', rand(-360, 360) + 'deg');
      el.innerHTML = pick(SHAPES);
      deco.appendChild(el);
    }

    const sparkles = isSmall ? 12 : 22;
    for (let i = 0; i < sparkles; i++) {
      const el = document.createElement('div');
      el.className = 'twinkle';
      el.style.setProperty('--x', rand(2, 96) + '%');
      el.style.setProperty('--y', rand(2, 96) + '%');
      el.style.setProperty('--s', rand(10, 22) + 'px');
      el.style.setProperty('--d', rand(2.2, 4.5) + 's');
      el.style.setProperty('--delay', -rand(0, 4) + 's');
      el.innerHTML = SPARK;
      deco.appendChild(el);
    }
  }

  /* ---------- Globos ---------- */

  function buildBalloons() {
    const count = isSmall ? 6 : 10;
    for (let i = 0; i < count; i++) {
      const [c1, c2] = pick(BALLOON_COLORS);
      const d = rand(15, 26);
      const el = document.createElement('div');
      el.className = 'balloon';
      el.style.setProperty('--x', (i / count) * 92 + rand(0, 6) + '%');
      el.style.setProperty('--s', rand(46, 84) + 'px');
      el.style.setProperty('--c1', c1);
      el.style.setProperty('--c2', c2);
      el.style.setProperty('--d', d + 's');
      el.style.setProperty('--delay', -rand(0, d) + 's');
      el.style.setProperty('--sw', rand(2.6, 4.6) + 's');
      el.innerHTML = '<div class="b"></div>';
      balloonsLayer.appendChild(el);
    }
  }

  /* ---------- Confeti (canvas) ---------- */

  const cvs = $('#confetti');
  const ctx = cvs.getContext('2d');
  const CONFETTI_COLORS = ['#ff8fb8', '#ffb86b', '#ffe66d', '#7fdcab', '#6ccbef', '#8fb3ff', '#b69cff', '#f59bff', '#ffffff'];
  let W = 0, H = 0, parts = [], raf = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cvs.width = W * dpr;
    cvs.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addParticle(x, y, angle, spread, speed) {
    const a = angle + (Math.random() - 0.5) * spread;
    const v = speed * (0.45 + Math.random() * 0.7);
    parts.push({
      x, y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      w: rand(6, 11),
      h: rand(4, 8),
      rot: rand(0, 6.28),
      vr: rand(-0.3, 0.3),
      t: rand(0, 6.28),
      c: pick(CONFETTI_COLORS),
      s: Math.floor(Math.random() * 3),
      life: 0,
      max: rand(150, 270)
    });
  }

  function burst(x, y, n, angle, spread, speed) {
    for (let i = 0; i < n; i++) addParticle(x, y, angle, spread, speed);
    kick();
  }

  function kick() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++;
      p.vx *= 0.985;
      p.vy = Math.min(p.vy * 0.985 + 0.18, 4.6);
      p.x += p.vx + Math.sin(p.t) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      p.t += 0.12;

      if (p.y > H + 30 || p.life > p.max) {
        parts.splice(i, 1);
        continue;
      }

      const fade = p.life > p.max - 40 ? (p.max - p.life) / 40 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(fade, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.t * 1.3));
      ctx.fillStyle = p.c;
      if (p.s === 0) {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.s === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 6, p.w * 1.3, p.h / 3);
      }
      ctx.restore();
    }

    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) ctx.clearRect(0, 0, W, H);
  }

  function cannons() {
    const speed = Math.min(H, 900) / 52;
    const n = isSmall ? 55 : 90;
    burst(0, H, n, -Math.PI / 2 + 0.55, 0.7, speed);
    burst(W, H, n, -Math.PI / 2 - 0.55, 0.7, speed);
    burst(W / 2, H * 0.62, n, -Math.PI / 2, 2.6, speed * 0.75);

    let ticks = 0;
    const id = setInterval(() => {
      for (let i = 0; i < (isSmall ? 2 : 3); i++) addParticle(rand(0, W), -10, Math.PI / 2, 0.6, 2);
      kick();
      if (++ticks > 40) clearInterval(id);
    }, 110);
    timers.push(id);
  }

  /* ---------- Corazones que suben desde la tarjeta ---------- */

  function spawnHeart() {
    const el = document.createElement('span');
    el.className = 'fly-heart';
    const left = Math.random() < 0.5;
    el.style.setProperty('--x', (left ? rand(-14, 3) : rand(97, 114)) + '%');
    el.style.setProperty('--s', rand(14, 28) + 'px');
    el.style.setProperty('--c', pick(['#ff8fb8', '#ff6fa5', '#f7a1ff', '#ffb4c8', '#b69cff']));
    el.style.setProperty('--d', rand(3, 4.6) + 's');
    el.style.setProperty('--dx', rand(-30, 30) + 'px');
    el.style.setProperty('--r', rand(-30, 30) + 'deg');
    el.innerHTML = HEART;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }

  /* ---------- Línea de tiempo ---------- */

  const timers = [];
  let heartTimer = 0;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function play() {
    scene.classList.add('enter');

    if (reduceMotion) {
      scene.classList.add('open', 'rise', 'focus', 'unfold');
      replay.classList.add('show');
      return;
    }

    later(() => scene.classList.add('open'), 1700);   // se abre la solapa
    later(() => scene.classList.add('rise'), 2700);   // asoma la tarjeta
    later(() => scene.classList.add('focus'), 3900);  // sale y se centra
    later(() => {                                     // se abre la portada
      scene.classList.add('unfold');
      cannons();
      buzz([40, 60, 40]);
    }, 5500);
    later(() => { heartTimer = setInterval(spawnHeart, 650); }, 6800);
    later(() => replay.classList.add('show'), 11000);
  }

  function reset() {
    timers.forEach((id) => { clearTimeout(id); clearInterval(id); });
    timers.length = 0;
    clearInterval(heartTimer);
    stage.querySelectorAll('.fly-heart').forEach((h) => h.remove());
    parts = [];
    ctx.clearRect(0, 0, W, H);
    replay.classList.remove('show');

    scene.className = 'scene reset';
    void scene.offsetWidth;
    scene.className = 'scene';
    void scene.offsetWidth;
    play();
  }

  /* ---------- Inicio ---------- */

  resize();
  window.addEventListener('resize', resize);
  buildDeco();
  buildBalloons();
  replay.addEventListener('click', reset);

  // Teléfono: vibración suave (si el dispositivo la permite)
  function buzz(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* sin vibración */ }
  }

  // Teléfono: cada toque sobre la carta lanza un puñado de confeti
  document.addEventListener('pointerdown', (e) => {
    if (!scene.classList.contains('unfold') || e.target.closest('.replay')) return;
    burst(e.clientX, e.clientY, isSmall ? 26 : 40, -Math.PI / 2, 6, 7);
    buzz(15);
  });

  // Espera un instante a que carguen las tipografías para que la portada se vea perfecta
  const fontsReady = (document.fonts && document.fonts.ready) || Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    requestAnimationFrame(play);
  });
})();
