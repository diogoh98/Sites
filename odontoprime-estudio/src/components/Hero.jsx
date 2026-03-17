import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Entry Animation
      gsap.from('.hero-anim', {
        y: 40,
        opacity: 0,
        duration: 1.0,
        stagger: 0.13,
        ease: 'power2.out',
        delay: 0.2
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="início" className="relative w-full h-[100dvh] overflow-hidden flex items-end">
      {/* Background Image */}
      <img
        src="/images/dr-carlos.jpg"
        alt="Dr. Carlos Eduardo Ferraz no consultório da OdontoPrime Studio"
        className="absolute inset-0 w-full h-full object-cover object-[center_top]"
        priority="true"
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/55 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:pl-16 pb-16 md:pb-24 flex flex-col items-start text-left">
        <span className="hero-anim font-mono text-[11px] text-gold tracking-[0.4em] uppercase mb-4 md:mb-6 block">
          ODONTOPRIME STUDIO
        </span>
        
        <h1 className="hero-anim font-display italic font-bold text-[46px] md:text-[78px] text-white leading-[1.1] mb-1">
          Transformamos Sorrisos.
        </h1>
        <h1 className="hero-anim font-display italic font-bold text-[46px] md:text-[78px] text-gold leading-[1.1] mb-6 md:mb-8">
          Mudamos Vidas.
        </h1>
        
        <p className="hero-anim font-sans font-light text-[17px] text-silver-light max-w-full md:max-w-[500px] leading-[1.8] mb-10">
          Odontologia digital de precisão, conforto absoluto e resultados que elevam sua autoestima. Experimente o padrão Prime de cuidado.
        </p>
        
        <div className="hero-anim flex flex-col sm:flex-row gap-4 mb-12">
          <button className="bg-gold text-navy font-sans font-semibold text-base px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
            Agendar minha avaliação
          </button>
          <button className="bg-transparent border border-white text-white font-sans font-medium text-base px-8 py-4 rounded-full hover:bg-white/10 transition-colors duration-300">
            Conhecer a Clínica
          </button>
        </div>
        
        {/* Micro-confiança */}
        <div className="hero-anim flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] text-silver tracking-[0.15em]">
          <span>✦ Scanner Intraoral 3D</span>
          <span>✦ Sedação Consciente</span>
          <span>✦ Av. Paulista, SP</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
