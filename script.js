/* =============================================
   MENSERVICE — JAVASCRIPT
   ============================================= */

// ---- PRELOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 700);
    }
  }, 2200);
});

// ---- CUSTOM CURSOR ----
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top  = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Scale cursor on hover
document.querySelectorAll('a, button, .service-card, .feature-item, .pillar, .step').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width  = '60px';
    ring.style.height = '60px';
    ring.style.borderColor = 'rgba(201,168,76,1)';
    dot.style.transform = 'translate(-50%,-50%) scale(2)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width  = '36px';
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(201,168,76,0.5)';
    dot.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

// Back to top click
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- PARTICLES ----
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top  = Math.random() * 100 + '%';
    p.style.animationDuration  = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay     = (Math.random() * 10) + 's';
    p.style.width  = Math.random() * 3 + 1 + 'px';
    p.style.height = p.style.width;
    container.appendChild(p);
  }
}
createParticles();

// ---- SCROLL ANIMATIONS ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in-up to all animatable elements
const animatable = document.querySelectorAll(
  '.about-grid, .service-card, .pillar, .step, .info-card, .feature-item, .exp-image-wrap, .exp-content'
);

animatable.forEach(el => {
  el.classList.add('fade-in-up');
  observer.observe(el);
});

// ---- ENQUIRY FORM (with mailto fallback) ----
const enquiryForm = document.getElementById('enquiryForm');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', function(e) {
    // Let FormSubmit handle it, but also provide a mailto fallback
    const submitBtn = document.getElementById('submitBtn');
    const btnSpan = submitBtn.querySelector('span');
    btnSpan.textContent = 'Sending…';
    submitBtn.disabled = true;

    // For demo / mailto fallback (in case FormSubmit doesn't work)
    // We'll let the form submit normally to FormSubmit.co
    // If user wants mailto directly, uncomment below:
    /*
    e.preventDefault();
    const data = new FormData(enquiryForm);
    const firstName   = data.get('First Name') || '';
    const serviceType = data.get('Service Type') || '';
    const message     = data.get('Message') || '';
    const email       = data.get('Email') || '';

    const mailtoBody = `Name: ${firstName}\nEmail: ${email}\nService: ${serviceType}\n\nMessage:\n${message}`;
    const mailtoLink = `mailto:menservice.com@gmail.com?subject=Private Enquiry - MenService&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoLink;

    btnSpan.textContent = 'Send Private Enquiry';
    submitBtn.disabled = false;
    showModal();
    enquiryForm.reset();
    */
  });
}

// ---- MODAL ----
function showModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ---- SMOOTH ANCHOR SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  });
});

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link:not(.nav-cta)');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 150;
  sections.forEach(section => {
    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      const id = section.getAttribute('id');
      navLinkEls.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--gold)'
          : '';
      });
    }
  });
});

// ---- FORM FIELD ANIMATIONS ----
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(field => {
  field.addEventListener('focus', () => {
    field.closest('.form-group').querySelector('label').style.color = 'var(--gold)';
  });
  field.addEventListener('blur', () => {
    field.closest('.form-group').querySelector('label').style.color = '';
  });
});

// ---- THANK YOU PAGE CHECK (for FormSubmit redirect) ----
// If using FormSubmit redirect, you might land on thank-you.html
// This script handles showing the modal if URL contains ?success=true
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('success') === 'true') {
  setTimeout(showModal, 800);
}

// ---- CARD TILT EFFECT ----
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = (-y / rect.height) * 8;
    const rotY = (x / rect.width) * 8;
    card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.4s ease';
  });
});

// ---- TYPEWRITER EFFECT for hero badge ----
// Already static, but add a subtle glow pulse to the title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  setInterval(() => {
    heroTitle.style.textShadow = '0 0 60px rgba(201,168,76,0.2)';
    setTimeout(() => { heroTitle.style.textShadow = ''; }, 1000);
  }, 3000);
}

// ---- ENQUIRY FORM MAILTO FALLBACK ----
// Make the form also work via mailto if FormSubmit fails
document.querySelectorAll('.info-card a[href^="mailto"]').forEach(link => {
  link.addEventListener('click', (e) => {
    // Let it open naturally
  });
});
