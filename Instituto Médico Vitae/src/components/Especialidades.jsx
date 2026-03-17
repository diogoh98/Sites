import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TABS = ['Check-up & Medicina Preventiva', 'Clínica Geral & Acompanhamento'];

const ESPECIALIDADES = {
  [TABS[0]]: [
    {
      num: '01',
      title: 'Check-up Executivo Integral',
      body: 'Avaliação médica completa, incluindo exames laboratoriais aprofundados, risco cardiovascular e avaliação metabólica, ideal para quem tem rotinas intensas e precisa otimizar o tempo.',
      badge: { bg: '#D1FAE5', color: '#065F46', label: 'Medicina Preventiva' },
    },
    {
      num: '02',
      title: 'Gestão do Envelhecimento Saudável',
      body: 'Protocolos personalizados para manter a vitalidade, a massa muscular e a clareza mental ao longo dos anos, focando na qualidade de vida.',
      badge: { bg: '#D1FAE5', color: '#065F46', label: 'Longevidade' },
    },
    {
      num: '03',
      title: 'Manejo de Doenças Crônicas',
      body: 'Acompanhamento contínuo e humanizado para pacientes com hipertensão, diabetes, colesterol alto e distúrbios da tireoide, buscando o equilíbrio e a prevenção de complicações.',
      badge: { bg: '#D1FAE5', color: '#065F46', label: 'Acompanhamento' },
    },
  ],
  [TABS[1]]: [
    {
      num: '01',
      title: 'Consulta de Rotina e Diagnóstico',
      body: 'Avaliação detalhada para queixas inespecíficas (dores, fadiga, alterações no sono). Nosso objetivo é investigar a raiz do problema, não apenas mascarar os sintomas.',
      badge: { bg: '#E0F4F4', color: '#0D7377', label: 'Clínica Geral' },
    },
    {
      num: '02',
      title: 'Avaliação Pré-Operatória',
      body: 'Consultas rápidas e eficientes para liberação cirúrgica, com toda a segurança e os exames necessários para garantir o sucesso do seu procedimento.',
      badge: { bg: '#E0F4F4', color: '#0D7377', label: 'Risco Cirúrgico' },
    },
    {
      num: '03',
      title: 'Medicina do Estilo de Vida',
      body: 'Orientação médica para reeducação alimentar, prescrição de exercícios físicos (em conjunto com educadores físicos) e estratégias para manejo do estresse crônico.',
      badge: { bg: '#E0F4F4', color: '#0D7377', label: 'Bem-estar' },
    },
  ],
};

const Especialidades = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const cardsRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.esp-heading', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Animate cards on tab change
  const animateCards = () => {
    gsap.from('.esp-card', {
      opacity: 0, y: 20, duration: 0.5, stagger: 0.12, ease: 'power2.out',
    });
  };

  const handleTab = (tab) => {
    setActiveTab(tab);
    setTimeout(animateCards, 20);
  };

  return (
    <section
      id="especialidades"
      ref={sectionRef}
      style={{ background: '#F7FAFA' }}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="esp-heading text-center mb-12">
          <p className="font-mono-dm text-[11px] uppercase mb-4" style={{ color: '#0D7377', letterSpacing: '0.2em' }}>
            // ÁREAS DE ATUAÇÃO
          </p>
          <h2 className="font-lora" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontStyle: 'italic', fontWeight: 700 }}>
            <span style={{ color: '#14213D' }}>Nossas Áreas </span>
            <span style={{ color: '#0D7377' }}>de Atuação.</span>
          </h2>
          <p className="font-nunito font-light text-[16px] mt-4 mx-auto" style={{ color: '#6B7280', maxWidth: '520px' }}>
            Cuidado especializado em prevenção e clínica geral para cada fase da sua vida.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => handleTab(tab)}
              className="font-nunito font-medium text-[14px] px-6 py-2.5 rounded-full transition-all"
              style={activeTab === tab
                ? { background: '#0D7377', color: '#fff' }
                : { border: '1px solid rgba(13,115,119,0.2)', color: '#6B7280', background: 'white' }
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ESPECIALIDADES[activeTab].map((c, i) => (
            <div
              key={i}
              className="esp-card bg-white flex flex-col p-7 transition-all duration-300 cursor-default"
              style={{
                borderRadius: '2rem',
                border: '1px solid rgba(13,115,119,0.08)',
                boxShadow: '0 4px 20px rgba(13,115,119,0.05)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.border = '1px solid rgba(13,115,119,0.30)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.border = '1px solid rgba(13,115,119,0.08)';
              }}
            >
              <p className="font-mono-dm text-[10px] mb-4" style={{ color: '#0D7377' }}>{c.num} ——</p>
              <h3 className="font-nunito font-bold text-[18px] mb-3" style={{ color: '#14213D' }}>{c.title}</h3>
              <p className="font-nunito font-light text-[14px] leading-relaxed mb-6 flex-1" style={{ color: '#6B7280' }}>{c.body}</p>
              <div className="flex items-center justify-between mt-auto">
                <span
                  className="font-mono-dm text-[11px] px-3 py-1 rounded-full"
                  style={{ background: c.badge.bg, color: c.badge.color }}
                >
                  {c.badge.label}
                </span>
                <a
                  href="https://wa.me/5544991112222?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20esse%20serviço."
                  target="_blank" rel="noopener noreferrer"
                  className="font-nunito font-medium text-[13px] transition-all hover:underline"
                  style={{ color: '#0D7377' }}
                >
                  Saiba mais →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Especialidades;
