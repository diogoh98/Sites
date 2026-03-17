import { useEffect, useRef } from 'react';
import { Zap, Heart, Leaf, GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Diferenciais() {
  const diffRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.diff-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: diffRef.current,
          start: 'top 75%',
        }
      });
      
      gsap.from('.diff-title', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: diffRef.current,
          start: 'top 85%',
        }
      });
    }, diffRef);
    return () => ctx.revert();
  }, []);

  const cards = [
    {
      title: "Tecnologia de Ponta",
      desc: "Equipamentos modernos e aprovados pela ANVISA.",
      icon: <Zap size={20} className="text-sage" />
    },
    {
      title: "Atendimento Personalizado",
      desc: "Seu corpo e sua pele são únicos, e seu tratamento também será.",
      icon: <Heart size={20} className="text-sage" />
    },
    {
      title: "Ambiente Acolhedor",
      desc: "Um espaço projetado para o seu relaxamento e conforto absoluto.",
      icon: <Leaf size={20} className="text-sage" />
    },
    {
      title: "Profissionais Capacitadas",
      desc: "Equipe em constante atualização científica.",
      icon: <GraduationCap size={20} className="text-sage" />
    }
  ];

  return (
    <section 
      ref={diffRef}
      className="w-full bg-linen py-32 px-6 md:px-16 clip-ellipse-top clip-ellipse-bottom -mt-10 relative z-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="diff-title text-center font-cormorant italic font-bold text-4xl md:text-5xl text-charcoal mb-16 max-w-2xl leading-tight">
          Excelência em <span className="text-rose-gold">cada</span> detalhe.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className="diff-card group bg-white rounded-[2rem] p-8 shadow-[0_4px_24px_rgba(196,149,106,0.05)] hover:shadow-[0_12px_48px_rgba(196,149,106,0.15)] transition-all duration-400 border border-off-white flex flex-col items-start"
            >
              <div className="w-12 h-12 rounded-full bg-sage-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                {card.icon}
              </div>
              <h3 className="font-jost font-semibold text-xl text-charcoal mb-3">{card.title}</h3>
              <p className="font-jost font-light text-[15px] text-warm-gray leading-relaxed max-w-sm">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
