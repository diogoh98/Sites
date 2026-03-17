// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ========== HERO PARTICLES ==========
const particlesContainer = document.getElementById('particles');

function createParticle() {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  const size = Math.random() * 6 + 2;
  const x = Math.random() * 100;
  const duration = Math.random() * 15 + 8;
  const delay = Math.random() * 8;

  particle.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${x}%;
    animation-duration: ${duration}s;
    animation-delay: -${delay}s;
    opacity: ${Math.random() * 0.6 + 0.1};
  `;
  particlesContainer.appendChild(particle);
}

for (let i = 0; i < 50; i++) {
  createParticle();
}

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay ? parseInt(entry.target.dataset.delay) : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ========== COUNTER ANIMATION ==========
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const startVal = 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(startVal + (target - startVal) * eased);
    el.textContent = (suffix === '%' ? current : '+' + current.toLocaleString('pt-BR')) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat strong');
      stats.forEach(stat => {
        const text = stat.textContent;
        if (text.includes('5.000')) animateCounter(stat, 5000);
        else if (text.includes('15')) {
          // Years counter
          let start = performance.now();
          const animate = (time) => {
            const progress = Math.min((time - start) / 1800, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            stat.textContent = Math.floor(15 * eased) + '+';
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
        else if (text.includes('98')) animateCounter(stat, 98, '%');
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ========== DEPOIMENTOS SLIDER ==========
const track = document.getElementById('depTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

if (track) {
  const cards = track.querySelectorAll('.depoimento-card');
  const total = cards.length;
  let current = 0;
  let autoSlide;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function updateSlider() {
    const cardWidth = cards[0].offsetWidth + 24; // gap
    const visibleCards = window.innerWidth <= 768 ? 1 : 2;
    const maxIndex = total - visibleCards;
    const clamped = Math.min(current, maxIndex);
    track.style.transform = `translateX(-${clamped * cardWidth}px)`;

    dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    const visibleCards = window.innerWidth <= 768 ? 1 : 2;
    const maxIndex = total - visibleCards;
    current = Math.max(0, Math.min(index, maxIndex));
    updateSlider();
    resetAutoSlide();
  }

  function nextSlide() {
    const visibleCards = window.innerWidth <= 768 ? 1 : 2;
    current = (current + 1) % (total - visibleCards + 1);
    updateSlider();
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 4500);
  }

  prevBtn.addEventListener('click', () => {
    const visibleCards = window.innerWidth <= 768 ? 1 : 2;
    current = current === 0 ? total - visibleCards : current - 1;
    updateSlider();
    resetAutoSlide();
  });

  nextBtn.addEventListener('click', () => nextSlide());

  // Touch/Swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else {
        const visibleCards = window.innerWidth <= 768 ? 1 : 2;
        current = current === 0 ? total - visibleCards : current - 1;
        updateSlider();
      }
      resetAutoSlide();
    }
  }, { passive: true });

  window.addEventListener('resize', updateSlider);
  resetAutoSlide();
}

// ========== FORM SUBMIT ==========
const form = document.getElementById('contatoForm');
const formBtn = document.getElementById('formBtn');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    formBtn.textContent = 'Enviando...';
    formBtn.style.opacity = '0.7';
    formBtn.disabled = true;

    setTimeout(() => {
      form.style.opacity = '0';
      form.style.transform = 'translateY(-10px)';
      form.style.transition = '0.4s ease';
      setTimeout(() => {
        form.style.display = 'none';
        formSuccess.classList.add('visible');
        formSuccess.style.animation = 'fadeUp 0.6s ease forwards';
      }, 400);
    }, 1600);
  });
}

// ========== SMOOTH ACTIVE NAV ==========
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
}, { passive: true });

// ========== REVEAL STAGGER FOR GRIDS ==========
document.querySelectorAll('.servico-card, .diferencial-item, .membro-card').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 80}ms`;
});
