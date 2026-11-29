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
  else if (!keepScroll) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => show(location.hash));
show(location.hash, true);
})();