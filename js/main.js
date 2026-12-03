const navToggle = document.querySelector('.nav-toggle');
const navigation = document.getElementById('site-nav');

if (navToggle && navigation) {
  navToggle.hidden = false;
  navToggle.parentElement.classList.add('is-collapsible');

  function setNavOpen(isOpen) {
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  navToggle.addEventListener('click', () => {
    setNavOpen(navToggle.getAttribute('aria-expanded') === 'false');
  });

  navToggle.parentElement.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setNavOpen(false);
      navToggle.focus();
    }
  });
}

function openLinkedDisclosure() {
  const entry = document.getElementById(window.location.hash.slice(1));
  if (entry?.matches('details.disclosure')) {
    entry.open = true;
    entry.scrollIntoView({ block: 'start' });
  }
}

for (const entry of document.querySelectorAll('.playlist-entry')) {
  const template = entry.querySelector('template');
  entry.addEventListener('toggle', () => {
    const players = entry.querySelector('.playlist-players');
    if (entry.open && !players) {
      template.before(template.content.cloneNode(true));
    } else if (!entry.open) {
      players?.remove();
    }
  });
}

openLinkedDisclosure();
window.addEventListener('hashchange', openLinkedDisclosure);

if (window.feather) {
  document.querySelectorAll('[data-feather]').forEach((icon) => {
    if (!window.feather.icons[icon.dataset.feather]) icon.remove();
  });
  window.feather.replace();
}

const analytics = document.createElement('script');
analytics.defer = true;
analytics.src = 'https://static.cloudflareinsights.com/beacon.min.js';
analytics.setAttribute('data-cf-beacon', '{"token": "YOUR_CLOUDFLARE_TOKEN"}');
document.head.appendChild(analytics);
