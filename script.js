const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const navLinks = [...document.querySelectorAll('#site-nav a[href^="#"]')];
const glow = document.querySelector('.cursor-glow');

window.addEventListener('load', () => {
  window.setTimeout(() => document.querySelector('.site-loader')?.classList.add('is-hidden'), 900);
});

const closeMenu = () => {
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
};

menuButton.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 24), { passive: true });

if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

sections.forEach(section => sectionObserver.observe(section));
document.querySelector('#year').textContent = new Date().getFullYear();

const tlPreview = document.querySelector('#threatlens-preview');
const tlCaption = document.querySelector('#threatlens-caption');
const tlTabs = [...document.querySelectorAll('.preview-tabs button')];
if (tlPreview && tlTabs.length) {
  tlTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tlTabs.forEach(btn => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      tlPreview.src = tab.dataset.src;
      tlPreview.alt = tab.dataset.alt;
      if (tlCaption) tlCaption.textContent = tab.dataset.caption;
    });
  });
}
