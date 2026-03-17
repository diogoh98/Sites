import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Sobre() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sobre-text', {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      });

      gsap.from('.sobre-image', {
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      });
      
      gsap.from('.sobre-badge', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="sobre"
      ref={sectionRef}
      className="w-full bg-off-white py-24 md:py-32 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Text Column */}
        <div className="sobre-text w-full lg:w-[50%] flex flex-col items-start z-10">
          <span className="font-mono text-[11px] text-rose-gold tracking-[0.2em] uppercase mb-6 bg-rose-gold/10 px-3 py-1 rounded-full">
            // Sobre a Clínica
          </span>
          <h2 className="font-cormorant italic font-bold text-4xl md:text-[52px] text-charcoal leading-[1.1] mb-8">
            O Seu Refúgio de Autocuidado em Maringá
          </h2>
          <div className="font-jost font-light text-[17px] text-warm-gray leading-[1.8] space-y-6 mb-10">
            <p>
              Acreditamos que a verdadeira beleza não é construída, mas revelada. Sob a direção clínica da Dra. Marina Albuquerque, a Lumina Estética & Bem-Estar nasceu com um propósito claro: oferecer tratamentos de altíssimo padrão científico aliando acolhimento, tecnologia e resultados naturais.
            </p>
            <p>
              Cada detalhe do nosso ambiente foi pensado para desconectar você da rotina e reconectá-la com a sua melhor versão. Nossa abordagem é sempre individualizada: avaliamos a sua anatomia, escutamos seus desejos e estruturamos protocolos precisos.
            </p>
          </div>
          
          <a 
            href="#tratamentos"
            className="group flex items-center gap-3 px-8 py-4 border border-rose-gold text-rose-gold-dark rounded-[2rem] font-jost hover:bg-rose-gold hover:text-white hover:border-transparent transition-all duration-300"
          >
            Saiba mais sobre nós
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Image Column */}
        <div className="sobre-image w-full lg:w-[50%] relative">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(196,149,106,0.15)] aspect-[4/5] max-w-[500px] ml-auto">
            <img 
              src="/images/procedimento.jpg" 
              alt="Dra. Marina em procedimento" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          
          {/* Floating Badge */}
          <div className="sobre-badge absolute -bottom-8 md:bottom-12 -left-4 md:-left-12 glass-panel p-5 rounded-[1.5rem] flex items-center gap-4 z-20">
            <div className="w-12 h-12 bg-rose-gold/10 rounded-full flex items-center justify-center border border-rose-gold/20 shrink-0">
              <img src="/images/logo.png" alt="Lumina Info" className="w-6 h-6 object-contain opacity-80" />
            </div>
            <div className="flex flex-col">
              <span className="font-jost font-semibold text-[16px] text-charcoal">Dra. Marina Albuquerque</span>
              <span className="font-mono text-[11px] text-warm-gray uppercase mt-1">Biomédica Esteta · CRBio 00000-00</span>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
