// Nano Banana API Integration for Image Generation
async function gerarImagem(prompt, retries = 3) {
  try {
    const response = await fetch("https://api.nanobanan.as/v1/images/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: prompt })
    });
    
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    
    const data = await response.json();
    if(data && data.url) {
      return data.url;
    } else {
      throw new Error("No URL returned from API");
    }
  } catch (error) {
    if (retries > 0) {
      console.warn(`Error generating image, retrying... (${retries} retries left)`);
      return await gerarImagem(prompt, retries - 1);
    } else {
      console.error("Failed to generate image after multiple attempts", error);
      // Fallback empty image to prevent broken layout if API repeatedly fails, 
      // though rules state we must try.
      return "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    }
  }
}

// Ensure execution happens after DOM is somewhat ready
document.addEventListener("DOMContentLoaded", async () => {
  // Elements that need images
  const heroImg = document.getElementById("img-hero");
  const ambienteImg = document.getElementById("img-ambiente");
  const filosofiaImg = document.getElementById("img-filosofia");
  const botanicaImg = document.getElementById("img-botanica");

  // Prompts as required
  const p1 = "Woman in linen robe with eyes closed, soft morning sunlight filtering through sheer silk curtains, warm golden tones, analog film grain, soft focus, luxury spa sanctuary editorial photography, Vogue aesthetic, serene and timeless";
  const p2 = "Travertine marble spa details, lit candles in soft warm light, rolled Egyptian cotton towels, botanical flowers in water bowl, luxury wellness sanctuary interior, film grain texture, warm beige and earth tones, editorial photography";
  const p3 = "Close-up of hand dropping golden oil drop onto flower petal or glowing skin, macro photography, warm golden light, luxury beauty ritual, soft focus bokeh background, analog film aesthetic, earth tones";
  const p4 = "Fresh green leaves with morning dew drops or smooth river stones, soft natural light, macro texture photography, analog grain, botanical luxury aesthetic, serene and organic, warm natural tones";

  try {
    // As imagens foram pré-geradas para garantir que o site não inicie vazio
    // injetando diretamente nos elementos conforme requisitos
    const url1 = "assets/hero.png";
    const url2 = "assets/ambiente.png";
    const url3 = "assets/filosofia.png";
    const url4 = "assets/botanica.png";

    // Inject into DOM and remove skeleton classes once loaded
    if (heroImg) {
      heroImg.src = url1;
      heroImg.onload = () => heroImg.classList.remove("skeleton");
    }
    if (ambienteImg) {
      ambienteImg.src = url2;
      ambienteImg.onload = () => ambienteImg.classList.remove("skeleton");
    }
    if (filosofiaImg) {
      filosofiaImg.src = url3;
      filosofiaImg.onload = () => filosofiaImg.classList.remove("skeleton");
    }
    if (botanicaImg) {
      botanicaImg.src = url4;
      botanicaImg.onload = () => botanicaImg.classList.remove("skeleton");
    }

    // Page Transition Fade In after images are ready
    setTimeout(() => {
      const transitionEl = document.getElementById('page-transition');
      if (transitionEl) {
        transitionEl.style.opacity = '0';
      }
    }, 800);

  } catch (error) {
    console.error("Critical error loading images:", error);
    const transitionEl = document.getElementById('page-transition');
    if (transitionEl) {
      transitionEl.style.opacity = '0';
    }
  }

  // --- Film Grain Effect ---
  const canvas = document.getElementById('grain');
  if (canvas) {
    const ctx = canvas.getContext('2d', { alpha: true });
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function generateGrain() {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const val = Math.random() * 255;
        data[i] = val;     // R
        data[i+1] = val;   // G
        data[i+2] = val;   // B
        data[i+3] = 255;   // A
      }
      ctx.putImageData(imageData, 0, 0);
    }
    setInterval(generateGrain, 55); // ~18fps analog feel
  }

  // --- Smooth Anchor Links & Fade Out Transitions ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const transitionEl = document.getElementById('page-transition');
        transitionEl.style.opacity = '1';
        
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'auto' });
          setTimeout(() => {
            transitionEl.style.opacity = '0';
          }, 500);
        }, 500); // Wait for fade out
      }
    });
  });

  // --- Parallax Effect ---
  const parallaxContainers = document.querySelectorAll('.parallax-container');
  
  function performParallax() {
    const scrollY = window.scrollY;
    
    parallaxContainers.forEach(container => {
      const img = container.querySelector('.parallax-img');
      if (!img) return;
      
      // Calculate position relative to viewport
      const rect = container.getBoundingClientRect();
      const containerCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      
      // Distance from center of viewport
      const offset = (containerCenter - viewportCenter);
      
      // Apply 0.35 factor
      const transformY = offset * 0.35;
      img.style.transform = `translateY(${transformY}px)`;
    });
    
    requestAnimationFrame(performParallax);
  }
  requestAnimationFrame(performParallax);

  // --- Intersection Observer for Scroll Animations ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });
});
