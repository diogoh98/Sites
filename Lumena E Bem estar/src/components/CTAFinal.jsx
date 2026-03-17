import { ArrowRight } from 'lucide-react';

export default function CTAFinal() {
  return (
    <section 
      className="w-full relative py-28 md:py-36 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 w-full h-full -z-10"
        style={{ background: 'linear-gradient(135deg, #C4956A 0%, #7A9E8E 100%)' }}
      ></div>

      <div className="absolute inset-0 bg-noise opacity-5 -z-10 mix-blend-overlay"></div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto auto-fade-in cascade-y">
        <img 
          src="/images/logo.png" 
          alt="Lumina Logo" 
          className="w-12 h-12 mb-8 object-contain brightness-0 invert opacity-90 drop-shadow-md"
        />
        
        <span className="font-jost font-light text-[13px] text-white/70 tracking-[0.3em] uppercase mb-6">
          Lumina Estética & Bem-Estar
        </span>
        
        <h2 className="font-cormorant italic font-bold text-5xl md:text-[64px] text-white leading-[1.1] mb-6 drop-shadow-lg text-glow">
          Pronta para revelar<br />a sua melhor versão?
        </h2>
        
        <p className="font-jost font-light text-[16px] md:text-[18px] text-white/90 max-w-md mb-12 drop-shadow-sm">
          A transformação autêntica começa com uma conversa transparente. Agende seu momento.
        </p>
        
        <a 
          href="https://wa.me/5544999990000"
          className="group flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3 bg-white px-8 py-4 rounded-[2rem] font-jost text-[16px] font-medium text-rose-gold-dark hover:bg-rose-gold hover:text-white transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.15)] group-hover:shadow-[0_20px_48px_rgba(0,0,0,0.25)] group-hover:-translate-y-1">
            Agendar Minha Avaliação
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </div>
        </a>

        {/* Micro-confidence line */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-4 text-[12px] md:text-[13px] font-mono text-white/80 tracking-widest uppercase">
          <span><span className="text-white/40 mr-1">✦</span> Sem compromisso</span>
          <span className="hidden md:inline"><span className="text-white/40 mr-1">✦</span> Resposta em até 2h</span>
          <span><span className="text-white/40 mr-1">✦</span> Maringá, PR</span>
        </div>
      </div>
    </section>
  );
}
