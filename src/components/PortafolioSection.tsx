import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/cplanningData';
import { ArchitecturalBlueprint } from './ArchitecturalBlueprint';
import { useReveal } from '../hooks/useReveal';

interface PortafolioSectionProps {
  onSelectProjectForQuote: (service: string, projectName: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Desarrollo e Inversión',
  'Residencial',
  'Comercial',
];

export const PortafolioSection: React.FC<PortafolioSectionProps> = ({
  onSelectProjectForQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const reveal = useReveal<HTMLDivElement>();

  const filteredProjects =
    activeCategory === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        setActiveSlideIndex((prev) =>
          (prev + 1) % selectedProject.gallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveSlideIndex((prev) =>
          (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: PortfolioProject) => {
    setSelectedProject(project);
    setActiveSlideIndex(0);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="portafolio" className="bg-[#F8F8F6] py-16 sm:py-24 border-b border-[#111214]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`reveal-section ${reveal.isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header + Interactive Category Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C6800] mb-2">
                Portafolio · Obras y Casos de Éxito
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                Retos constructivos resueltos con precisión y rentabilidad.
              </h2>
            </div>

            {/* Functional interactive filter tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEFE9] rounded-lg border border-[#111214]/8 self-start lg:self-auto"
              role="group"
              aria-label="Filtrar portafolio por categoría"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700] ${
                      isActive
                        ? 'bg-white text-[#111214] font-semibold shadow-sm'
                        : 'text-[#55585F] hover:text-[#111214]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const isFeatured =
                activeCategory === 'Todos' && index === 0 && project.featured;
              const imgFailed = failedImages[project.id];

              return (
                <article
                  key={project.id}
                  onClick={() => openProjectModal(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectModal(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Ver galería y reseña de ${project.title}`}
                  className={`group bg-white rounded-xl border border-[#111214]/10 hover:border-[#111214]/30 overflow-hidden transition-all duration-200 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700] ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Visual Media Container */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#15171C] ${
                      isFeatured ? 'aspect-[16/9] sm:aspect-[16/8]' : 'aspect-[4/3]'
                    }`}
                  >
                    {project.image && !imgFailed ? (
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.location}`}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                      />
                    ) : (
                      <ArchitecturalBlueprint
                        variant={project.blueprintVariant}
                        title={project.title}
                        subtitle={project.location}
                      />
                    )}

                    {/* Subtle dark hover scrim only on photo cards */}
                    {project.image && !imgFailed && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-200"
                      />
                    )}
                  </div>

                  {/* Card Body: Clean unboxed metadata + Reto & Logros */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#55585F] mb-2">
                        <span className="font-medium text-[#8C6800]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#111214] group-hover:text-[#8C6800] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55585F] mt-1 mb-4">
                        {project.subtitle}
                      </p>

                      <div className="space-y-3 pt-4 border-t border-[#111214]/8 text-xs sm:text-sm">
                        <div>
                          <span className="font-semibold text-[#111214]">El reto: </span>
                          <span className="text-[#55585F] line-clamp-2">{project.challenge}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#111214]">Logros: </span>
                          <span className="text-[#55585F] line-clamp-2">{project.achievement}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#111214]/8 flex items-center justify-between text-xs font-semibold text-[#111214]">
                      <span className="font-mono tabular-nums text-[#55585F]">
                        {project.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5 group-hover:text-[#8C6800] transition-colors">
                        Ver galería y reseña
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Project Gallery & Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0C0D0F]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#111214]/15 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside Modal */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#111214]/10 bg-[#F8F8F6]">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#55585F]">
                  <span className="font-semibold text-[#8C6800]">{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#111214] mt-0.5"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-10 h-10 rounded-md flex items-center justify-center text-[#111214] hover:bg-[#111214]/8 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
                aria-label="Cerrar galería del proyecto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Gallery Viewport */}
            <div className="relative bg-[#141518] aspect-[16/9] max-h-[420px] w-full overflow-hidden">
              {(() => {
                const currentSlide =
                  selectedProject.gallery[activeSlideIndex] ?? selectedProject.gallery[0];
                const slideFailed = failedImages[currentSlide.id];

                if (currentSlide.image && !slideFailed) {
                  return (
                    <img
                      src={currentSlide.image}
                      alt={`${selectedProject.title} — ${currentSlide.label}`}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(currentSlide.id)}
                    />
                  );
                }

                return (
                  <ArchitecturalBlueprint
                    variant={currentSlide.blueprintVariant ?? selectedProject.blueprintVariant}
                    title={currentSlide.label}
                    subtitle={selectedProject.location}
                  />
                );
              })()}

              {/* Slide Prev / Next Arrows if multiple slides */}
              {selectedProject.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex(
                        (prev) =>
                          (prev - 1 + selectedProject.gallery.length) %
                          selectedProject.gallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-[#F5B700] hover:text-[#111214] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex(
                        (prev) => (prev + 1) % selectedProject.gallery.length
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-[#F5B700] hover:text-[#111214] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Siguiente imagen"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Slide Switcher Tabs + Caption */}
            <div className="bg-[#EFEFE9] px-5 sm:px-7 py-3 border-b border-[#111214]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#4A4D54]">
                {selectedProject.gallery[activeSlideIndex]?.caption}
              </p>

              {selectedProject.gallery.length > 1 && (
                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedProject.gallery.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        idx === activeSlideIndex
                          ? 'bg-[#111214] text-white'
                          : 'bg-white text-[#55585F] hover:text-[#111214]'
                      }`}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reto, Logros & Especificaciones */}
            <div className="p-5 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#F8F8F6] p-5 rounded-xl border border-[#111214]/8">
                  <p className="text-xs font-mono text-[#8C6800] mb-1.5">01 · EL RETO DEL PROYECTO</p>
                  <p className="text-sm text-[#33363D] leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="bg-[#F8F8F6] p-5 rounded-xl border border-[#111214]/8">
                  <p className="text-xs font-mono text-[#8C6800] mb-1.5">02 · LOGROS Y RESULTADOS</p>
                  <p className="text-sm text-[#33363D] leading-relaxed">
                    {selectedProject.achievement}
                  </p>
                </div>
              </div>

              {/* Specs strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#111214]/10">
                {selectedProject.specs.map((spec) => (
                  <div key={spec.label}>
                    <p className="text-xs text-[#55585F]">{spec.label}</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-[#111214] mt-0.5">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#55585F]">
                  Supervisión directa por el equipo de ingeniería CPlanning en Baja California Sur.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const projectTitle = selectedProject.title;
                    const service = selectedProject.quoteService;
                    setSelectedProject(null);
                    onSelectProjectForQuote(service, projectTitle);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#F5B700] text-[#111214] hover:bg-[#D9A100] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cotizar un proyecto similar
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
