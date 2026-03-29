/**
 * HUGO MONTERO BRAVO — PORTAFOLIO PROFESIONAL
 * script.js
 * ES6+ | Módulos y funciones puras | Sin dependencias externas
 */

'use strict';

/* ================================================================
   1. INICIALIZACIÓN
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initNavbar();
  initTyped();
  initHeroPhoto();
  initBrandInteractions();
  initTestimonials();
  initProfileInteractions();
  initSkillBars();
  initCounters();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initActiveNavLinks();
});

/* ================================================================
   BRAND INTERACTIONS — Toggle brand-mode and small animations
================================================================ */
const initBrandInteractions = () => {
  const logo = document.getElementById('logoBrand');
  if (!logo) return;

  const setBrandMode = (enabled) => {
    if (enabled) document.body.classList.add('brand-mode');
    else document.body.classList.remove('brand-mode');
    try { localStorage.setItem('brandMode', enabled ? '1' : '0'); } catch (e){}
  };

  // Restore saved preference
  try {
    const stored = localStorage.getItem('brandMode');
    if (stored === '1') document.body.classList.add('brand-mode');
  } catch (e) {}

  // Toggle on click / keyboard activation
  const toggle = () => {
    const enabled = !document.body.classList.contains('brand-mode');
    setBrandMode(enabled);
    // small visual pulse on the logo when toggled
    logo.classList.add('logo-pulse');
    setTimeout(() => logo.classList.remove('logo-pulse'), 2200);
  };

  logo.addEventListener('click', (e) => { e.preventDefault(); toggle(); });
  logo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });

  // Quick keyboard shortcut: H toggles brand mode
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      toggle();
    }
  });
};

/* (Removed chips animation and custom cursor to restore original hero behavior) */

/* ================================================================
   TESTIMONIOS — Slider simple con autocambio
================================================================ */
const initTestimonials = () => {
  const slider = document.querySelector('.test-slider');
  if (!slider) return;
  const items = Array.from(slider.querySelectorAll('.test-item'));
  if (!items.length) return;

  let idx = 0;
  const show = (i) => {
    items.forEach((it, j) => it.classList.toggle('active', j === i));
  };
  show(idx);

  const next = () => { idx = (idx + 1) % items.length; show(idx); };
  const prev = () => { idx = (idx - 1 + items.length) % items.length; show(idx); };

  // Controls
  const btnNext = document.querySelector('.test-next');
  const btnPrev = document.querySelector('.test-prev');
  if (btnNext) btnNext.addEventListener('click', next);
  if (btnPrev) btnPrev.addEventListener('click', prev);

  // Auto-rotate
  let timer = setInterval(next, 5000);
  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', () => { timer = setInterval(next, 5000); });
};

/* ================================================================
   PROFILE INTERACTIONS — Leer más y animar chips
================================================================ */
const initProfileInteractions = () => {
  const readBtn = document.querySelector('.profile-readmore');
  const shortP = document.querySelector('.profile-bio-short');
  const fullP = document.querySelector('.profile-bio-full');
  if (readBtn && shortP && fullP) {
    readBtn.addEventListener('click', () => {
      const expanded = readBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        fullP.classList.add('d-none');
        readBtn.setAttribute('aria-expanded', 'false');
        readBtn.textContent = 'Leer más';
      } else {
        fullP.classList.remove('d-none');
        readBtn.setAttribute('aria-expanded', 'true');
        readBtn.textContent = 'Leer menos';
      }
    });
  }

  // Animar chips cuando estén en viewport
  const chips = document.querySelectorAll('.skill-chip');
  if (chips.length) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('chip-pop');
          o.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    chips.forEach(c => obs.observe(c));
  }
};

/* ================================================================
   HERO PHOTO — Mostrar imagen si existe, ocultar iniciales
================================================================ */
const initHeroPhoto = () => {
  const img = document.getElementById('heroPhoto');
  const initials = document.querySelector('.photo-initials');
  if (!img) return;

  const showInitials = () => { if (initials) initials.style.display = 'block'; };
  const hideInitials = () => { if (initials) initials.style.display = 'none'; };

  if (img.complete) {
    if (img.naturalWidth && img.naturalHeight) hideInitials();
    else showInitials();
  } else {
    img.addEventListener('load', hideInitials);
    img.addEventListener('error', showInitials);
  }
};

/* ================================================================
   2. AOS — Animate On Scroll
================================================================ */
const initAOS = () => {
  if (typeof AOS === 'undefined') return;
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });
};

/* ================================================================
   3. NAVBAR — Scroll effect & active links
================================================================ */
const initNavbar = () => {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Estado inicial

  // Cierra el menú móvil al hacer click en un link
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (typeof bootstrap === 'undefined') return;
      const bsCollapse = bootstrap.Collapse.getInstance(
        document.getElementById('navMenu')
      );
      if (bsCollapse) bsCollapse.hide();
    });
  });
};

/* ================================================================
   4. ACTIVE NAV LINKS — Highlight según sección visible
================================================================ */
const initActiveNavLinks = () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navMenu .nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach(section => observer.observe(section));
};

