import React from 'react';

interface ArchitecturalBlueprintProps {
  variant: 'calypso' | 'ficus' | 'majagua' | 'puresmile' | 'olmo' | 'cabopulmo';
  title: string;
  subtitle?: string;
}

export const ArchitecturalBlueprint: React.FC<ArchitecturalBlueprintProps> = ({
  variant,
  title,
  subtitle,
}) => {
  return (
    <div className="relative w-full h-full bg-[#15171C] text-[#E5E5E0] overflow-hidden select-none flex flex-col justify-between p-5 sm:p-6">
      {/* Subtle architectural grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E5E0" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {/* Top technical header */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#A1A5AE]">
        <span>PLANO ARQUITECTÓNICO · CPLANNING</span>
        <span className="text-[#F5B700]">ESCALA 1:100</span>
      </div>

      {/* Central vector elevation / floorplan per project */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-3">
        {variant === 'olmo' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <rect x="24" y="26" width="272" height="128" stroke="#E5E5E0" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="44" y="42" width="144" height="96" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="188" y="64" width="88" height="74" stroke="#F5B700" strokeWidth="1.8" />
            <line x1="44" y1="90" x2="188" y2="90" stroke="#E5E5E0" strokeWidth="1.2" />
            <line x1="116" y1="42" x2="116" y2="138" stroke="#E5E5E0" strokeWidth="1.2" />
            <path d="M 188 102 A 22 22 0 0 1 210 80" stroke="#F5B700" strokeWidth="1" strokeDasharray="2 2" />
            <text x="54" y="68" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">REC. PRINCIPAL</text>
            <text x="124" y="68" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">REC. 02</text>
            <text x="54" y="118" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">ESTANCIA / COMEDOR</text>
            <text x="198" y="106" fill="#F5B700" fontSize="8" fontFamily="JetBrains Mono, monospace">PATIO LOTE ESQUINA</text>
          </svg>
        )}

        {variant === 'cabopulmo' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <line x1="20" y1="142" x2="300" y2="142" stroke="#F5B700" strokeWidth="1.5" />
            <polygon points="48,142 48,72 152,52 152,142" stroke="#FFFFFF" strokeWidth="1.8" />
            <polygon points="152,142 152,78 264,78 264,142" stroke="#E5E5E0" strokeWidth="1.5" />
            <line x1="60" y1="54" x2="162" y2="34" stroke="#F5B700" strokeWidth="2" />
            <rect x="74" y="96" width="52" height="46" stroke="#E5E5E0" strokeWidth="1.2" />
            <rect x="176" y="98" width="64" height="28" stroke="#E5E5E0" strokeWidth="1.2" />
            <circle cx="268" cy="40" r="10" stroke="#F5B700" strokeWidth="1.2" />
            <path d="M 248 44 Q 210 55 180 62" stroke="#F5B700" strokeWidth="1" strokeDasharray="3 3" />
            <text x="54" y="158" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">CUBIERTA TÉRMICA + VENTILACIÓN PASIVA</text>
          </svg>
        )}

        {variant === 'calypso' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <path d="M 24 146 Q 120 132 296 116" stroke="#F5B700" strokeWidth="1.4" strokeDasharray="4 3" />
            <rect x="44" y="88" width="70" height="48" stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x="114" y="64" width="78" height="62" stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x="192" y="42" width="84" height="72" stroke="#F5B700" strokeWidth="1.8" />
            <line x1="36" y1="88" x2="114" y2="88" stroke="#F5B700" strokeWidth="2" />
            <line x1="106" y1="64" x2="192" y2="64" stroke="#F5B700" strokeWidth="2" />
            <text x="48" y="162" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">ESCALONAMIENTO EN PENDIENTE · LA VENTANA</text>
          </svg>
        )}

        {variant === 'ficus' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <rect x="42" y="40" width="128" height="100" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="170" y="40" width="108" height="100" stroke="#F5B700" strokeWidth="1.4" strokeDasharray="5 3" />
            <line x1="42" y1="90" x2="170" y2="90" stroke="#E5E5E0" strokeWidth="1.2" />
            <text x="58" y="70" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ETAPA 1 · 70 m²</text>
            <text x="184" y="92" fill="#F5B700" fontSize="8.5" fontFamily="JetBrains Mono, monospace">AMPLIACIÓN FUTURA</text>
          </svg>
        )}

        {variant === 'majagua' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <rect x="34" y="38" width="110" height="104" stroke="#E5E5E0" strokeWidth="1.6" />
            <rect x="144" y="38" width="142" height="104" stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x="144" y="74" width="24" height="54" stroke="#F5B700" strokeWidth="1.8" />
            <text x="48" y="94" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">COCINA IND.</text>
            <text x="188" y="88" fill="#FFFFFF" fontSize="8" fontFamily="JetBrains Mono, monospace">SALÓN Y TERRAZA</text>
            <text x="178" y="106" fill="#F5B700" fontSize="8" fontFamily="JetBrains Mono, monospace">BARRA PRINCIPAL</text>
          </svg>
        )}

        {variant === 'puresmile' && (
          <svg viewBox="0 0 320 180" className="w-full max-w-[290px] h-auto" fill="none">
            <rect x="36" y="36" width="248" height="108" stroke="#FFFFFF" strokeWidth="1.8" />
            <line x1="118" y1="36" x2="118" y2="144" stroke="#F5B700" strokeWidth="1.5" />
            <line x1="118" y1="90" x2="284" y2="90" stroke="#E5E5E0" strokeWidth="1.2" />
            <line x1="201" y1="36" x2="201" y2="144" stroke="#E5E5E0" strokeWidth="1.2" />
            <text x="50" y="92" fill="#F5B700" fontSize="8" fontFamily="JetBrains Mono, monospace">RECEPCIÓN</text>
            <text x="132" y="66" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">CUBÍCULO 01</text>
            <text x="214" y="66" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">CUBÍCULO 02</text>
            <text x="132" y="120" fill="#A1A5AE" fontSize="8" fontFamily="JetBrains Mono, monospace">ESTERILIZACIÓN</text>
          </svg>
        )}
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/10 pt-3">
        <div>
          <p className="text-xs font-medium text-white">{title}</p>
          {subtitle && <p className="text-[11px] text-[#A1A5AE] mt-0.5">{subtitle}</p>}
        </div>
        <span className="text-[10px] font-mono text-[#F5B700] whitespace-nowrap">CPLANNING CAD</span>
      </div>
    </div>
  );
};
