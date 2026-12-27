import { useState } from 'react';
import type { Banner } from '../types/catalog';

export interface HeroProps {
  banners: Banner[];
  onAction: (enlace: string) => void;
}

export function Hero({ banners, onAction }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeBanners = banners
    .filter((banner) => banner.activo)
    .sort((a, b) => a.orden - b.orden);

  if (activeBanners.length === 0) {
    return null;
  }

  const currentIndex = activeIndex % activeBanners.length;
  const currentBanner = activeBanners[currentIndex];
  const hasMultiple = activeBanners.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % activeBanners.length);
  };

  return (
    <section
      aria-label="Destacados de temporada"
      aria-roledescription="carousel"
      className="w-full bg-[#FAF8F5] border-b border-[#E6E1D9]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Columna editorial izquierda */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6 lg:pr-6">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              <span className="inline-block h-[1px] w-8 bg-[#4B584A]" aria-hidden="true" />
              <span>
                Edición de Temporada •{' '}
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(activeBanners.length).padStart(2, '0')}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-[-0.01em] text-[#1F1E1C]">
              {currentBanner.titulo}
            </h1>

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#6E6A63]">
              {currentBanner.subtitulo}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onAction(currentBanner.enlace)}
                className="inline-flex items-center gap-3 bg-[#1F1E1C] px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors duration-200 hover:bg-[#4B584A] cursor-pointer"
              >
                <span>{currentBanner.textoBoton}</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>

            {/* Controles del carrusel */}
            {hasMultiple && (
              <div className="pt-6 w-full flex items-center justify-between border-t border-[#E6E1D9]">
                {/* Puntos indicadores */}
                <div className="flex items-center gap-2.5" role="tablist" aria-label="Seleccionar look editorial">
                  {activeBanners.map((banner, index) => {
                    const isSelected = index === currentIndex;
                    return (
                      <button
                        key={banner.idBanner}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Ver banner ${index + 1}: ${banner.titulo}`}
                        onClick={() => setActiveIndex(index)}
                        className={[
                          'h-2 rounded-full transition-all duration-300 cursor-pointer',
                          isSelected
                            ? 'w-8 bg-[#4B584A]'
                            : 'w-2 bg-[#E6E1D9] hover:bg-[#6E6A63]',
                        ].join(' ')}
                      />
                    );
                  })}
                </div>

                {/* Botones anterior / siguiente */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Banner anterior"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#E6E1D9] bg-[#FFFFFF] text-[#1F1E1C] transition-colors duration-200 hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Banner siguiente"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#E6E1D9] bg-[#FFFFFF] text-[#1F1E1C] transition-colors duration-200 hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Columna fotográfica editorial derecha */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#E6E1D9] bg-[#FFFFFF] p-2 sm:p-3">
              <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
                <img
                  key={currentBanner.idBanner}
                  src={currentBanner.imagenUrl}
                  alt={currentBanner.titulo}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
