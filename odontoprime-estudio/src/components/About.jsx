import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.about-img', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      });

      gsap.from('.about-text', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%'
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="sobre" ref={sectionRef} className="bg-navy clip-diagonal py-24 md:py-32 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 items-center">
        
        {/* Left Column (Image) */}
        <div className="about-img relative block mt-8 md:mt-0">
          <img
            src="/images/dr-carlos.jpg"
            alt="Dr. Carlos E. Ferraz"
            className="w-full h-auto object-cover rounded-[2rem] shadow-gold/20"
            style={{ boxShadow: '0 16px 64px rgba(184,150,12,0.2)' }}
            loading="lazy"
          />
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -right-6 md:-right-8 bg-navy-mid/80 backdrop-blur-md rounded-[1rem] p-5 shadow-premium border border-white/5">
            <h4 className="font-sans font-semibold text-white text-sm mb-1">Dr. Carlos E. Ferraz</h4>
            <div className="font-mono text-[10px] text-silver tracking-[0.15em] mb-2 uppercase">CRO-SP 00000</div>
            <p className="font-sans font-light text-[12px] text-silver">Implantodontia & Estética</p>
          </div>
        </div>

        {/* Right Column (Text) */}
        <div className="about-text flex flex-col items-start text-left pt-6 md:pt-0">
          <span className="font-mono text-[11px] text-gold tracking-[0.2em] mb-6 uppercase">
            // SOBRE O ESPECIALISTA
          </span>
          <h2 className="font-display italic font-bold text-4xl md:text-[40px] text-white leading-tight mb-8">
            Especialista em transformar sorrisos e devolver confiança.
          </h2>
          <p className="font-sans font-light text-base md:text-[16px] text-silver-light leading-[1.9] mb-8">
            Sob a direção do Dr. Carlos Eduardo Ferraz, a OdontoPrime Studio combina tecnologia de ponta com um atendimento humanizado e preciso. Com mais de 14 anos dedicados à implantodontia e à estética dental, cada tratamento é planejado digitalmente para resultados previsíveis, naturais e duradouros.
          </p>
          
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-gold mb-10">
            <span>Implantodontia</span>
            <span className="text-gold/50">·</span>
            <span>Estética Dental</span>
            <span className="text-gold/50">·</span>
            <span>Invisalign Certificado</span>
          </div>

          <button className="bg-transparent border border-gold text-gold font-sans font-medium text-base px-8 py-4 rounded-full hover:bg-gold/10 transition-colors duration-300">
            Agendar com Dr. Carlos
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
