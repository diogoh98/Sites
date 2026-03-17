import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpenStatus = () => {
      // Current time based on user timezone roughly
      const now = new Date();
      const day = now.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
      const hour = now.getHours();

      let open = false;
      if (day >= 1 && day <= 5) { // Mon-Fri
        if (hour >= 8 && hour < 20) open = true;
      } else if (day === 6) { // Sat
        if (hour >= 8 && hour < 14) open = true;
      }
      setIsOpen(open);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-charcoal rounded-t-[3rem] pt-16 pb-8 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          {/* Col 1 */}
          <div className="flex flex-col items-start -mt-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/logo.png" alt="OdontoPrime Logo" className="h-8 w-auto brightness-0 invert" />
              <span className="font-sans font-semibold text-white tracking-wide text-lg">OdontoPrime Studio</span>
            </div>
            <p className="font-sans font-light text-silver text-sm mb-6 leading-relaxed">
              A arte e a ciência do seu sorriso perfeito.
            </p>
            <div className="font-mono text-[10px] text-warm-gray leading-loose">
              <p>CRO-SP 00000</p>
              <p>CNPJ 11.222.333/0001-44</p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col items-start">
            <h4 className="font-sans font-medium text-white mb-6">Navegação</h4>
            <div className="flex flex-col gap-4">
              {['Início', 'Especialidades', 'Sobre o Dr. Carlos', 'Depoimentos', 'Contato'].map(item => (
                <a key={item} href="#" className="font-sans font-light text-white/70 hover:text-white transition-colors text-sm">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col items-start">
            <h4 className="font-sans font-medium text-white mb-6">Contato</h4>
            <div className="flex flex-col gap-4 font-sans font-light text-silver text-sm mb-8">
              <p>Av. Paulista, 1000, Conj. 502<br/>Bela Vista — São Paulo, SP</p>
              <a href="tel:+5511988887777" className="hover:text-gold transition-colors">(11) 98888-7777</a>
              <a href="mailto:contato@odontoprimestudioficticio.com.br" className="hover:text-gold transition-colors">contato@odontoprimestudioficticio.com.br</a>
              <p>@odontoprime.studio.ficticio</p>
            </div>
            
            {/* Live Status Indicator */}
            <div className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-2 border border-white/5">
              <div className="relative flex h-2.5 w-2.5">
                {isOpen ? (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold"></span>
                  </>
                ) : (
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-warm-gray"></span>
                )}
              </div>
              <span className={`font-mono text-[11px] uppercase tracking-wider ${isOpen ? 'text-gold' : 'text-warm-gray'}`}>
                {isOpen ? 'Clínica Aberta' : 'Clínica Fechada'}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Legal */}
        <div className="border-t border-white/5 pt-6 text-center">
          <p className="font-mono text-[10px] text-warm-gray">
            Cirurgião-Dentista — CRO-SP 00000 | OdontoPrime Studio | São Paulo – SP
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
