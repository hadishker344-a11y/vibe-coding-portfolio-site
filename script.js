
const nav = document.getElementById('siteNav');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const backToTop = document.getElementById('backToTop');

const setMenuState = (open) => {
  mobileMenu.classList.toggle('open', open);
  mobileOverlay.classList.toggle('show', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileOverlay.setAttribute('aria-hidden', String(!open));
  menuToggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  setMenuState(!isOpen);
});

mobileOverlay.addEventListener('click', () => setMenuState(false));
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuState(false));
});

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('show', window.scrollY > 600);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const typedEl = document.getElementById('typed');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typedStrings = [
  'Building the web, one line at a time.',
  'Data pipelines with clean, reliable code.'
];

let typedIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeTick = () => {
  const current = typedStrings[typedIndex];
  if (!isDeleting) {
    charIndex += 1;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeTick, 2000);
      return;
    }
  } else {
    charIndex -= 1;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      typedIndex = (typedIndex + 1) % typedStrings.length;
    }
  }
  setTimeout(typeTick, isDeleting ? 50 : 100);
};

if (prefersReducedMotion) {
  typedEl.textContent = typedStrings[0];
} else {
  typeTick();
}

const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('[data-nav]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.nav === id);
        });
      }
    });
  },
  { rootMargin: '-50% 0px -40% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.fullName.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please complete all fields before sending.';
    formStatus.style.color = 'var(--accent)';
    return;
  }

  formStatus.textContent = 'Thanks! Your message is ready to send.';
  formStatus.style.color = 'var(--secondary)';
  form.reset();
});
