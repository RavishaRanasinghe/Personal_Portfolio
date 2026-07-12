// Mobile nav toggle
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
}
if (navClose) {
  navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
}
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
});

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
function scrollActive() {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href*=${sectionId}]`);
    if (link) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        link.classList.add('active-link');
      } else {
        link.classList.remove('active-link');
      }
    }
  });
}
window.addEventListener('scroll', scrollActive);

// Header background intensifies on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY >= 40) {
    header.style.background = 'rgba(16, 18, 26, 0.92)';
  } else {
    header.style.background = 'rgba(16, 18, 26, 0.75)';
  }
});

// Phone app-switcher
const screens = document.querySelectorAll('.phone__screen');
const dots = document.querySelectorAll('.phone__dot');
let currentScreen = 0;
let autoRotateTimer;

function showScreen(index) {
  screens.forEach(s => s.classList.remove('is-active'));
  dots.forEach(d => d.classList.remove('is-active'));
  screens[index].classList.add('is-active');
  dots[index].classList.add('is-active');
  currentScreen = index;
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    const index = parseInt(dot.getAttribute('data-index'), 10);
    showScreen(index);
    restartAutoRotate();
  });
});

function autoRotate() {
  const next = (currentScreen + 1) % screens.length;
  showScreen(next);
}

function restartAutoRotate() {
  clearInterval(autoRotateTimer);
  autoRotateTimer = setInterval(autoRotate, 3200);
}

if (screens.length && dots.length) {
  restartAutoRotate();
}

// Reveal cards on scroll, staggered by position within their grid
const revealGroups = [
  document.querySelectorAll('.apps__grid .app-card'),
  document.querySelectorAll('.about__facts .about__fact'),
  document.querySelectorAll('.process__steps .process__step')
];
revealGroups.forEach(group => {
  group.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.08}s, transform 0.55s ease ${i * 0.08}s`;
  });
});
const revealEls = [...document.querySelectorAll('.app-card, .about__fact, .process__step')];

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', () => setTimeout(revealOnScroll, 100));

// Respect reduced motion preference for the interactive extras below
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none)').matches;

if (!prefersReducedMotion && !isTouchDevice) {

  // Cursor spotlight glow
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow) {
    window.addEventListener('mousemove', e => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      cursorGlow.classList.add('is-active');
    });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-active'));
  }

  // Card spotlight position (radial gradient follows cursor within each card)
  document.querySelectorAll('.app-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Subtle 3D tilt for elements marked data-tilt
  document.querySelectorAll('[data-tilt]').forEach(el => {
    const strength = el.classList.contains('phone') ? 8 : 5;
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(1000px) rotateY(${px * strength}deg) rotateX(${-py * strength}deg)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    });
  });
}