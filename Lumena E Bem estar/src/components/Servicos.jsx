import { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Servicos() {
  const [activeTab, setActiveTab] = useState('facial');
  const sectionRef = useRef(null);

  const servicos = {
    facial: [
      { num: '01', title: 'Harmonização Facial Reversa', desc: 'Protocolo focado na reestruturação e remoção de excessos prévios para um contorno autêntico.' },
      { num: '02', title: 'Limpeza de Pele Lumina', desc: 'Muito além da extração: uma experiência sensorial de renovação e nutrição profunda.' },
      { num: '03', title: 'Microagulhamento com Drug Delivery', desc: 'Estímulo de colágeno potencializado com ativos biocompatíveis infundidos na derme.' },
    ],
    corporal: [
      { num: '04', title: 'Criolipólise de Alta Performance', desc: 'Eliminação definitiva de gordura localizada com equipamento padrão-ouro.' },
      { num: '05', title: 'Drenagem Linfática Método Exclusivo', desc: 'Manobras suaves e rítmicas para redução de retenção e melhora do contorno.' },
      { num: '06', title: 'Bioestimuladores de Colágeno', desc: 'Pele corporal mais firme e elástica, combatendo a flacidez com ativos injetáveis.' },
    ]
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.servico-header', {
        y: 30, opacity: 0, duration: 1, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="tratamentos"
      ref={sectionRef}
      className="w-full bg-off-white py-24 md:py-32 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="servico-header text-center mb-16">
          <h2 className="font-cormorant italic font-bold text-4xl md:text-[52px] text-charcoal mb-4">
            Nossos Tratamentos
          </h2>
          <p className="font-jost font-light text-[17px] text-warm-gray">
            Protocolos personalizados e tecnologia de ponta.
          </p>
        </div>

        {/* Tabs */}
        <div className="servico-header flex w-full max-w-md mx-auto bg-white rounded-full p-2 shadow-sm border border-black/5 mb-16">
          <button
            onClick={() => setActiveTab('facial')}
            className={`flex-1 py-3 px-6 rounded-full font-jost text-[15px] font-medium transition-all duration-300 ${
              activeTab === 'facial' ? 'bg-rose-gold text-white shadow-md' : 'text-warm-gray hover:text-charcoal'
            }`}
          >
            Estética Facial
          </button>
          <button
            onClick={() => setActiveTab('corporal')}
            className={`flex-1 py-3 px-6 rounded-full font-jost text-[15px] font-medium transition-all duration-300 ${
              activeTab === 'corporal' ? 'bg-rose-gold text-white shadow-md' : 'text-warm-gray hover:text-charcoal'
            }`}
          >
            Estética Corporal
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          {servicos[activeTab].map((item, idx) => (
            <div 
              key={item.num} 
              className="group flex flex-col p-8 bg-white rounded-[2.5rem] border border-[rgba(196,149,106,0.15)] shadow-[0_8px_32px_rgba(196,149,106,0.02)] hover:shadow-[0_20px_48px_rgba(196,149,106,0.1)] transition-all duration-500 hover:-translate-y-1 hover:border-rose-gold/60 cursor-pointer animate-in fade-in slide-in-from-bottom-6 zoom-in-95 fill-mode-forwards"
              style={{ animationDuration: '600ms', animationDelay: `${idx * 150}ms` }}
            >
              <span className="font-mono text-[11px] text-rose-gold-light tracking-widest mb-4 block">
                {item.num}
              </span>
              <h3 className="font-jost font-semibold text-[19px] text-charcoal mb-4 leading-snug pr-4">
                {item.title}
              </h3>
              <p className="font-jost font-light text-[15px] text-warm-gray mb-10 flex-grow leading-relaxed">
                {item.desc}
              </p>
              
              <div className="mt-auto flex items-center justify-between border-t border-linen pt-6">
                <span className="bg-sage-light flex-none text-sage text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full">
                  {activeTab === 'facial' ? 'FACIAL' : 'CORPO'}
                </span>
                <span className="flex items-center gap-2 font-jost text-[14px] text-rose-gold-dark font-medium transition-transform group-hover:translate-x-1">
                  Saiba mais <ArrowRight size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
