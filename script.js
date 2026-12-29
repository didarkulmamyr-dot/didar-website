(() => {
const $ = s => document.querySelectorAll(s), root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

// Мобильное меню
const burger = document.querySelector('.burger');
const menu = open => { root.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!root.classList.contains('open'));
$('nav a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
matchMedia('(min-width: 861px)').addEventListener('change', () => menu(false));

// Появление при прокрутке
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $('.rv').forEach(el => io.observe(el));
}

// Полоса прокрутки и параллакс
const scroll = () => {
  const max = root.scrollHeight - innerHeight;
  document.querySelector('.bar').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if (!still) $('[data-speed]').forEach(el => {
    el.style.translate = `0 ${(el.parentElement.getBoundingClientRect().top * el.dataset.speed).toFixed(1)}px`;
  });
};
addEventListener('scroll', scroll, { passive: true }); scroll();

// Курсор: 3D, кнопки, карточки, превью проектов
let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const peek = document.querySelector('.peek');
if (fine && !still) {
  $('.cases li').forEach(li => {
    li.onpointermove = e => {
      peek.style.transform = `translate(${Math.min(e.clientX, innerWidth - 350)}px,${e.clientY}px) rotate(${mx * 12}deg)`;
      peek.style.setProperty('--h', li.style.getPropertyValue('--h'));
      peek.firstElementChild.textContent = li.querySelector('b').textContent;
      peek.classList.add('on');
    };
    li.onpointerleave = () => peek.classList.remove('on');
  });
  addEventListener('scroll', () => peek.classList.remove('on'), { passive: true });
  $('.mag').forEach(b => {
    b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.x - r.width / 2) * .2}px ${(e.clientY - r.y - r.height / 2) * .35}px`; };
    b.onpointerleave = () => b.style.translate = '';
  });
  $('.tilt .orb').forEach(o => {
    o.onpointermove = e => { const r = o.getBoundingClientRect(); o.style.transform = `rotateY(${(e.clientX - r.x - r.width / 2) / 8}deg) rotateX(${(r.y + r.height / 2 - e.clientY) / 8}deg) scale(1.05)`; };
    o.onpointerleave = () => o.style.transform = '';
  });
}

// 3D-узел из светящихся точек (без внешних библиотек)
$('.knot').forEach(c => {
  const g = c.getContext('2d'), pts = [];
  if (!g) return;
  for (let i = 0; i < 190; i++) for (let j = 0; j < 9; j++) {
    const t = i / 190 * Math.PI * 2, a = j / 9 * Math.PI * 2 + t * 4;
    const r = 2 + Math.cos(3 * t) + .38 * Math.cos(a);
    pts.push([r * Math.cos(2 * t), r * Math.sin(2 * t), Math.sin(3 * t) + .38 * Math.sin(a), j]);
  }
  let w, h, on = false, raf = 0, ry = 0, rx = 0;
  const draw = time => {
    g.clearRect(0, 0, w, h);
    ry += (mx * 1.4 - ry) * .04; rx += (my * 1 - rx) * .04;
    const A = time * .00022 + ry, B = .6 + rx, small = w < 860;
    const size = Math.min(w, h) * (small ? .12 : .13);
    const cx = w * (small || c.closest('.cta') ? .5 : .72), cy = h * (small ? .3 : .42);
    for (const [x, y, z, j] of pts) {
      const x1 = x * Math.cos(A) - z * Math.sin(A), z1 = x * Math.sin(A) + z * Math.cos(A);
      const y1 = y * Math.cos(B) - z1 * Math.sin(B), z2 = y * Math.sin(B) + z1 * Math.cos(B);
      const k = 8 / (8 + z2);
      g.fillStyle = `hsla(${j % 3 ? 222 : 188},100%,${62 + j * 2}%,${Math.max(.12, .65 - z2 * .14)})`;
      g.fillRect(cx + x1 * size * k, cy + y1 * size * k, 2.2 * k, 2.2 * k);
    }
    raf = on && !still ? requestAnimationFrame(draw) : 0;
  };
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (!raf) draw(performance.now());
  };
  addEventListener('resize', resize); resize();
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw);
  }).observe(c);
});
})();
