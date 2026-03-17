import React from 'react';
import { MessageCircle } from 'lucide-react';

const CTA = () => {
  return (
    <section className="w-full relative py-24 md:py-32 border-t border-gold/30" style={{ backgroundImage: 'linear-gradient(135deg, #0B1F3A 0%, #16355E 50%, #0B1F3A 100%)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        
        <img 
          src="/images/logo.png" 
          alt="OdontoPrime Logo" 
          className="h-11 w-auto mb-6 brightness-0 invert opacity-90"
        />
        
        <span className="font-mono text-[11px] text-gold tracking-[0.4em] uppercase mb-8">
          ODONTOPRIME STUDIO
        </span>
        
        <h2 className="font-display italic font-bold text-4xl md:text-[62px] text-white leading-[1.1] mb-8">
          Dê o primeiro passo para o sorriso que você sempre sonhou.
        </h2>
        
        <p className="font-sans font-light text-[16px] text-silver-light max-w-xl mx-auto mb-12 leading-relaxed">
          Nossa equipe de especialistas está pronta para criar um planejamento digital exclusivo para você.
        </p>
        
        <a 
          href="https://wa.me/5511988887777?text=Olá! Gostaria de falar com um especialista da OdontoPrime Studio."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gold text-navy font-sans font-semibold text-base px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] mb-8"
        >
          <span>Falar com um Especialista no WhatsApp</span>
          <MessageCircle className="w-5 h-5 text-navy" />
        </a>
        
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[11px] text-silver tracking-[0.15em]">
          <span>✦ Sem compromisso</span>
          <span>✦ Resposta imediata</span>
          <span>✦ Av. Paulista, SP</span>
        </div>

      </div>
    </section>
  );
};

export default CTA;
