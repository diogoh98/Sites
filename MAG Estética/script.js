document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. CUSTOM CURSOR
       ========================================= */
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Animação do cursor em elementos clicáveis
    const clickables = document.querySelectorAll('a, button, input, select, textarea');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.backgroundColor = 'transparent';
            cursor.style.border = '1px solid var(--c-gold)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'var(--c-gold)';
            cursor.style.border = 'none';
        });
    });

    /* =========================================
       2. SCROLL PROGRESS BAR & NAVBAR
       ========================================= */
    const progressBar = document.querySelector('.scroll-progress');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Progress Bar
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercentage + '%';

        // Navbar blur effect
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       3. MENU MOBILE TOGGLE
       ========================================= */
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Transforms hamburger to X implicitly by changing span classes if we wanted, 
        // but here we just toggle visibility
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    /* =========================================
       4. INTERSECTION OBSERVER (Scroll Animations)
       ========================================= */
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve once animated
                // observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animateElements.forEach(el => observer.observe(el));

});
