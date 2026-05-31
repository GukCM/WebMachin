/* ===========================
   NAVBAR — scroll effect
=========================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.style.background = 'rgba(17,17,17,0.97)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = '';
    navbar.style.backdropFilter = '';
  }
}, { passive: true });

/* ===========================
   HERO — ken-burns effect
=========================== */
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  setTimeout(() => heroBg.classList.add('loaded'), 100);
}

/* ===========================
   HAMBURGER MENU
=========================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function openMobile() {
  mobileMenu.classList.add('open');
  hamburger.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
}

function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
});

document.addEventListener('click', (e) => {
  if (mobileMenu.classList.contains('open') &&
      !hamburger.contains(e.target) &&
      !mobileMenu.contains(e.target)) {
    closeMobile();
  }
});

/* Cerrar con Escape */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobile();
});

/* Cerrar al elegir opción */
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobile);
});

/* ===========================
   INTERSECTION OBSERVER — fade-in
=========================== */
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ===========================
   HORARIOS — resaltar día actual
=========================== */
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const hoy  = DIAS[new Date().getDay()];

document.querySelectorAll('.horario-dia').forEach(el => {
  if (el.textContent.trim() === hoy) {
    const fila = el.closest('.horario-fila');
    if (fila) {
      fila.classList.add('horario-hoy');
      const badge = document.createElement('span');
      badge.className = 'horario-badge';
      badge.textContent = 'HOY';
      el.appendChild(badge);
    }
  }
});
