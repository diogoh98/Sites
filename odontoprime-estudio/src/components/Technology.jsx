import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Technology = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.tech-text', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%'
        },
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      });

      gsap.from('.tech-img', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%'
        },
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-navy clip-diagonal py-32 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
        
        {/* Left Column (Text) */}
        <div className="tech-text flex flex-col items-start pt-8 pb-8 md:pt-0">
          <span className="font-mono text-[11px] text-gold mb-5">
            // DIAGNÓSTICO DIGITAL
          </span>
          <h2 className="font-display italic font-bold text-4xl md:text-[40px] text-white leading-tight mb-8">
            Tecnologia que você vê — e sente a diferença.
          </h2>
          <p className="font-sans font-light text-[16px] text-silver-light leading-[1.9] mb-10">
            Na OdontoPrime Studio, diagnóstico e planejamento são feitos digitalmente. Usamos scanners intraorais 3D, câmeras de alta definição com zoom de até 60x e microscopia operatória para identificar problemas antes que causem dor — e para mostrar o seu resultado antes mesmo de começar.
          </p>

          <ul className="space-y-4 font-mono text-[13px] text-gold">
            <li className="flex items-center">
              <span className="mr-3">→</span> Scanner Intraoral 3D
            </li>
            <li className="flex items-center">
              <span className="mr-3">→</span> Câmera Intraoral HD 60x
            </li>
            <li className="flex items-center">
              <span className="mr-3">→</span> Microscópio Operatório
            </li>
          </ul>
        </div>

        {/* Right Column (Image) */}
        <div className="tech-img group overflow-hidden rounded-[2rem] shadow-gold/20" style={{ boxShadow: '0 16px 64px rgba(184,150,12,0.1)' }}>
          <img
            src="/images/procedimento.jpg"
            alt="Procedimento com tecnologia digital na OdontoPrime Studio"
            className="w-full h-auto object-cover transform transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
};

export default Technology;
