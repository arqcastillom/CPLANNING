import React, { useState } from 'react';
import { MapPin, Compass, ArrowRight } from 'lucide-react';
import { BAJA_HUBS, COMPANY_INFO } from '../data/cplanningData';
import { useReveal } from '../hooks/useReveal';

interface LaBajaSectionProps {
  onSelectRegionForQuote: (regionName: string) => void;
}

export const LaBajaSection: React.FC<LaBajaSectionProps> = ({ onSelectRegionForQuote }) => {
  const [activeHubId, setActiveHubId] = useState<string>(BAJA_HUBS[0].id);
  const [coastFailed, setCoastFailed] = useState(false);
  const reveal = useReveal<HTMLDivElement>();

  const activeHub = BAJA_HUBS.find((h) => h.id === activeHubId) ?? BAJA_HUBS[0];

  return (
    <section id="la-baja" className="bg-[#141518] text-white py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`reveal-section ${reveal.isVisible ? 'is-visible' : ''}`}
        >
          {/* Upper Regional Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 mb-12">
            <div className="aspect-[16/7] min-h-[260px] max-h-[420px] w-full relative">
              {!coastFailed ? (
                <img
                  src={COMPANY_INFO.bajaCoastImage}
                  alt="Costa y desierto de Baja California Sur entre La Paz y el Mar de Cortés"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  onError={() => setCoastFailed(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#1A1C22] to-[#2B2415]" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141518] via-[#141518]/55 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#F5B700] mb-2">
                    La Baja · Cobertura Regional
                  </p>
                  <h2
                    className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white max-w-2xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Construimos entendiendo el desierto, el viento y el Mar de Cortés.
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-mono text-[#E5E5E0]/90 tracking-wide">
                  LOS CABOS · LA PAZ · TODOS SANTOS · LOS BARRILES · EL SARGENTO
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Baja Hub Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Stylized Interactive SVG Map of Southern B.C.S. */}
            <div className="lg:col-span-5 bg-[#1B1D22] rounded-xl border border-white/10 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs font-mono text-[#F5B700]">CORREDOR SUR · B.C.S.</p>
                  <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                    Selecciona una plaza operativa
                  </h3>
                </div>
                <Compass className="w-5 h-5 text-[#F5B700]/80 shrink-0" />
              </div>

              <div className="relative w-full aspect-[4/3] my-2 bg-[#121317] rounded-lg border border-white/8 overflow-hidden">
                {/* Stylized Baja California Sur Peninsula Silhouette */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  role="img"
                  aria-label="Mapa interactivo de zonas de operación en Baja California Sur"
                >
                  {/* Sea grid lines */}
                  <line x1="0" y1="25" x2="100" y2="25" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.3" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.3" />
                  <line x1="0" y1="75" x2="100" y2="75" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.3" />
                  <line x1="33" y1="0" x2="33" y2="100" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.3" />
                  <line x1="66" y1="0" x2="66" y2="100" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.3" />

                  {/* Southern Peninsula Landmass */}
                  <path
                    d="M 18 8 L 38 14 L 46 28 L 43 40 L 55 44 L 58 55 L 67 65 L 64 80 L 56 92 L 46 86 L 40 72 L 34 58 L 28 40 L 14 22 Z"
                    fill="#262932"
                    stroke="#F5B700"
                    strokeOpacity="0.35"
                    strokeWidth="0.7"
                  />

                  {/* Connecting operational corridors */}
                  <polyline
                    points="43,42 54,46 64,65 57,88 38,61 43,42"
                    fill="none"
                    stroke="#F5B700"
                    strokeOpacity="0.35"
                    strokeWidth="0.6"
                    strokeDasharray="1.5 1.5"
                  />

                  {/* Sea labels */}
                  <text x="74" y="34" fill="#9CA3AF" fontSize="3.2" fontFamily="JetBrains Mono, monospace">
                    MAR DE CORTÉS
                  </text>
                  <text x="10" y="70" fill="#9CA3AF" fontSize="3.2" fontFamily="JetBrains Mono, monospace">
                    OCÉANO PACÍFICO
                  </text>

                  {/* Interactive clickable hubs */}
                  {BAJA_HUBS.map((hub) => {
                    const isSelected = hub.id === activeHub.id;
                    return (
                      <g
                        key={hub.id}
                        className="cursor-pointer"
                        onClick={() => setActiveHubId(hub.id)}
                      >
                        {isSelected && (
                          <circle
                            cx={hub.coordinates.x}
                            cy={hub.coordinates.y}
                            r="5.2"
                            fill="#F5B700"
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={hub.coordinates.x}
                          cy={hub.coordinates.y}
                          r={isSelected ? '2.6' : '1.9'}
                          fill={isSelected ? '#F5B700' : '#E5E5E0'}
                          stroke="#141518"
                          strokeWidth="0.7"
                        />
                        <text
                          x={hub.coordinates.x + (hub.id === 'todos-santos' ? -3 : 3.5)}
                          y={hub.coordinates.y + 1}
                          textAnchor={hub.id === 'todos-santos' ? 'end' : 'start'}
                          fill={isSelected ? '#F5B700' : '#E5E5E0'}
                          fontSize="3.6"
                          fontWeight={isSelected ? '700' : '500'}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {hub.name.split(' &')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <p className="text-xs text-[#A1A5AE] mt-2">
                Haz clic en cualquier punto del mapa o en los botones de destino para explorar el enfoque técnico regional.
              </p>
            </div>

            {/* Right: Destination Tabs + Active Regional Detail */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#1B1D22] rounded-xl border border-white/10 p-6 sm:p-8">
              <div>
                {/* Segmented interactive hub selector */}
                <div
                  className="flex flex-wrap gap-2 pb-6 border-b border-white/10"
                  role="tablist"
                  aria-label="Destinos de operación en Baja California Sur"
                >
                  {BAJA_HUBS.map((hub) => {
                    const active = hub.id === activeHub.id;
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveHubId(hub.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700] ${
                          active
                            ? 'bg-[#F5B700] text-[#111214] font-semibold'
                            : 'bg-[#141518] text-[#D1D5DB] hover:text-white border border-white/10'
                        }`}
                      >
                        {hub.name}
                      </button>
                    );
                  })}
                </div>

                {/* Active Hub Detail */}
                <div className="py-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#F5B700] font-mono mb-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeHub.regionTag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeHub.highlightStat}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                    {activeHub.name}
                  </h3>

                  <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed mb-6">
                    {activeHub.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-white mb-1.5">
                        Criterio de Ingeniería Local
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A5AE] leading-relaxed">
                        {activeHub.engineeringFocus}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white mb-1.5">
                        Tipologías Ejecutadas
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A5AE] leading-relaxed">
                        {activeHub.typologies.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-[#A1A5AE]">
                  ¿Tienes un terreno o proyecto en {activeHub.name}?
                </span>
                <button
                  type="button"
                  onClick={() => onSelectRegionForQuote(activeHub.name)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white text-[#111214] hover:bg-[#F5B700] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
                >
                  Evaluar proyecto en {activeHub.name.split(' &')[0]}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
