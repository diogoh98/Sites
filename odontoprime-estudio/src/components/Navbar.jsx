import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-[2.5rem] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] px-6 py-4 flex items-center justify-between ${
          isScrolled
            ? 'bg-navy/90 backdrop-blur-xl border border-gold/30 shadow-premium'
            : 'bg-transparent border border-transparent'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="OdontoPrime Logo" className="h-7 w-auto object-contain brightness-0 invert" />
            <span className="font-sans font-semibold text-white tracking-wide">OdontoPrime</span>
          </div>
          <div className="hidden md:flex ml-2 items-center bg-white/5 rounded-full px-3 py-1 border border-white/10">
            <span className="font-mono text-[10px] text-silver/70">CRO-SP 00000</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {['Início', 'Especialidades', 'Sobre', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-sans text-sm font-light text-[#F8F9FA] hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <button className="bg-gold text-navy font-sans font-semibold text-sm px-6 py-3 rounded-full hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
            Agendar
          </button>
        </div>

        <button
          className="lg:hidden text-white hover:text-gold transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-navy transition-transform duration-500 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col justify-center items-center gap-8`}
      >
        {['Início', 'Especialidades', 'Sobre', 'Contato'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-3xl text-white hover:text-gold transition-colors"
          >
            {item}
          </a>
        ))}
        <button className="mt-4 bg-gold text-navy font-sans font-semibold px-8 py-4 rounded-full text-lg">
          Agendar
        </button>
      </div>
    </>
  );
};

export default Navbar;
