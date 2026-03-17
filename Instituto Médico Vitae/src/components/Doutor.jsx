import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VitaeLogo from './VitaeLogo';

gsap.registerPlugin(ScrollTrigger);

const Doutor = () => {
  const sectionRef = useRef(null);
  const imgRef     = useRef(null);
  const textRef    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imgRef.current, {
        x: -50, opacity: 0, duration: 1.0, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from(textRef.current, {
        x: 50, opacity: 0, duration: 1.0, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      style={{ background: '#EEF6F6' }}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Image Column */}
        <div ref={imgRef} className="relative">
          <img
            src="/images/dr-roberto.jpg"
            alt="Dr. Roberto Salgado, médico especialista em medicina preventiva"
            loading="lazy"
            className="w-full h-[520px] object-cover"
            style={{
              borderRadius: '2.5rem',
              boxShadow: '0 16px 56px rgba(13,115,119,0.18)',
            }}
          />
          {/* Floating badge */}
          <div
            className="absolute bottom-6 right-6 flex items-center gap-3 p-4"
            style={{
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(12px)',
              borderRadius: '1.5rem',
              border: '1px solid rgba(13,115,119,0.2)',
              boxShadow: '0 4px 24px rgba(13,115,119,0.10)',
            }}
          >
            <VitaeLogo size={28} variant="color" />
            <div>
              <p className="font-nunito font-bold text-[15px] leading-none mb-1" style={{ color: '#14213D' }}>Dr. Roberto Salgado</p>
              <p className="font-mono-dm text-[10px] leading-none mb-1" style={{ color: '#0D7377', letterSpacing: '0.15em' }}>CRM-PR 00000</p>
              <p className="font-nunito font-light text-[12px]" style={{ color: '#6B7280' }}>Clínica Geral · Preventiva</p>
            </div>
          </div>
        </div>

        {/* Text Column */}
        <div ref={textRef} className="flex flex-col gap-6">
          <p className="font-mono-dm text-[11px] uppercase" style={{ color: '#0D7377', letterSpacing: '0.2em' }}>
            // SOBRE O ESPECIALISTA
          </p>
          <h2 className="font-lora leading-[1.25]" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.4rem)', fontStyle: 'italic', fontWeight: 700, color: '#14213D' }}>
            Um médico que acredita que prevenir é o maior ato de cuidar.
          </h2>
          <p className="font-nunito font-light text-[16px] leading-[1.95]" style={{ color: '#6B7280' }}>
            Com 18 anos de experiência clínica, o Dr. Roberto Salgado construiu o Instituto Vitae sobre um princípio simples: o paciente deve ser ouvido em sua totalidade. Formado em Medicina pela UEM e especialista em Medicina Preventiva, combina raciocínio clínico rigoroso com uma abordagem genuinamente humanizada para criar planos de cuidado únicos para cada pessoa.
          </p>
          {/* Quote */}
          <blockquote
            className="font-lora text-[17px] italic py-1 pl-5"
            style={{ borderLeft: '3px solid #32E0C4', color: '#14919B' }}>
            "Não trato doenças. Cuido de pessoas."
          </blockquote>
          {/* Credenciais */}
          <p className="font-mono-dm text-[12px]" style={{ color: '#0D7377', letterSpacing: '0.05em' }}>
            Medicina UEM · Especialização Preventiva · Membro SBMFC
          </p>
          {/* CTA */}
          <a
            href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Roberto%20no%20Instituto%20Vitae."
            target="_blank" rel="noopener noreferrer"
            className="self-start font-nunito font-semibold text-[15px] px-7 py-3.5 rounded-full transition-all hover:bg-teal hover:text-white"
            style={{ border: '1.5px solid #0D7377', color: '#0D7377' }}
          >
            Agendar com Dr. Roberto
          </a>
        </div>
      </div>
    </section>
  );
};

export default Doutor;
