import React, { useLayoutEffect, useRef } from 'react';
import { Scan, ShieldCheck, Layers, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Differentiators = () => {
  const sectionRef = useRef(null);

  const cards = [
    {
      icon: Scan,
      title: "Odontologia Digital",
      text: "Escaneamento intraoral 3D para planejamentos mais rápidos e previsíveis (sem aquelas massas desconfortáveis)."
    },
    {
      icon: ShieldCheck,
      title: "Conforto em 1º Lugar",
      text: "Ambiente projetado para reduzir a ansiedade, com opções de sedação consciente."
    },
    {
      icon: Layers,
      title: "Atendimento Integrado",
      text: "Todas as especialidades em um só lugar, da prevenção à reabilitação oral complexa."
    },
    {
      icon: Award,
      title: "Materiais Premium",
      text: "Trabalhamos apenas com as melhores marcas mundiais de implantes e porcelanas."
    }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.diff-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-off-white clip-diagonal-top py-24 md:py-32 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display italic font-bold text-4xl md:text-[50px] leading-tight flex flex-col items-center justify-center">
            <span className="text-navy">Tecnologia e Empatia</span>
            <span className="text-gold">a serviço da sua saúde.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className="diff-card group bg-white rounded-[2rem] border border-navy/10 shadow-premium p-8 md:p-10 transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-2 hover:border-gold hover:shadow-gold"
            >
              <div className="w-11 h-11 rounded-full bg-silver-light flex items-center justify-center mb-6">
                <card.icon className="text-navy w-5 h-5 shrink-0" strokeWidth={2.5} />
              </div>
              <h3 className="font-sans font-bold text-navy text-xl mb-3">{card.title}</h3>
              <p className="font-sans font-light text-warm-gray text-base leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Differentiators;
