import React, { useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { COMPANY_INFO, SERVICE_PILLARS } from '../data/cplanningData';
import { useReveal } from '../hooks/useReveal';

interface NosotrosSectionProps {
  onNavigateContact: () => void;
}

export const NosotrosSection: React.FC<NosotrosSectionProps> = ({ onNavigateContact }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const visionReveal = useReveal<HTMLDivElement>();
  const servicesReveal = useReveal<HTMLDivElement>();

  return (
    <section id="nosotros" className="pt-16">
      {/* HERO: Fondo Proyecto Calypso + Sobrepuesto Equipo de Trabajo */}
      <div className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden bg-[#111214]">
        {/* Background: Proyecto Calypso */}
        {!heroImgFailed ? (
          <img
            src={COMPANY_INFO.heroImage}
            alt="Proyecto Condominios Calypso frente al Mar de Cortés en La Ventana, Baja California Sur"
            className="absolute inset-0 w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#181B22] via-[#111214] to-[#2B2618]" />
        )}

        {/* Measured contrast scrim for WCAG AA+ legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0D0F]/92 via-[#0C0D0F]/76 to-[#0C0D0F]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0D0F]/80 via-transparent to-[#0C0D0F]/30"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Typographic Core */}
            <div className="lg:col-span-7 text-white">
              <p className="hero-enter text-xs sm:text-sm font-medium tracking-[0.06em] text-[#F5B700] mb-4">
                La Paz, Baja California Sur · Construcción y Consultoría
              </p>

              <h1
                className="hero-enter-delay-1 font-display font-bold tracking-tight text-white leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                CPlanning Construction.{' '}
                <span className="text-[#F5B700] block sm:inline">
                  Hacemos con pasión lo que nos gusta, construir.
                </span>
              </h1>

              <p className="hero-enter-delay-2 text-base sm:text-lg text-[#E5E5E0]/92 leading-relaxed max-w-[60ch] mb-8">
                Somos una empresa de construcción y consultoría dirigida por nuestro CEO, el{' '}
                <strong className="font-semibold text-white">Ing. Eric Castillo</strong>, junto a un
                equipo multidisciplinario enfocado en proyectos de alto valor en Baja California Sur.
              </p>

              <div className="hero-enter-delay-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#F5B700] text-[#111214] hover:bg-[#FFD038] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Solicitar Consultoría
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#portafolio"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/25 hover:border-[#F5B700] hover:text-[#F5B700] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
                >
                  Explorar Portafolio
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right column: Equipo de trabajo sobrepuesto sobre Proyecto Calypso */}
            <div className="lg:col-span-5 hero-enter-delay-1">
              <div className="relative mx-auto max-w-[460px]">
                {/* Architectural offset frame & corner registration accents */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#F5B700]/55 rounded-xl pointer-events-none"
                />

                <figure className="relative overflow-hidden rounded-xl bg-[#181A1F] border border-white/15 shadow-2xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    {!teamImgFailed ? (
                      <img
                        src={COMPANY_INFO.teamImage}
                        alt="Equipo CPlanning Construction: Eve, Ing. Eric Castillo, Carlos y equipo de obra en Baja California Sur"
                        className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                        onError={() => setTeamImgFailed(true)}
                      />
                    ) : (
                      <div className="w-full h-full bg-[#1F2229] flex items-center justify-center p-6 text-center">
                        <span className="text-sm font-medium text-white/80">
                          Ing. Eric Castillo · Equipo CPlanning Construction
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Subtle dark bottom scrim inside card for caption */}
                  <figcaption className="bg-[#111214]/95 px-5 py-4 border-t border-white/10">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Ing. Eric Castillo · Eve · Carlos
                      </p>
                      <p className="text-xs text-[#B5B8BF] mt-0.5">
                        CEO · Costos · Administración y Equipo de Obra
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Credential & Coverage Strip (below hero split) */}
      <div className="bg-[#141518] text-white border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-r border-white/10 pr-4 last:border-r-0">
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#F5B700]">
                2017
              </p>
              <p className="text-xs sm:text-sm text-[#C7CAD1] mt-1">
                Fundación en La Paz, B.C.S.
              </p>
            </div>
            <div className="lg:border-r border-white/10 pr-4">
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                3 Divisiones
              </p>
              <p className="text-xs sm:text-sm text-[#C7CAD1] mt-1">
                Diseño, Construcción y Consultoría
              </p>
            </div>
            <div className="border-r border-white/10 pr-4">
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                Llave en Mano
              </p>
              <p className="text-xs sm:text-sm text-[#C7CAD1] mt-1">
                Control de costos, obra y entrega
              </p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                5 Destinos
              </p>
              <p className="text-xs sm:text-sm text-[#C7CAD1] mt-1">
                Los Cabos · La Paz · Todos Santos · Los Barriles · El Sargento
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visión, Misión y Capacidades */}
      <div className="bg-[#F8F8F6] py-16 sm:py-24 border-b border-[#111214]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={visionReveal.ref}
            className={`reveal-section ${visionReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#111214]/10`}
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#8C6800] mb-3">
                Nosotros · Identidad Corporativa
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111214] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Ingeniería aplicada y visión patrimonial en Baja California Sur.
              </h2>
              <p className="text-sm sm:text-base text-[#55585F] leading-relaxed mt-4">
                Con sede en La Paz y alcance estratégico en{' '}
                <strong className="font-medium text-[#111214]">
                  Los Cabos, La Paz, Todos Santos, Los Barriles y El Sargento
                </strong>
                , transformamos terrenos e inversiones en obras sólidas y rentables.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="bg-[#EFEFE9] p-6 sm:p-7 rounded-xl border border-[#111214]/8">
                <p className="text-xs font-mono text-[#8C6800] mb-2">01 · Nuestra Misión</p>
                <h3 className="font-display text-lg font-semibold text-[#111214] mb-2.5">
                  Contribuir con conocimiento y profesionalismo
                </h3>
                <p className="text-sm text-[#4A4D54] leading-relaxed">
                  Contribuir al sector de la construcción con nuestro conocimiento técnico,
                  transparencia presupuestal y profesionalismo en cada proyecto que edificamos.
                </p>
              </div>

              <div className="bg-[#EFEFE9] p-6 sm:p-7 rounded-xl border border-[#111214]/8">
                <p className="text-xs font-mono text-[#8C6800] mb-2">02 · Nuestra Visión</p>
                <h3 className="font-display text-lg font-semibold text-[#111214] mb-2.5">
                  Expandir capacidades y formación continua
                </h3>
                <p className="text-sm text-[#4A4D54] leading-relaxed">
                  Expandir continuamente nuestras capacidades técnicas y formación profesional para
                  atender con excelencia a clientes particulares e inversionistas en toda la región.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Pilares de Servicio */}
          <div
            ref={servicesReveal.ref}
            className={`reveal-section ${servicesReveal.isVisible ? 'is-visible' : ''} pt-14`}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#8C6800] mb-2">
                  Capacidades Integrales
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111214]">
                  Soluciones de extremo a extremo
                </h2>
              </div>
              <p className="text-sm text-[#55585F] max-w-md">
                Integramos diseño arquitectónico, ejecución de obra y estructuración de negocios
                inmobiliarios bajo un mismo liderazgo técnico.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICE_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="bg-white p-6 sm:p-7 rounded-xl border border-[#111214]/10 hover:border-[#F5B700] transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#8C6800]">
                      {pillar.number}.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#111214] mt-3 mb-3 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#55585F] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
