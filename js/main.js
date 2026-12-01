// Menu mobilne
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Animacja pojawiania się
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Filtry galerii
const items = [...document.querySelectorAll('.g-item')];
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  items.forEach(it => it.classList.toggle('is-hidden', f !== 'all' && it.dataset.cat !== f));
}));

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
let current = 0;
const visible = () => items.filter(it => !it.classList.contains('is-hidden'));

function show(i) {
  const list = visible();
  current = (i + list.length) % list.length;
  const a = list[current];
  lbImg.src = a.getAttribute('href');
  lbImg.alt = a.querySelector('img').alt;
}
function openLb(item) {
  show(visible().indexOf(item));
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  lb.querySelector('.lb-close').focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = '';
}

items.forEach(it => it.addEventListener('click', e => { e.preventDefault(); openLb(it); }));
lb.querySelector('.lb-close').addEventListener('click', closeLb);
lb.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
lb.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

document.getElementById('year').textContent = new Date().getFullYear();
