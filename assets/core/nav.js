// Mobile menu toggle.
const btn = document.querySelector('.nav-toggle');
if (btn) {
  btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', String(open));
  });
}
