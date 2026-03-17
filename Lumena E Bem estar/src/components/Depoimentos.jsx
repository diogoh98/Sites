import { useState, useEffect, useRef } from 'react';

export default function Depoimentos() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const carouselRef = useRef(null);

  const depoimentos = [
    {
      iniciais: 'MS',
      nome: 'Mariana S.',
      cidade: 'São Paulo',
      texto: '"Achei que meu contorno labial antigo estava manchado para sempre, mas a harmonização reversa devolveu a naturalidade do meu rosto. Me sinto eu mesma de novo, só que muito mais confiante. O espaço é um oásis!"'
    },
    {
      iniciais: 'CE',
      nome: 'Carlos E.',
      cidade: 'Maringá',
      texto: '"Sempre tive receio de procedimentos estéticos, mas a limpeza de pele Lumina mudou minha rotina. O cuidado da Dra. Marina é algo que nunca vi antes. Resultados de altíssimo nível, sem exagero, mantendo a minha essência."'
    },
    {
      iniciais: 'FL',
      nome: 'Fernanda L.',
      cidade: 'Londrina',
      texto: '"A eficiência da criolipólise e da drenagem foi impressionante. Em poucas sessões recuperei a firmeza que perdi após a gravidez. O ambiente em si já é uma terapia... Me apaixonei por cada etapa."'
    }
  ];

  useEffect(() => {
    let interval;
    if (!isHovered) {
      interval = setInterval(() => {
        setActive((prev) => (prev + 1) % depoimentos.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isHovered, depoimentos.length]);

  return (
    <section 
      id="avaliacoes"
      className="w-full bg-linen py-24 md:py-32 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-cormorant italic font-bold text-4xl md:text-[44px] text-charcoal text-center mb-16">
          O que dizem nossas pacientes
        </h2>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Track elements manually since tailwind snap scroll creates horizontal scrollbar. */}
          <div 
            ref={carouselRef}
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] gap-6"
            style={{ transform: `translateX(calc(-${active * 100}% - ${active * 1.5}rem))` }}
          >
            {depoimentos.map((dep, idx) => (
              <div 
                key={idx} 
                className={`min-w-full md:min-w-[calc(50%-0.75rem)] lg:min-w-[calc(50%-0.75rem)] bg-white rounded-[2rem] p-10 flex flex-col relative shrink-0 shadow-[0_4px_32px_rgba(196,149,106,0.06)] border border-white transition-opacity duration-500 ${
                  idx === active || idx === active + 1 ? 'opacity-100' : 'opacity-40'
                }`}
              >
                {/* Decorative Quotes */}
                <span className="absolute top-4 left-6 font-cormorant italic font-bold text-[80px] leading-none text-rose-gold-light/30 select-none pointer-events-none">
                  "
                </span>

                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-sage-light flex items-center justify-center font-jost font-medium text-sage text-lg">
                    {dep.iniciais}
                  </div>
                  <div>
                    <h4 className="font-jost font-semibold text-charcoal">{dep.nome}</h4>
                    <span className="font-mono text-[11px] text-warm-gray">{dep.cidade}</span>
                  </div>
                  <div className="ml-auto flex text-rose-gold text-lg">
                    {'★★★★★'}
                  </div>
                </div>

                <p className="font-jost font-light text-[16px] text-warm-gray flex-grow leading-[1.8] relative z-10 italic border-l-2 border-sage-light pl-4 mt-2">
                  {dep.texto}
                </p>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12 w-full">
            {depoimentos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`transition-all duration-300 rounded-full bg-rose-gold ${
                  active === idx ? 'w-8 h-2 opacity-100' : 'w-2 h-2 opacity-30 hover:opacity-60'
                }`}
                aria-label={`Ir para depoimento ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
