// Tab switching: shows one page at a time based on the #hash in the address
(() => {
const pages = Array.from(document.querySelectorAll('.page'));
const ids = pages.map(p => p.dataset.page);
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const inPage = { resume: 'home', swot: 'home', purpose: 'interest-and-purpose' };
function show(hash, keepScroll) {
  const h = (hash || '').replace('#', '');
  const pid = ids.includes(h) ? h : (inPage[h] || 'home');
  pages.forEach(p => { p.hidden = p.dataset.page !== pid; });
  navLinks.forEach(a => {
    if (a.getAttribute('href') === '#' + pid) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const target = inPage[h] ? document.getElementById(h) : null;
  if (target) target.scrollIntoView({ behavior: 'smooth' });
  // Jump straight to the top of the new tab (no smooth-scroll animation)
  else if (!keepScroll) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', () => show(location.hash));
show(location.hash, true);
})();
// Clip the cream flower copies so they only show inside the brown bands
(() => {
const cream = document.querySelector('.home-ornaments-cream');
const bands = Array.from(document.querySelectorAll('.brown-band'));
if (!cream || !bands.length) return;
function update() {
  const w = cream.getBoundingClientRect();
  if (!w.height) return;
  let d = '';
  bands.forEach(b => {
    const r = b.getBoundingClientRect();
    const top = Math.round(r.top - w.top), bot = Math.round(r.bottom - w.top);
    d += 'M-400,' + top + ' H' + Math.round(w.width + 400) + ' V' + bot + ' H-400 Z ';
  });
  cream.style.clipPath = "path('" + d.trim() + "')";
}
window.addEventListener('load', update);
window.addEventListener('resize', update);
window.addEventListener('hashchange', () => requestAnimationFrame(update));
if ('ResizeObserver' in window) new ResizeObserver(update).observe(document.body);
update();
})();
