const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !open;
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

const desktopMedia = window.matchMedia('(min-width: 761px)');
desktopMedia.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Copy email — direct, honest contact
const copyButton = document.querySelector('.copy-email');
const toast = document.querySelector('.toast');
let toastTimeout;

copyButton.addEventListener('click', async () => {
  let message;
  try {
    await navigator.clipboard.writeText('titanik11990@gmail.com');
    message = 'Email copied. Let’s start a conversation.';
  } catch {
    message = 'Select and copy the email address, or click it to open your email app.';
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 4500);
});

// One orchestrated reveal: hero once, then project items as a subtle group.
// Not a generic fade-in on every card — that reads as templated.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '-12% 0px -45% 0px' });

  document.querySelectorAll('[data-reveal-group], [data-reveal-item]').forEach((el) => {
    observer.observe(el);
  });

  // Active navigation state by section
  const navLinks = document.querySelectorAll('.desktop-nav a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-18% 0px -55% 0px' });

  document.querySelectorAll('#top, #work, #about, #expertise, #contact').forEach((section) => {
    sectionObserver.observe(section);
  });
}
