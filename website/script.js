const nav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('.menu-toggle');
const mobileLayout = matchMedia('(max-width: 48rem)');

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

const pilotForm = document.querySelector('#pilot-form');
const formStatus = document.querySelector('#form-status');

pilotForm.addEventListener('submit', (event) => {
  event.preventDefault();
  pilotForm.reset();
  formStatus.textContent = '表单预览提交成功。此演示未发送或保存资料。';
});

pilotForm.addEventListener('input', () => {
  formStatus.textContent = '';
});

pilotForm.hidden = false;
