import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setVisible(current > 300);
      lastScrollY = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20no%20Instituto%20Vitae."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Instituto Vitae pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full whatsapp-pulse group"
      style={{
        width: 56,
        height: 56,
        background: '#25D366',
        boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
        opacity: visible ? 1 : 0.35,
        transition: 'opacity 0.4s ease, transform 0.2s ease',
      }}
    >
      <MessageCircle size={26} color="white" fill="white" />
      {/* Tooltip */}
      <span
        className="absolute right-16 whitespace-nowrap font-nunito font-medium text-[13px] text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ background: 'rgba(20,33,61,0.90)', backdropFilter: 'blur(8px)' }}
      >
        Falar com o Instituto Vitae
      </span>
    </a>
  );
};

export default WhatsAppButton;