/* ================================================================
   5. TYPED TEXT — Efecto de escritura automática
================================================================ */
const initTyped = () => {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Desarrollador Full-Stack',
    'Apasionado por la IA',
    'Builder de sistemas ERP',
    'Estudiante de programación',
    'Clean Code Enthusiast',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 100;

  const type = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      delay = 50;
    } else {
      el.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      delay = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pausa al terminar de escribir
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }

    setTimeout(type, delay);
  };

  setTimeout(type, 800);
};

/* ================================================================
   6. SKILL BARS — Animación al entrar en viewport
================================================================ */
const initSkillBars = () => {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const animateBars = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.dataset.width || '0';
        // Pequeño delay para que la transición CSS sea visible
        requestAnimationFrame(() => {
          fill.style.width = `${width}%`;
        });
        observer.unobserve(fill);
      }
    });
  };

  const observer = new IntersectionObserver(animateBars, {
    threshold: 0.2,
  });

  fills.forEach(fill => observer.observe(fill));
};

/* ================================================================
   7. COUNTERS — Contadores animados en "Sobre mí"
================================================================ */
const initCounters = () => {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const animateCounter = (el, target, duration = 1500) => {
    const start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: ease-out-quart
      const ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(ease * (target - start) + start);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
};

/* ================================================================
   8. FORMULARIO DE CONTACTO — Validación JS
================================================================ */
const initContactForm = () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  /* --- Validadores por campo --- */
  const validators = {
    contactName: {
      validate: (val) => val.trim().length >= 2,
      message: 'El nombre debe tener al menos 2 caracteres.',
    },
    contactEmail: {
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      message: 'Ingresa un correo electrónico válido.',
    },
    contactSubject: {
      validate: (val) => val.trim().length >= 3,
      message: 'El asunto debe tener al menos 3 caracteres.',
    },
    contactMessage: {
      validate: (val) => val.trim().length >= 10,
      message: 'El mensaje debe tener al menos 10 caracteres.',
    },
  };

  /**
   * Valida un campo y actualiza el UI.
   * @param {HTMLElement} input
   * @returns {boolean}
   */
  const validateField = (input) => {
    if (!input) return true;
    const id = input.id;
    const errorEl = document.getElementById(`${id.replace('contact', '').toLowerCase()}Error`);
    const rule = validators[id];

    if (!rule) return true;

    const isValid = rule.validate(input.value || '');

    if (!isValid) {
      input.classList.add('error');
      if (errorEl) errorEl.textContent = rule.message;
    } else {
      input.classList.remove('error');
      if (errorEl) errorEl.textContent = '';
    }

    return isValid;
  };

  // Validación en tiempo real (on blur)
  Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) validateField(input);
      });
    }
  });

  /* --- Submit --- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Valida todos los campos
    const inputs = Object.keys(validators)
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const allValid = inputs.map(input => validateField(input)).every(Boolean);

    if (!allValid) return;

    // Estado cargando
    const submitBtn   = form.querySelector('.btn-submit');
    const btnText     = submitBtn.querySelector('.btn-text');
    const btnLoading  = submitBtn.querySelector('.btn-loading');
    const feedbackEl  = document.getElementById('formFeedback');

    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    feedbackEl.className = 'form-feedback d-none';

    try {
      /*
       * INTEGRACIÓN CON BACKEND (.NET / Razor Pages):
       * Descomenta y ajusta la URL según tu endpoint real.
       *
       * const formData = new FormData(form);
       * const response = await fetch('/api/contact', {
       *   method: 'POST',
       *   headers: { 'Content-Type': 'application/json' },
       *   body: JSON.stringify(Object.fromEntries(formData)),
       * });
       * if (!response.ok) throw new Error('Error del servidor');
       */

      // Simulación de envío exitoso (2 segundos)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Éxito
      feedbackEl.textContent = '✅ ¡Mensaje enviado! Te responderé muy pronto.';
      feedbackEl.classList.remove('d-none');
      feedbackEl.classList.add('success');
      form.reset();

    } catch (err) {
      // Error
      feedbackEl.textContent = '❌ Hubo un error al enviar. Intenta nuevamente o escríbeme directo al email.';
      feedbackEl.classList.remove('d-none');
      feedbackEl.classList.add('error-msg');
      console.error('Contact form error:', err);

    } finally {
      submitBtn.disabled = false;
      btnText.classList.remove('d-none');
      btnLoading.classList.add('d-none');

      // Auto-oculta feedback después de 6 segundos
      setTimeout(() => {
        feedbackEl.className = 'form-feedback d-none';
      }, 6000);
    }
  });
};

/* ================================================================
   9. BOTÓN VOLVER ARRIBA
================================================================ */
const initBackToTop = () => {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ================================================================
   10. AÑO DINÁMICO EN EL FOOTER
================================================================ */
const initFooterYear = () => {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
};

/* ================================================================
   11. UTILIDAD — Smooth scroll para todos los anchors internos
================================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
