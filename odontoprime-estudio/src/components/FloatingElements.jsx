import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FloatingElements = () => {
  const [cookieAccepted, setCookieAccepted] = useState(true);

  useEffect(() => {
    const isAccepted = localStorage.getItem('lgpd_accepted');
    if (!isAccepted) {
      setCookieAccepted(false);
    }

    // Scroll opacity logic for WhatsApp button
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const wpBtn = document.getElementById('whatsapp-btn');
        if (wpBtn) {
          if (self.direction === -1) {
            // scrolling up
            gsap.to(wpBtn, { opacity: 0.35, duration: 0.3 });
          } else {
            // scrolling down
            gsap.to(wpBtn, { opacity: 1, duration: 0.3 });
          }
        }
      }
    });

  }, []);

  const acceptCookies = () => {
    localStorage.setItem('lgpd_accepted', 'true');
    setCookieAccepted(true);
  };

  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        id="whatsapp-btn"
        href="https://wa.me/5511988887777?text=Olá! Vim pelo site e gostaria de agendar uma avaliação na OdontoPrime Studio."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] p-4 rounded-full shadow-lg group hover:scale-105 transition-transform duration-300"
        title="Falar com especialista"
      >
        <div className="absolute inset-0 rounded-full border-[15px] border-[#25D366] opacity-0 pulse-ring-anim pointer-events-none"></div>
        <MessageCircle className="text-white w-7 h-7 relative z-10" />
      </a>

      {/* LGPD Banner */}
      <div
        className={`fixed bottom-0 left-0 w-full z-50 transform transition-transform duration-500 ease-in-out ${
          cookieAccepted ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="bg-navy/95 backdrop-blur-md border-t border-gold/20 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-white/80 font-light text-sm md:text-base text-center md:text-left">
            Usamos cookies para melhorar sua experiência. {' '}
            <a href="#" className="text-gold underline underline-offset-2 hover:text-white transition-colors">
              Política de Privacidade
            </a>
          </p>
          <button
            onClick={acceptCookies}
            className="bg-gold text-navy font-sans font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-gold-light hover:scale-105 transition-all duration-300 whitespace-nowrap"
          >
            Aceitar
          </button>
        </div>
      </div>
    </>
  );
};

export default FloatingElements;
