const nav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('.menu-toggle');
const mobileLayout = matchMedia('(max-width: 56rem)');

function setMenuOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  nav.hidden = mobileLayout.matches && !isOpen;
}

function syncNavigation() {
  menuToggle.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobileLayout.matches || !link) return;

  setMenuOpen(false);
  const destination = document.querySelector(link.hash);
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;

  setMenuOpen(false);
  menuToggle.focus();
});

mobileLayout.addEventListener('change', syncNavigation);
syncNavigation();

const heroVideo = document.querySelector('#hero-video');
const filmControl = document.querySelector('#film-control');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function syncFilmControl() {
  filmControl.textContent = heroVideo.paused ? filmControl.dataset.play : filmControl.dataset.pause;
}

function playFilm() {
  heroVideo.play().catch(syncFilmControl);
}

heroVideo.addEventListener('play', syncFilmControl);
heroVideo.addEventListener('pause', syncFilmControl);
filmControl.addEventListener('click', () => {
  if (heroVideo.paused) {
    playFilm();
  } else {
    heroVideo.pause();
  }
});
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) heroVideo.pause();
});

filmControl.hidden = false;
heroVideo.controls = false;
heroVideo.muted = true;
if (!reducedMotion.matches) playFilm();

const pilotForm = document.querySelector('#pilot-form');
const formStatus = document.querySelector('#form-status');

pilotForm.addEventListener('submit', (event) => {
  event.preventDefault();
  pilotForm.reset();
  formStatus.textContent = pilotForm.dataset.success;
});

pilotForm.addEventListener('input', () => {
  formStatus.textContent = '';
});

pilotForm.hidden = false;
