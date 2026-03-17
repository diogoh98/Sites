// ========== NAVBAR SCROLL & MENU MOB ===========
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Efeito de sombra e blur na rolagem
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Menu Mobile
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ========== SCROLL REVEAL ANIMATIONS ==========
const revealElements = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.1,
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

// ========== FAQ ACCORDION ==========
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
  const btn = item.querySelector('.accordion-btn');
  
  btn.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    
    // Fecha todos
    accordionItems.forEach(acc => acc.classList.remove('active'));
    
    // Abre se não estava ativo
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ========== FORMULÁRIO DE CONTATO MOCK ==========
const contactForm = document.getElementById('contactForm');
const formReturn = document.getElementById('formReturn');
const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Enviando...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.8';

    // Simula a requisição
    setTimeout(() => {
      formReturn.style.display = 'block';
      contactForm.reset();
      
      submitBtn.innerText = originalText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      
      // Some após 4 segundos
      setTimeout(() => {
        formReturn.style.display = 'none';
      }, 4000);
    }, 1200);
  });
}

// ========== ATIVAÇÃO DE LINKS PELO SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    // Ponto de tolerância do topo da tela
    if (pageYOffset >= (sectionTop - 150)) {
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
