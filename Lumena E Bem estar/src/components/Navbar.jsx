import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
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
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl rounded-[3rem] z-50 transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
        isScrolled
          ? 'bg-off-white/80 backdrop-blur-xl border border-rose-gold/20 shadow-[0_8px_48px_rgba(196,149,106,0.1)] py-3 px-6'
          : 'bg-transparent py-4 px-2'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 relative z-[60]">
          <img
            src="/images/logo.png"
            alt="Lumina"
            className={`h-8 w-auto transition-all duration-500 ${
              isScrolled ? 'brightness-100' : 'brightness-0 invert'
            }`}
          />
          <span
            className={`font-jost font-medium text-lg tracking-wide transition-colors duration-500 ${
              isScrolled ? 'text-charcoal' : 'text-white'
            }`}
          >
            LUMINA
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Início', 'Tratamentos', 'Sobre', 'Contato'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-jost text-[15px] transition-colors hover:text-rose-gold ${
                isScrolled ? 'text-charcoal' : 'text-off-white'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Desktop */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/5544999990000"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-6 py-2.5 bg-rose-gold text-white font-jost rounded-[2rem] overflow-hidden transition-transform hover:scale-[1.02] active:scale-95"
            style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          >
            <span className="absolute inset-0 w-full h-full bg-rose-gold-dark origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
            <span className="relative z-10">Agendar</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden relative z-[60] p-2 transition-colors ${
            isScrolled || mobileMenuOpen ? 'text-charcoal' : 'text-white'
          }`}
        >
          {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 min-h-screen bg-off-white z-50 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] origin-right ${
          mobileMenuOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        } md:hidden`}
        style={{ width: '100vw', left: 'calc(-50vw + 50%)', top: '-1rem' }} // Compensa os offset do nav
      >
        {['Início', 'Tratamentos', 'Sobre', 'Contato'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-cormorant italic font-bold text-4xl text-charcoal hover:text-rose-gold transition-colors"
          >
            {item}
          </a>
        ))}
        <a
          href="https://wa.me/5544999990000"
          className="mt-4 px-8 py-3 bg-rose-gold text-white font-jost rounded-[2rem] text-lg"
        >
          Agendar Avaliação
        </a>
      </div>
    </nav>
  );
}
