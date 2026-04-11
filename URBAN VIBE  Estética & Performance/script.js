/**
 * URBAN VIBE | Estética & Performance
 * Script Principal
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- LOAD LOCAL IMAGES COM SKELETON REVEAL ---
  const apiImages = document.querySelectorAll('.api-image');
  
  apiImages.forEach(img => {
    if (img.complete) {
      revealImage(img);
    } else {
      img.addEventListener('load', () => revealImage(img));
    }
  });

  function revealImage(imgElement) {
    imgElement.classList.add('loaded');
    const loader = imgElement.parentElement;
    if(loader && loader.classList.contains('skeleton-loader')) {
      loader.classList.remove('skeleton-loader');
    }
  }

  // --- CUSTOM CURSOR ---
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  
  let ringX = mouseX;
  let ringY = mouseY;
  
  // Apenas ativar se não for mobile
  if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Dot segue instantaneamente
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });
    
    // Lerp no Ring
    const lerp = (start, end, amt) => (1 - amt) * start + amt * end;
    
    function renderCursor() {
      ringX = lerp(ringX, mouseX, 0.12);
      ringY = lerp(ringY, mouseY, 0.12);
      
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      
      requestAnimationFrame(renderCursor);
    }
    renderCursor();
    
    // Efeitos Hover
    const linksAndBtns = document.querySelectorAll('a, button, select, input, textarea');
    linksAndBtns.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover-active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover-active'));
    });
    
    const imageHoverEls = document.querySelectorAll('.api-image, .ambiente-img-container, .skeleton-loader');
    imageHoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('image-hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('image-hover'));
    });
    
    // Click Feedback
    document.addEventListener('mousedown', () => cursorDot.classList.add('cursor-click-effect'));
    document.addEventListener('mouseup', () => {
      setTimeout(() => cursorDot.classList.remove('cursor-click-effect'), 150);
    });
  }


  // --- NAVBAR SCROLL & PROGRESS BAR ---
  const navbar = document.querySelector('.navbar');
  const progressBar = document.querySelector('.scroll-progress-bar');
  
  window.addEventListener('scroll', () => {
    // Navbar
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Progress Bar
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalScroll) * 100;
    progressBar.style.width = `${progress}%`;
  });


  // --- HERO ANIMATION ON LOAD ---
  setTimeout(() => {
    const reveals = document.querySelectorAll('.hero-title .reveal-inner');
    reveals.forEach((el, index) => {
      setTimeout(() => {
        el.style.transform = 'translateY(0)';
        el.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      }, index * 100 + 300); // Stagger 0.1s com delay base de 300ms
    });
    
    // Incrementar Numero Hero
    const heroCounter = document.querySelector('.hero-stats .counter');
    animateCounter(heroCounter, 847, 2000);
  }, 100);


  // --- INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };
  
  const fadeUpSections = document.querySelectorAll('.fade-up-section');
  
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Delay para elementos filhos (stagger leve genérico pode ser feito via CSS ou aqui)
        entry.target.classList.add('is-visible');
        
        // Se a seção for a de Stats, anima contadores
        if (entry.target.id === 'stats') {
          const counters = entry.target.querySelectorAll('.counter');
          counters.forEach(c => animateCounter(c, parseInt(c.getAttribute('data-target')), 1500));
        }
        
        // Desobserva para animar apenas uma vez
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  fadeUpSections.forEach(sec => sectionObserver.observe(sec));


  // --- COUNTER HELPERS ---
  function animateCounter(element, target, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * target);
      element.innerText = currentVal;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.innerText = target;
      }
    };
    window.requestAnimationFrame(step);
  }

});
