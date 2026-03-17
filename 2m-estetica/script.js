// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Fecha menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ========== SCROLL REVEAL (Intersection Observer) ==========
const revealElements = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if(entry.target.dataset.delay) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay);
      } else {
        entry.target.classList.add('visible');
      }
      observer.unobserve(entry.target); 
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// ========== FILTRO DE TRATAMENTOS ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const tratCards = document.querySelectorAll('.tratamento-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active da atual
    filterBtns.forEach(b => b.classList.remove('active'));
    // Add active na clicada
    btn.classList.add('active');
    
    const filterValue = btn.getAttribute('data-filter');
    
    tratCards.forEach(card => {
      // reseta animação do card
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.classList.remove('visible'); // caso estivesse visivel pelo scroll reveal inicial
      
      if (filterValue === 'todos' || card.classList.contains(filterValue)) {
        card.classList.remove('hide');
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// ========== SLIDER DE DEPOIMENTOS ==========
const track = document.getElementById('testimonialTrack');
const nextBtn = document.getElementById('testNext');
const prevBtn = document.getElementById('testPrev');
const dotsContainer = document.getElementById('testDots');

if (track) {
  const slides = document.querySelectorAll('.testimonial-slide');
  let currentIndex = 0;
  let autoPlayInterval;
  
  // Criar Dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('test-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = document.querySelectorAll('.test-dot');

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetAutoPlay();
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  // Touch Swipe Handling
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, {passive: true});

  track.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, {passive: true});

  function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextSlide();
    if (touchEndX > touchStartX + 50) prevSlide();
    resetAutoPlay();
  }

  startAutoPlay();
}

// ========== FORMULÁRIO DE CONTATO (MOCK) ==========
const mainForm = document.getElementById('mainForm');
const formMessage = document.getElementById('formMessage');
const btnSubmit = document.getElementById('btnSubmit');

if (mainForm) {
  mainForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Change Button State
    const originalText = btnSubmit.innerHTML;
    btnSubmit.innerHTML = 'Enviando...';
    btnSubmit.disabled = true;
    btnSubmit.style.opacity = '0.7';

    // Simulate API Call
    setTimeout(() => {
      formMessage.style.display = 'block';
      formMessage.style.backgroundColor = 'rgba(37, 211, 102, 0.1)';
      formMessage.style.color = '#1ebd59';
      formMessage.style.border = '1px solid rgba(37, 211, 102, 0.3)';
      formMessage.innerHTML = '<strong>Recebemos sua solicitação!</strong><br>Nossa equipe entrará em contato em breve.';
      
      mainForm.reset();
      
      btnSubmit.innerHTML = originalText;
      btnSubmit.disabled = false;
      btnSubmit.style.opacity = '1';
      
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

// ========== ACTIVE NAV LINKS NO SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // Se passamos do topo da seção menos offset (menu)
    if (pageYOffset >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
}, {passive: true});
