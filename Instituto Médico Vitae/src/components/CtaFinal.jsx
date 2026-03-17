import VitaeLogo from './VitaeLogo';
import { MessageCircle } from 'lucide-react';

const CtaFinal = () => (
  <section
    style={{
      background: 'linear-gradient(135deg, #14213D 0%, #0D7377 60%, #14213D 100%)',
      borderTop: '1px solid rgba(50,224,196,0.25)',
    }}
    className="py-24 px-6"
  >
    <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
      <VitaeLogo size={64} variant="white" />
      <p className="font-mono-dm uppercase" style={{ fontSize: '11px', color: '#32E0C4', letterSpacing: '0.4em' }}>
        INSTITUTO MÉDICO VITAE
      </p>
      <h2
        className="font-lora text-white leading-tight"
        style={{ fontSize: 'clamp(2.2rem,5vw,3.75rem)', fontStyle: 'italic', fontWeight: 700 }}
      >
        Sua saúde é o seu maior patrimônio. Não deixe para depois.
      </h2>
      <p className="font-nunito font-light text-[16px] leading-relaxed" style={{ color: '#E0F4F4', maxWidth: '480px' }}>
        Agende sua consulta hoje mesmo e dê o primeiro passo para uma vida com mais energia, equilíbrio e bem-estar.
      </p>
      <a
        href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20no%20Instituto%20Vitae."
        target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-3 font-nunito font-bold text-navy rounded-full px-8 py-4 hover:scale-[1.03] transition-all mt-2"
        style={{ background: '#32E0C4', fontSize: '16px', boxShadow: '0 8px 32px rgba(50,224,196,0.35)' }}
      >
        <MessageCircle size={20} />
        Agendar Consulta pelo WhatsApp
      </a>
      <p className="font-mono-dm mt-2" style={{ fontSize: '11px', color: 'rgba(224,244,244,0.7)', letterSpacing: '0.15em' }}>
        ✦ Sem compromisso &nbsp;&nbsp;✦ Resposta em até 2h &nbsp;&nbsp;✦ Maringá, PR
      </p>
    </div>
  </section>
);

export default CtaFinal;
