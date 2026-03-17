import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DEPOIMENTOS = [
  {
    initials: 'RA',
    name: 'Ricardo A.',
    stars: 5,
    text: 'O Dr. Roberto é um médico excepcional. Fez uma investigação profunda sobre o meu cansaço constante e finalmente encontrou a causa. O atendimento da clínica é impecável.',
  },
  {
    initials: 'ST',
    name: 'Silvia T.',
    stars: 5,
    text: 'Fiquei impressionada com o tempo de consulta. É raro encontrar um médico que realmente te escuta sem ficar olhando para o relógio. Me senti muito acolhida.',
  },
  {
    initials: 'JM',
    name: 'João M.',
    stars: 5,
    text: 'Fiz meu check-up anual no Instituto Vitae e a experiência foi ótima. Instalações modernas e uma equipe super atenciosa do início ao fim.',
  },
];

const Depoimentos = () => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const next = useCallback(() => setCurrent(c => (c + 1) % DEPOIMENTOS.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + DEPOIMENTOS.length) % DEPOIMENTOS.length), []);

  const resetInterval = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
  }, [next]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const dep = DEPOIMENTOS[current];

  return (
    <section style={{ background: '#F7FAFA' }} className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <p className="font-mono-dm text-[11px] uppercase mb-4" style={{ color: '#0D7377', letterSpacing: '0.2em' }}>
          // DEPOIMENTOS
        </p>
        <h2 className="font-lora mb-12" style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', fontStyle: 'italic', fontWeight: 700 }}>
          <span style={{ color: '#14213D' }}>A voz dos </span>
          <span style={{ color: '#0D7377' }}>nossos pacientes.</span>
        </h2>

        {/* Card */}
        <div
          onMouseEnter={() => clearInterval(intervalRef.current)}
          onMouseLeave={() => resetInterval()}
          className="relative bg-white p-10 text-left"
          style={{
            borderRadius: '2rem',
            border: '1px solid rgba(13,115,119,0.08)',
            boxShadow: '0 8px 40px rgba(13,115,119,0.07)',
          }}
        >
          {/* Decorative quote */}
          <span
            className="absolute top-4 left-6 font-lora select-none pointer-events-none"
            style={{ fontSize: '90px', lineHeight: 1, color: 'rgba(13,115,119,0.08)' }}
            aria-hidden="true"
          >
            "
          </span>
          {/* Stars */}
          <div className="flex gap-1 mb-5" aria-label={`${dep.stars} estrelas`}>
            {Array.from({ length: dep.stars }).map((_, i) => (
              <span key={i} style={{ color: '#F59E0B', fontSize: '18px' }}>★</span>
            ))}
          </div>
          {/* Text */}
          <p className="font-nunito font-light text-[17px] leading-[1.85] mb-6" style={{ color: '#14213D' }}>
            "{dep.text}"
          </p>
          {/* Author */}
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center rounded-full font-nunito font-bold text-white text-[14px]"
                 style={{ width: 44, height: 44, background: '#0D7377', flexShrink: 0 }}>
              {dep.initials}
            </div>
            <span className="font-nunito font-semibold text-[15px]" style={{ color: '#14213D' }}>{dep.name}</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={() => { prev(); resetInterval(); }} aria-label="Depoimento anterior"
                  className="p-2 rounded-full transition-colors hover:bg-teal-light"
                  style={{ color: '#14213D', border: '1px solid rgba(13,115,119,0.2)' }}>
            <ChevronLeft size={20} />
          </button>
          {DEPOIMENTOS.map((_, i) => (
            <button key={i} onClick={() => { setCurrent(i); resetInterval(); }}
                    className="rounded-full transition-all"
                    style={{
                      width: 9, height: 9,
                      background: i === current ? '#0D7377' : 'rgba(13,115,119,0.25)',
                      transform: i === current ? 'scale(1.4)' : 'scale(1)',
                    }}
                    aria-label={`Ir para depoimento ${i + 1}`}
            />
          ))}
          <button onClick={() => { next(); resetInterval(); }} aria-label="Próximo depoimento"
                  className="p-2 rounded-full transition-colors hover:bg-teal-light"
                  style={{ color: '#14213D', border: '1px solid rgba(13,115,119,0.2)' }}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Depoimentos;
