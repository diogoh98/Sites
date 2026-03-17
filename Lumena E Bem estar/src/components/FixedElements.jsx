import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FixedElements() {
  const [showCookie, setShowCookie] = useState(false);
  const [opacity, setOpacity] = useState(1);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    // Check localStorage for consent
    if (!localStorage.getItem('lumina_cookie_consent')) {
      const timer = setTimeout(() => setShowCookie(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Scroll logic for WhatsApp Float opacity
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY && currentScrollY > 100) {
        setOpacity(0.4); // scrolling up
      } else {
        setOpacity(1); // scrolling down or at top
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const acceptCookies = () => {
    localStorage.setItem('lumina_cookie_consent', 'true');
    setShowCookie(false);
  };

  return (
    <>
      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/5544999990000?text=Olá! Vim pelo site e gostaria de agendar uma avaliação na Lumina Estética."
        target="_blank"
        rel="noopener noreferrer"
        title="Falar com a Lumina"
        className="fixed bottom-6 right-6 z-[60] group transition-all duration-300 hover:opacity-100 hover:scale-[1.05]"
        style={{ opacity: opacity }}
      >
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.3)]">
          {/* Pulse ring */}
          <span className="absolute inline-flex h-full w-full animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-[#25D366] opacity-40"></span>
          <MessageCircle size={28} />
        </div>
      </a>

      {/* LGPD Banner */}
      <div 
        className={`fixed bottom-0 left-0 w-full z-[70] bg-white/95 backdrop-blur-xl border-t border-rose-gold/10 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] px-6 py-4 transform transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${showCookie ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-jost font-light text-[14px] text-warm-gray text-center sm:text-left leading-relaxed">
            Usamos cookies para melhorar sua experiência. 
            <a href="#" className="font-medium text-rose-gold-dark hover:underline ml-1">Política de Privacidade</a>
          </p>
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button 
              onClick={acceptCookies}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-rose-gold text-white font-jost text-[14px] rounded-[2rem] hover:bg-rose-gold-dark transition-colors"
            >
              Aceitar
            </button>
            <button 
              onClick={() => setShowCookie(false)}
              className="p-2 text-warm-gray hover:text-charcoal transition-colors sm:hidden"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
