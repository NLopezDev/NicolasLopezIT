/* ═══════════════════════════════════════════════════
   script.js — Nicolas Lopez Portfolio
═══════════════════════════════════════════════════ */

// ─────────────────────────────────────
// 1. INIT AOS
// ─────────────────────────────────────
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
});

// ─────────────────────────────────────
// 2. NAVBAR — cambio al hacer scroll
// ─────────────────────────────────────
const navbar = document.getElementById('navbar');

const handleNavbarScroll = () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

// ─────────────────────────────────────
// 3. NAVBAR — active link on scroll
// ─────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const activateNavLink = () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', activateNavLink, { passive: true });

// ─────────────────────────────────────
// 4. TYPING EFFECT — Hero
// ─────────────────────────────────────
const typingTexts = [
  'Analista de Sistemas',
  'IT Support L2/L3',
  'Python Automation Dev',
  'Infrastructure Engineer',
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

const typingEl = document.getElementById('typing-text');

const typeLoop = () => {
  if (!typingEl) return;

  const currentText = typingTexts[textIndex];

  if (isDeleting) {
    charIndex--;
    typingEl.textContent = currentText.slice(0, charIndex);
  } else {
    charIndex++;
    typingEl.textContent = currentText.slice(0, charIndex);
  }

  let speed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === currentText.length) {
    // Pausa al terminar de escribir
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    speed = 400;
  }

  typingTimeout = setTimeout(typeLoop, speed);
};

// Iniciar typing con delay inicial
setTimeout(typeLoop, 1000);

// ─────────────────────────────────────
// 5. BACK TO TOP
// ─────────────────────────────────────
const backToTopBtn = document.getElementById('back-to-top');

const handleBackToTop = () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
};

window.addEventListener('scroll', handleBackToTop, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─────────────────────────────────────
// 6. SMOOTH SCROLL — nav links internos
// ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    // Cerrar menú mobile si está abierto
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (bsCollapse) bsCollapse.hide();
    }

    const offset = 80;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  });
});

// ─────────────────────────────────────
// 7. FOOTER — año dinámico
// ─────────────────────────────────────
const footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// ─────────────────────────────────────
// 8. CURSOR PERSONALIZADO (desktop)
// ─────────────────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: #4f9eff;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease, opacity 0.2s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursor);

  const cursorRing = document.createElement('div');
  cursorRing.id = 'cursor-ring';
  cursorRing.style.cssText = `
    position: fixed;
    width: 32px;
    height: 32px;
    border: 1px solid rgba(79, 158, 255, 0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.35s ease, width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursorRing);

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Ring suavizado via rAF
  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  };
  animateRing();

  // Hover en links y botones
  document.querySelectorAll('a, button, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width = '50px';
      cursorRing.style.height = '50px';
      cursorRing.style.borderColor = 'rgba(79, 158, 255, 0.7)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width = '32px';
      cursorRing.style.height = '32px';
      cursorRing.style.borderColor = 'rgba(79, 158, 255, 0.4)';
    });
  });
}

// ─────────────────────────────────────
// 9. COUNTER ANIMATION — métricas hero
// ─────────────────────────────────────
const animateCounter = (el, target, suffix, duration = 1500) => {
  const start = Date.now();
  const isFloat = target % 1 !== 0;

  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out-cubic

    const current = isFloat
      ? (target * ease).toFixed(1)
      : Math.floor(target * ease);

    el.textContent = (suffix === '%' || suffix === 'h') ? `${current}${suffix}` : `+${current}`;
    if (progress < 1) requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
};

// Intersection observer para disparar contadores cuando son visibles
const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      const el = entry.target;
      const raw = el.dataset.target;
      const suffix = el.dataset.suffix || '';
      animateCounter(el, parseFloat(raw), suffix);
    }
  });
}, { threshold: 0.5 });

// Asignar datos a las métricas del hero
const metricNums = document.querySelectorAll('.metric-num');
const metricData = [
  { target: '5', suffix: '' },
  { target: '98', suffix: '%' },
  { target: '150', suffix: '' },
  { target: '4', suffix: 'h' },
];

metricNums.forEach((el, i) => {
  if (metricData[i]) {
    el.dataset.target = metricData[i].target;
    el.dataset.suffix = metricData[i].suffix;
    metricsObserver.observe(el);
  }
});

// ─────────────────────────────────────
// 10. TERMINAL — animación de líneas
// ─────────────────────────────────────
const terminalLines = document.querySelectorAll('.t-line');
terminalLines.forEach((line, i) => {
  line.style.opacity = '0';
  line.style.transform = 'translateX(-6px)';
  line.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  setTimeout(() => {
    line.style.opacity = '1';
    line.style.transform = 'translateX(0)';
  }, 1200 + i * 120);
});

// ─────────────────────────────────────
// 11. SKILL ITEMS — stagger on scroll
// ─────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll('.skill-item');
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, i * 60);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-category').forEach(cat => {
  const items = cat.querySelectorAll('.skill-item');
  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(8px)';
    item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
  });
  skillObserver.observe(cat);
});
