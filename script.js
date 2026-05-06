/* =============================================
   DEV HARI MANI — PORTFOLIO JAVASCRIPT
   script.js
   ============================================= */

// =============================================
// 1. DARK MODE TOGGLE
// =============================================
const darkToggle = document.getElementById('darkToggle');
const html = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

darkToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


// =============================================
// 2. HAMBURGER / MOBILE MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


// =============================================
// 3. NAVBAR — SCROLL EFFECTS & ACTIVE LINK
// =============================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function onScroll() {
  // Add shadow when scrolled
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link based on current section
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 90;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Back to top button visibility
  backToTop.classList.toggle('visible', window.scrollY > 400);
}

window.addEventListener('scroll', onScroll, { passive: true });


// =============================================
// 4. SCROLL REVEAL ANIMATION
// =============================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));


// =============================================
// 5. STRENGTH BAR ANIMATION
// =============================================
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width;
        barObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

barFills.forEach(bar => barObserver.observe(bar));


// =============================================
// 6. GALLERY LIGHTBOX
// =============================================
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');
const galleryItems  = document.querySelectorAll('.gallery-item');

let currentIndex = 0;

// Build array of image sources
const gallerySrcs = Array.from(galleryItems).map(item => {
  // Use data-src (large) if available, else the img src
  return item.dataset.src || item.querySelector('img').src;
});

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = gallerySrcs[currentIndex];
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + gallerySrcs.length) % gallerySrcs.length;
  lightboxImg.src = gallerySrcs[currentIndex];
}

function showNext() {
  currentIndex = (currentIndex + 1) % gallerySrcs.length;
  lightboxImg.src = gallerySrcs[currentIndex];
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

// Close on backdrop click
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   showPrev();
  if (e.key === 'ArrowRight')  showNext();
});


// =============================================
// 7. CONTACT FORM
// =============================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Simple validation
  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Simulate form submission
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    formSuccess.style.display = 'block';
    submitBtn.textContent = 'Send Message 🚀';
    submitBtn.disabled = false;

    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 1200);
});


// =============================================
// 8. BACK TO TOP
// =============================================
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =============================================
// 9. SMOOTH SCROLLING FOR NAV LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// =============================================
// 10. HERO TYPING EFFECT (optional flair)
// =============================================
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const lines = [
    'BBA Student · <span class="accent">Marketing Specialist</span>',
    'Aspiring Entrepreneur · <span class="accent">Business Builder</span>',
    'Cricket Enthusiast · <span class="accent">MIT Scholar</span>',
  ];
  let lineIndex = 0;

  setInterval(() => {
    lineIndex = (lineIndex + 1) % lines.length;
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(8px)';

    setTimeout(() => {
      heroTitle.innerHTML = lines[lineIndex];
      heroTitle.style.opacity = '1';
      heroTitle.style.transform = 'translateY(0)';
    }, 400);
  }, 3500);

  // Add smooth transition style
  heroTitle.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
}


// =============================================
// 11. ACHIEVEMENT CARD TILT EFFECT
// =============================================
document.querySelectorAll('.achievement-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width  / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    const rotX = -(y / rect.height) * 6;
    const rotY =  (x / rect.width)  * 6;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// =============================================
// 12. INIT — run on page load
// =============================================
window.addEventListener('DOMContentLoaded', () => {
  onScroll(); // initialise scroll state
  console.log('👋 Portfolio by Dev Hari Mani — MIT BBA Marketing');
});
