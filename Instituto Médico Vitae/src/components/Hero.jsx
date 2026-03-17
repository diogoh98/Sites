import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MessageCircle } from 'lucide-react';

const Hero = () => {
  const refs = {
    tag:       useRef(null),
    line1:     useRef(null),
    line2:     useRef(null),
    line3:     useRef(null),
    subtitle:  useRef(null),
    buttons:   useRef(null),
    micro:     useRef(null),
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        [refs.tag.current, refs.line1.current, refs.line2.current, refs.line3.current,
         refs.subtitle.current, refs.buttons.current, refs.micro.current],
        { y: 36, opacity: 0, duration: 1.1, stagger: 0.11, ease: 'power2.out', delay: 0.25 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio" className="relative w-full" style={{ height: '100dvh', minHeight: '600px' }}>
      {/* Background image */}
      <img
        src="/images/dr-roberto.jpg"
        alt="Dr. Roberto Salgado em seu consultório"
        className="absolute inset-0 w-full h-full object-cover object-top"
        fetchPriority="high"
      />

      {/* Overlays */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(20,33,61,0.88) 0%, rgba(20,33,61,0.50) 55%, transparent 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,33,61,0.35) 0%, transparent 50%)' }} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end"
           style={{ paddingBottom: '6rem', paddingLeft: 'clamp(1.5rem, 5vw, 4rem)', paddingRight: '1.5rem', maxWidth: '700px' }}>

        {/* Tag */}
        <span ref={refs.tag} className="font-mono-dm uppercase text-[11px] mb-4 block"
              style={{ color: '#32E0C4', letterSpacing: '0.35em' }}>
          Instituto Médico Vitae
        </span>

        {/* Headline */}
        <h1 className="font-lora leading-tight mb-4">
          <span ref={refs.line1} className="block text-white" style={{ fontSize: 'clamp(2.6rem,6vw,5rem)', fontStyle: 'italic', fontWeight: 700 }}>
            Medicina Integrativa
          </span>
          <span ref={refs.line2} className="block" style={{ fontSize: 'clamp(2.6rem,6vw,5rem)', fontStyle: 'italic', fontWeight: 700, color: '#32E0C4' }}>
            e Cuidado Humanizado
          </span>
          <span ref={refs.line3} className="block text-white" style={{ fontSize: 'clamp(2.6rem,6vw,5rem)', fontStyle: 'italic', fontWeight: 700 }}>
            para Toda a Vida.
          </span>
        </h1>

        {/* Subtitle */}
        <p ref={refs.subtitle} className="font-nunito font-light text-white/80 mb-8 leading-[1.85]"
           style={{ fontSize: '17px', maxWidth: '520px' }}>
          No Instituto Vitae, não tratamos apenas doenças; cuidamos de você de forma integral.
          Prevenção, diagnóstico preciso e acompanhamento contínuo.
        </p>

        {/* Buttons */}
        <div ref={refs.buttons} className="flex flex-wrap gap-4 mb-8">
          <a
            href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20no%20Instituto%20Vitae."
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 font-nunito font-semibold text-white rounded-full px-7 py-3.5 hover:scale-[1.02] transition-all"
            style={{ background: '#0D7377', fontSize: '15px' }}
          >
            <MessageCircle size={18} />
            Agendar minha consulta
          </a>
          <a href="#sobre"
             className="font-nunito font-semibold text-white rounded-full px-7 py-3.5 hover:bg-white/10 transition-all"
             style={{ border: '1.5px solid rgba(255,255,255,0.6)', fontSize: '15px' }}>
            Conhecer o Instituto
          </a>
        </div>

        {/* Micro-trust */}
        <div ref={refs.micro} className="font-mono-dm" style={{ color: 'rgba(50,224,196,0.8)', fontSize: '11px', letterSpacing: '0.15em' }}>
          ✦ Medicina Preventiva &nbsp;&nbsp;✦ Consultas Sem Pressa &nbsp;&nbsp;✦ Maringá, PR
        </div>
      </div>
    </section>
  );
};

export default Hero;
