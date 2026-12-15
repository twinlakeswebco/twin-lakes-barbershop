'use strict';

const menu = document.querySelector('#menu');
const toggle = document.querySelector('.hamburger');
const desktop = matchMedia('(min-width: 980px)');

function setMenu(open) {
  menu.hidden = !desktop.matches && !open;
  toggle.hidden = desktop.matches;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

setMenu(false);
desktop.addEventListener('change', () => setMenu(false));
toggle.addEventListener('click', () => {
  setMenu(menu.hidden);
  if (!menu.hidden) menu.querySelector('a').focus({preventScroll: true});
});
document.addEventListener('keydown', event => {
  if (desktop.matches || menu.hidden) return;
  if (event.key === 'Escape') {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.nav')) setMenu(false);
});

// Read the time elements so today's status always matches the visible schedule.
const rows = document.querySelectorAll('[data-day]');
const badges = document.querySelectorAll('[data-status]');
function refreshHours() {
  const now = new Date();
  const time = [now.getHours(), now.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
  const day = String(now.getDay());
  let open = false;
  for (const row of rows) {
    if (row.dataset.day !== day) {
      row.removeAttribute('aria-current');
      continue;
    }
    row.setAttribute('aria-current', 'date');
    const [start, end] = row.querySelectorAll('time');
    open = Boolean(start && end && start.dateTime <= time && time < end.dateTime);
  }
  for (const badge of badges) {
    const label = open ? 'Open now' : 'Closed';
    if (badge.textContent !== label) badge.textContent = label;
    badge.classList.toggle('open', open);
    badge.hidden = false;
    badge.title = 'Based on your device’s local time';
  }
  document.querySelector('#year').textContent = now.getFullYear();
}
document.querySelector('#time-note').hidden = false;
refreshHours();
setInterval(refreshHours, 15000);
document.addEventListener('visibilitychange', refreshHours);
window.addEventListener('pageshow', refreshHours);

const viewer = document.querySelector('dialog');
if (typeof viewer.showModal === 'function') {
  const large = viewer.querySelector('img');
  document.querySelector('.gallery').addEventListener('click', event => {
    const photo = event.target.closest('a');
    if (!photo || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    large.alt = photo.querySelector('img').alt;
    large.src = photo.href;
    viewer.querySelector('figcaption').textContent = photo.querySelector('span').textContent;
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
