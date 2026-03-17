import { useState, useEffect } from 'react';

const LgpdBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('vitae-cookies-accepted');
    if (!accepted) {
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('vitae-cookies-accepted', '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{
        background: 'rgba(20,33,61,0.95)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(50,224,196,0.15)',
      }}
    >
      <p className="font-nunito font-light text-[14px] text-white/80 text-center sm:text-left">
        Usamos cookies para melhorar sua experiência.{' '}
        <a href="#" className="underline transition-colors" style={{ color: '#32E0C4' }}>
          Política de Privacidade
        </a>
      </p>
      <button
        onClick={accept}
        className="font-nunito font-semibold text-white text-[14px] px-6 py-2.5 rounded-full transition-all hover:brightness-110 flex-shrink-0"
        style={{ background: '#0D7377' }}
      >
        Aceitar
      </button>
    </div>
  );
};

export default LgpdBanner;
