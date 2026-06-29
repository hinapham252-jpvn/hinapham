// ===== COUNTDOWN TIMER =====
function updateCountdown() {
  const end = new Date();
  end.setDate(end.getDate() + 2);
  end.setHours(23, 59, 43, 0);

  if (!window._cdEnd) window._cdEnd = end;

  const now = new Date();
  const diff = Math.max(0, window._cdEnd - now);

  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000) / 60000);
  const secs  = Math.floor((diff % 60000) / 1000);

  const pad = n => String(n).padStart(2, '0');
  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(mins);
  document.getElementById('cd-secs').textContent  = pad(secs);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', function () {
  const links = document.getElementById('nav-links');
  links.classList.toggle('open');
  this.classList.toggle('open');
});

// Close nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
  });
});

// ===== LANGUAGE SWITCHER =====
const translations = {
  vi: {
    '.nav-links li:nth-child(1) a': 'Học Viện',
    '.nav-links li:nth-child(2) a': 'Sản Phẩm',
    '.nav-links li:nth-child(3) a': 'Đối Tác',
    '.btn-primary.nav-btn': 'Đăng ký / Đăng nhập',
  },
  en: {
    '.nav-links li:nth-child(1) a': 'Academy',
    '.nav-links li:nth-child(2) a': 'Products',
    '.nav-links li:nth-child(3) a': 'Partners',
    '.btn-primary.nav-btn': 'Sign up / Log in',
  }
};

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const ans = item.querySelector('.faq-a');
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));

  if (!isOpen) {
    btn.classList.add('open');
    ans.classList.add('open');
  }
}

// ===== FORM SUBMIT =====
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('success-modal').classList.add('open');
}

// ===== MODAL =====
function closeModal() {
  document.getElementById('success-modal').classList.remove('open');
}

// ===== BACK TO TOP =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.door-card, .course-card, .product-item, .testi-card, .testi-mini, .partner-logo, .faq-item, .about-content, .section-header'
).forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ===== SMOOTH ANCHOR SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== PARALLAX HERO BG (subtle) =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-bg');
  if (hero) {
    hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
}, { passive: true });

// ===== BOOK HOVER EFFECT =====
document.querySelectorAll('.book-fallback').forEach(book => {
  book.addEventListener('mouseenter', () => {
    book.style.transform = 'scale(1.04) rotateY(5deg)';
    book.style.transition = '0.3s ease';
    book.style.boxShadow = '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(0,212,255,0.2)';
  });
  book.addEventListener('mouseleave', () => {
    book.style.transform = '';
    book.style.boxShadow = '';
  });
});

// ===== FLOATING CONTACT TOGGLE =====
function toggleFloat() {
  document.getElementById('float-contact').classList.toggle('open');
}
// Close when clicking outside
document.addEventListener('click', (e) => {
  const fc = document.getElementById('float-contact');
  if (fc && !fc.contains(e.target)) fc.classList.remove('open');
});

// ===== PAGE LOADER =====
(function () {
  const loader = document.getElementById('page-loader');
  const fill   = document.getElementById('loader-fill');
  if (!loader) return;

  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 18 + 8;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(() => loader.classList.add('hidden'), 350);
    } else {
      fill.style.width = pct + '%';
    }
  }, 80);

  window.addEventListener('load', () => {
    pct = 100;
    fill.style.width = '100%';
    clearInterval(interval);
    setTimeout(() => loader.classList.add('hidden'), 300);
  });
})();
