import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Elements to animate
      const els = ['.hero-line1', '.hero-line2', '.hero-line3', '.hero-focus', '.hero-subtitle', '.hero-btn', '.hero-trust'];
      
      gsap.from(els, {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.3
      });

      // Scroll indicator fade out
      gsap.to('.scroll-indicator', {
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom 80%',
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      id="início"
      className="relative w-full h-[100dvh] min-h-[600px] flex flex-col justify-end pb-24 px-6 md:pl-16 lg:pl-24 bg-charcoal isolation-isolate"
    >
      {/* Background Image */}
      <img 
        src="/images/dra-marina.jpg" 
        alt="Dra. Marina" 
        className="absolute inset-0 w-full h-full object-cover object-[center_top] -z-20"
      />
      
      {/* Gradients Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-off-white/85 via-off-white/40 to-transparent -z-10 w-full md:w-3/4"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent -z-10 h-1/2 top-auto"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mt-auto">
        <span className="hero-line1 block font-jost font-light text-[15px] md:text-[18px] tracking-[0.3em] text-rose-gold uppercase mb-4">
          Revele a Sua
        </span>
        
        <h1 className="flex flex-col gap-0 md:gap-1 mb-6">
          <span className="hero-line2 font-cormorant italic font-bold text-5xl md:text-7xl lg:text-[88px] text-charcoal leading-[0.9]">
            Beleza Mais
          </span>
          <span className="hero-line3 font-cormorant italic font-bold text-5xl md:text-7xl lg:text-[88px] text-rose-gold text-glow leading-[1]">
            Autêntica.
          </span>
        </h1>
        
        <p className="hero-subtitle font-jost font-light text-[16px] md:text-[17px] text-warm-gray max-w-[480px] mb-10 leading-[1.6]">
          A Lumina Estética & Bem-Estar é o seu refúgio de autocuidado avançado. Procedimentos seguros, focados inteiramente em realçar o que você já tem de mais extraordinário.
        </p>

        <a 
          href="https://wa.me/5544999990000"
          className="hero-btn group relative inline-flex items-center justify-center px-8 text-[15px] py-4 bg-rose-gold text-white font-jost rounded-[2rem] overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 mb-10"
          style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
        >
          <span className="absolute inset-0 w-full h-full bg-rose-gold-dark origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
          <span className="relative z-10 flex items-center gap-2">Agendar Avaliação</span>
        </a>

        {/* Micro-confidence */}
        <div className="hero-trust flex flex-wrap items-center gap-4 text-rose-gold-dark font-mono text-[11px] md:text-[12px] tracking-[0.1em] uppercase">
          <span><span className="text-rose-gold mr-1">✦</span> Sem lista de espera</span>
          <span className="hidden md:inline"><span className="text-rose-gold mr-1">✦</span> Resultados comprovados</span>
          <span><span className="text-rose-gold mr-1">✦</span> Maringá, PR</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-rose-gold z-10">
        <ArrowDown size={20} strokeWidth={1.5} className="animate-bounce" />
      </div>
    </section>
  );
}
