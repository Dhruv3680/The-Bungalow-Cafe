/* ===================================
   THE BUNGALOW CAFE - Main JavaScript
   =================================== */

// ===================================
// Navbar scroll effect
// ===================================
const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ===================================
// Mobile hamburger menu
// ===================================
const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// ===================================
// Scroll-triggered animations (IntersectionObserver)
// ===================================
const animateEls = document.querySelectorAll('.animate, .animate-left, .animate-right');

if (animateEls.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '200px 0px 0px 0px' });

  animateEls.forEach(el => observer.observe(el));
}

// ===================================
// Active nav link based on current page
// ===================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ===================================
// Smooth parallax on hero bg
// ===================================
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
  }, { passive: true });
}

// ===================================
// Counter animation for hero stats / numbers
// ===================================
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 25);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => statObserver.observe(el));

// ===================================
// Gallery lightbox
// ===================================
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img && lightbox && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===================================
// Menu tabs
// ===================================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuSections = document.querySelectorAll('.menu-section');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    menuSections.forEach(section => {
      section.classList.remove('active');
      if (section.id === target) section.classList.add('active');
    });
  });
});

// ===================================
// Reserve Table Modal
// ===================================
const reserveModal = document.querySelector('#reserveModal');
const reserveBtns = document.querySelectorAll('[data-action="reserve"]');
const reserveClose = document.querySelector('#reserveModalClose');

reserveBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (reserveModal) {
      reserveModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
});

if (reserveClose) {
  reserveClose.addEventListener('click', closeReserveModal);
}

if (reserveModal) {
  reserveModal.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserveModal();
  });
}

function closeReserveModal() {
  if (reserveModal) {
    reserveModal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ===================================
// Reserve form submission
// ===================================
const reserveForm = document.querySelector('#reserveForm');
if (reserveForm) {
  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = reserveForm.querySelector('button[type="submit"]');
    btn.textContent = '✓ Request Sent!';
    btn.style.background = 'var(--color-green)';
    setTimeout(() => {
      closeReserveModal();
      btn.textContent = 'Confirm Reservation';
      btn.style.background = '';
    }, 2000);
  });
}

// ===================================
// Scroll to top button
// ===================================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scrollTop';
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: var(--color-primary);
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(107,66,38,0.35);
  transition: all 0.3s ease;
  opacity: 0;
  pointer-events: none;
  z-index: 900;
`;
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollTopBtn.style.opacity = '1';
    scrollTopBtn.style.pointerEvents = 'auto';
  } else {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
  }
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
