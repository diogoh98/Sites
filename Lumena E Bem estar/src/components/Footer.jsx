import { useState, useEffect } from 'react';

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const checkStatus = () => {
      exportTime();
    };
    
    const exportTime = () => {
      // Data de Brasília/SP
      const now = new Date();
      const options = { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false };
      const timeString = new Intl.DateTimeFormat('pt-BR', options).format(now);
      setCurrentTime(timeString);

      const brTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
      const day = brTime.getDay(); // 0 = Dom, 1-6 = Seg-Sab
      const hour = brTime.getHours();

      // Clinic is open Mon-Sat (1 to 6) from 08:00 to 20:00
      if (day >= 1 && day <= 6 && hour >= 8 && hour < 20) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check map min
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-charcoal rounded-t-[4rem] text-off-white/70 font-jost pt-24 pb-12 px-6 md:px-16 -mt-[4rem] relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-20 border-b border-off-white/10 pb-16">
        
        {/* Col 1 */}
        <div className="flex flex-col items-start gap-6">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo.png" 
              alt="Lumina Logo" 
              className="w-10 h-10 object-contain filter brightness-0 invert opacity-90"
            />
            <span className="font-cormorant italic font-bold text-3xl text-white">Lumina</span>
          </div>
          <p className="font-light text-[15px] max-w-xs text-off-white/60">
            Revelando a sua melhor versão. Clínica de excelência em estética e bem-estar.
          </p>
          <div className="flex flex-col font-mono text-[11px] text-warm-gray mt-2 tracking-widest gap-1">
            <span>CRBIO 00000-00</span>
            <span>CNPJ 00.000.000/0001-00</span>
          </div>
        </div>

        {/* Col 2 */}
        <div className="flex flex-col items-start gap-4">
          <h4 className="font-semibold text-white tracking-widest uppercase text-[12px] mb-2 font-mono text-rose-gold">Navegação</h4>
          {['Início', 'Tratamentos', 'Sobre', 'Avaliações'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace('ç','c').replace('ã','a').replace('í','i')}`}
              className="font-light text-[15px] hover:text-rose-gold transition-colors duration-300 relative group overflow-hidden"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Col 3 */}
        <div className="flex flex-col items-start gap-5">
          <h4 className="font-semibold text-white tracking-widest uppercase text-[12px] mb-2 font-mono text-rose-gold">Contato & Endereço</h4>
          
          <a href="https://wa.me/5544999990000" className="flex items-center gap-2 hover:text-white transition-colors">
             (44) 99999-0000 
          </a>
          <a href="mailto:contato@luminaesteticaficticia.com.br" className="hover:text-white transition-colors">
            contato@luminaesteticaficticia.com.br
          </a>
          <a href="https://instagram.com/luminaestetica.ficticia" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            @luminaestetica.ficticia
          </a>
          
          <div className="mt-2 text-[14px] leading-relaxed max-w-[240px]">
            Av. Brasil, 9999, Ed. Neo, Sala 101<br />
            Maringá, PR
          </div>

          <div className="flex items-center gap-3 mt-4 bg-white/5 py-2 px-4 rounded-full border border-white/10">
            <span className="relative flex h-3 w-3">
              {isOpen && <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-sage"></span>}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-sage' : 'bg-warm-gray'}`}></span>
            </span>
            <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-white/80">
              {currentTime} · {isOpen ? 'Clínica Aberta' : 'Clínica Fechada'}
            </span>
          </div>
        </div>

      </div>

      <div className="text-center font-mono text-[10px] sm:text-[11px] text-warm-gray/60 tracking-widest uppercase px-4 flex flex-col items-center">
        <span>Biomédica Esteta — CRBio 00000-00 | Lumina Estética & Bem-Estar | Maringá – PR</span>
        <span className="mt-3 block">© {new Date().getFullYear()} Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
