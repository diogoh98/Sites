import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldPlus, Clock, Activity, HeartPulse } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    icon: <ShieldPlus size={22} />,
    title: 'Medicina Preventiva',
    body: 'Foco em evitar doenças antes que elas apareçam, através de check-ups detalhados e mudança de estilo de vida.',
  },
  {
    icon: <Clock size={22} />,
    title: 'Tempo de Consulta',
    body: 'Acreditamos em consultas sem pressa. Tempo para ouvir sua história, entender seus sintomas e tirar todas as suas dúvidas.',
  },
  {
    icon: <Activity size={22} />,
    title: 'Visão Integral',
    body: 'O corpo humano funciona como um todo. Nossos diagnósticos conectam sintomas físicos, emocionais e hábitos de vida.',
  },
  {
    icon: <HeartPulse size={22} />,
    title: 'Acompanhamento Contínuo',
    body: 'Estamos com você em todas as etapas, desde o diagnóstico até o tratamento e a manutenção da saúde.',
  },
];

const Abordagem = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.abordagem-heading', {
        opacity: 0, y: 30, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
      gsap.from('.abordagem-card', {
        opacity: 0, y: 40, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: '.abordagem-grid', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: '#F7FAFA' }}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="abordagem-heading text-center mb-16">
          <p className="font-mono-dm text-[11px] uppercase mb-4" style={{ color: '#0D7377', letterSpacing: '0.2em' }}>
            // NOSSA ABORDAGEM
          </p>
          <h2 className="font-lora leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontStyle: 'italic', fontWeight: 700 }}>
            <span style={{ color: '#14213D' }}>Por que confiar sua saúde </span>
            <span style={{ color: '#0D7377' }}>ao Instituto Vitae?</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="abordagem-grid grid grid-cols-1 md:grid-cols-2 gap-7">
          {CARDS.map((c, i) => (
            <div
              key={i}
              className="abordagem-card group bg-white p-8 transition-all duration-300 cursor-default"
              style={{
                borderRadius: '2rem',
                border: '1px solid rgba(13,115,119,0.10)',
                boxShadow: '0 4px 20px rgba(13,115,119,0.06)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.border = '1px solid rgba(13,115,119,0.35)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(13,115,119,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.border = '1px solid rgba(13,115,119,0.10)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(13,115,119,0.06)';
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center rounded-full"
                     style={{ width: 44, height: 44, background: '#E0F4F4', color: '#0D7377', flexShrink: 0 }}>
                  {c.icon}
                </div>
                <h3 className="font-nunito font-bold text-[18px]" style={{ color: '#14213D' }}>{c.title}</h3>
              </div>
              <p className="font-nunito font-light text-[15px] leading-relaxed" style={{ color: '#6B7280' }}>
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Abordagem;
