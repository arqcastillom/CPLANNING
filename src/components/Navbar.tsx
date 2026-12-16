import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/cplanningData';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'La Baja', href: '#la-baja' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handlePrimaryCta = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F8F8F6]/95 backdrop-blur-md border-[#111214]/10'
          : 'bg-[#F8F8F6]/92 backdrop-blur-sm border-[#111214]/8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean brand element */}
        <a
          href="#nosotros"
          className="flex items-center shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700] rounded-sm"
          aria-label="CPlanning Construction & Business — Inicio"
        >
          <img
            src={COMPANY_INFO.logoImage}
            alt="CPlanning Construction & Business"
            className="h-9 sm:h-10 w-auto object-contain mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#111214]/80"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#111214] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#F5B700] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryCta}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-[#111214] text-white hover:bg-[#23252A] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
          >
            Cotizar Proyecto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#111214] hover:bg-[#111214]/5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F8F6] border-t border-[#111214]/10 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="min-h-[44px] flex items-center px-3 text-base font-medium text-[#111214] hover:bg-[#EFEFE9] rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="mt-2 min-h-[44px] w-full flex items-center justify-center px-4 py-2.5 text-sm font-semibold bg-[#F5B700] text-[#111214] hover:bg-[#D9A100] rounded-md transition-colors cursor-pointer"
            >
              Cotizar Proyecto
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
