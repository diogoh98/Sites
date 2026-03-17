import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import VitaeLogo from './VitaeLogo';

const NAV_LINKS = [
  { label: 'Início',        href: '#inicio' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre',         href: '#sobre' },
  { label: 'Contato',       href: '#contato' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = scrolled
    ? {
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(13,115,119,0.15)',
        boxShadow: '0 4px 24px rgba(13,115,119,0.07)',
      }
    : {
        background: 'transparent',
        border: '1px solid rgba(255,255,255,0.12)',
      };

  const linkColor = scrolled ? '#14213D' : 'rgba(255,255,255,0.92)';
  const nameColor = scrolled ? '#14213D' : '#FFFFFF';

  return (
    <>
      <nav
        style={{ transition: 'all 0.4s ease', ...navStyle }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-full px-6 py-3 flex items-center justify-between"
      >
        {/* Logo + Name */}
        <a href="#inicio" className="flex items-center gap-3">
          {scrolled
            ? <VitaeLogo size={34} variant="color" />
            : <VitaeLogo size={34} variant="white" />
          }
          <div className="flex flex-col leading-none">
            <span className="font-nunito font-semibold text-[15px] tracking-wide" style={{ color: nameColor }}>Instituto Vitae</span>
            <span className="font-mono-dm text-[9px] tracking-[0.15em]" style={{ color: '#14919B', opacity: 0.85 }}>CRM-PR 00000</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
               className="font-nunito font-medium text-[14px] hover:opacity-100 transition-opacity"
               style={{ color: linkColor, opacity: 0.85 }}>
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20no%20Instituto%20Vitae."
          target="_blank" rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-teal text-white font-nunito font-semibold text-[13px] px-5 py-2.5 rounded-full hover:bg-teal-mid hover:scale-[1.02] transition-all"
        >
          Agendar
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="md:hidden p-2 rounded-full"
          style={{ color: nameColor }}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-navy"
            aria-label="Fechar menu"
          >
            <X size={28} />
          </button>
          <VitaeLogo size={56} variant="color" />
          {NAV_LINKS.map(l => (
            <a
              key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-nunito font-semibold text-2xl text-navy hover:text-teal transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/5544991112222?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20no%20Instituto%20Vitae."
            target="_blank" rel="noopener noreferrer"
            className="bg-teal text-white font-nunito font-semibold text-lg px-8 py-3 rounded-full"
          >
            Agendar Consulta
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
