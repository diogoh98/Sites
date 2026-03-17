import { useEffect, useRef } from 'react';
import VitaeLogo from './VitaeLogo';
import { Instagram, Facebook, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const statusRef = useRef(null);

  useEffect(() => {
    const updateStatus = () => {
      if (!statusRef.current) return;
      const now   = new Date();
      const day   = now.getDay();   // 0=Sun, 6=Sat
      const hour  = now.getHours();
      const min   = now.getMinutes();
      const total = hour * 60 + min;

      let open = false;
      if (day >= 1 && day <= 5) open = total >= 480 && total < 1140; // 8h–19h
      if (day === 6)             open = total >= 480 && total < 780;  // 8h–13h

      statusRef.current.innerHTML = open
        ? `<span class="dot-pulse inline-block w-2 h-2 rounded-full mr-2" style="background:#32E0C4;"></span><span style="color:#32E0C4;">Instituto Aberto</span>`
        : `<span class="inline-block w-2 h-2 rounded-full mr-2" style="background:#6B7280;"></span><span style="color:#6B7280;">Instituto Fechado</span>`;
    };
    updateStatus();
    const t = setInterval(updateStatus, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer
      id="contato"
      style={{ background: '#111827', borderRadius: '3.5rem 3.5rem 0 0' }}
      className="pt-16 pb-8 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <VitaeLogo size={36} variant="color" />
              <span className="font-nunito font-semibold text-white text-[16px]">Instituto Médico Vitae</span>
            </div>
            <p className="font-nunito font-light text-[14px] leading-relaxed" style={{ color: '#E0F4F4' }}>
              Sua saúde no centro do nosso cuidado.
            </p>
            <p className="font-mono-dm text-[10px]" style={{ color: '#6B7280', letterSpacing: '0.05em' }}>
              CRM-PR 00000 | CNPJ 44.555.666/0001-88
            </p>
            {/* Status */}
            <p
              ref={statusRef}
              className="font-mono-dm text-[11px] flex items-center"
              style={{ letterSpacing: '0.08em' }}
            />
          </div>

          {/* Col 2 — Links */}
          <div className="flex flex-col gap-3">
            <p className="font-nunito font-semibold text-white text-[14px] mb-2 uppercase tracking-wider">Navegação</p>
            {['Início', 'Especialidades', 'Sobre', 'Contato'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                 className="font-nunito font-light text-[14px] transition-colors hover:text-white"
                 style={{ color: 'rgba(255,255,255,0.65)' }}>
                {l}
              </a>
            ))}
          </div>

          {/* Col 3 — Contact */}
          <div className="flex flex-col gap-4">
            <p className="font-nunito font-semibold text-white text-[14px] mb-2 uppercase tracking-wider">Contato</p>
            <a
              href="https://wa.me/5544991112222"
              target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-3 font-nunito font-light text-[14px] transition-colors hover:text-white"
              style={{ color: '#E0F4F4' }}
            >
              <MessageCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#32E0C4' }} />
              (44) 99111-2222
            </a>
            <a
              href="mailto:atendimento@institutovitaeficticio.com.br"
              className="flex items-start gap-3 font-nunito font-light text-[14px] transition-colors hover:text-white break-all"
              style={{ color: '#E0F4F4' }}
            >
              <Mail size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#32E0C4' }} />
              atendimento@institutovitaeficticio.com.br
            </a>
            <div className="flex items-start gap-3" style={{ color: '#E0F4F4' }}>
              <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#32E0C4' }} />
              <span className="font-nunito font-light text-[14px]">Av. João Paulino Vieira Filho, 500, Sl 801/802 — Maringá, PR</span>
            </div>
            <div className="flex items-center gap-3" style={{ color: '#E0F4F4' }}>
              <Clock size={16} style={{ color: '#32E0C4' }} />
              <span className="font-nunito font-light text-[14px]">Seg–Sex 8h–19h | Sáb 8h–13h</span>
            </div>
            {/* Social */}
            <div className="flex gap-4 mt-2">
              <a href="https://instagram.com/institutovitae.ficticio" target="_blank" rel="noopener noreferrer"
                 className="transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}
                 aria-label="Instagram do Instituto Vitae">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/institutovitae.ficticio" target="_blank" rel="noopener noreferrer"
                 className="transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}
                 aria-label="Facebook do Instituto Vitae">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div
          className="pt-8 text-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="font-mono-dm text-[10px]" style={{ color: '#6B7280', letterSpacing: '0.03em' }}>
            Médico — CRM-PR 00000 | Instituto Médico Vitae | Maringá – PR | Consulte sempre um médico.
          </p>
          <p className="font-mono-dm text-[10px] mt-1" style={{ color: 'rgba(107,114,128,0.6)' }}>
            © {new Date().getFullYear()} Instituto Médico Vitae. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
