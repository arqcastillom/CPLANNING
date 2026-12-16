import React from 'react';
import { COMPANY_INFO } from '../data/cplanningData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111214] text-[#C7CAD1] py-12 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <p className="font-display text-lg font-bold text-white tracking-tight">
              CPlanning<span className="text-[#F5B700]">.</span> Construction &amp; Business
            </p>
            <p className="text-xs text-[#9CA3AF] mt-1.5 max-w-md">
              {COMPANY_INFO.address}
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium"
            aria-label="Navegación en pie de página"
          >
            <a href="#nosotros" className="hover:text-[#F5B700] transition-colors whitespace-nowrap">
              Nosotros
            </a>
            <a href="#portafolio" className="hover:text-[#F5B700] transition-colors whitespace-nowrap">
              Portafolio
            </a>
            <a href="#la-baja" className="hover:text-[#F5B700] transition-colors whitespace-nowrap">
              La Baja
            </a>
            <a href="#contacto" className="hover:text-[#F5B700] transition-colors whitespace-nowrap">
              Contacto
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8A8E96]">
          <p>
            © {year} CPlanning Construction &amp; Business · Dirección General: {COMPANY_INFO.ceo}
          </p>
          <p>
            Los Cabos · La Paz · Todos Santos · Los Barriles · El Sargento
          </p>
        </div>
      </div>
    </footer>
  );
};
