import { useState } from 'react';
import { useCart } from '../context/cartStore';
import { BRAND_NAME } from '../data/mockCatalog';

export type NavSection =
  | 'inicio'
  | 'dama'
  | 'caballero'
  | 'nino'
  | 'calzado'
  | 'accesorios'
  | 'novedades'
  | 'contacto';

export interface HeaderProps {
  cartCount?: number;
  onSelectGenero: (genero: 'Dama' | 'Caballero' | 'Niño' | '') => void;
  activeGenero: string;
  activeNav?: NavSection;
  onSelectInicio?: () => void;
  onSelectCalzado?: () => void;
  onSelectAccesorios?: () => void;
  onSelectNovedades?: () => void;
  onSelectContacto?: () => void;
  onOpenSearch?: () => void;
  onOpenClub?: () => void;
  isClubMember?: boolean;
}

export function Header({
  cartCount,
  onSelectGenero,
  activeGenero,
  activeNav,
  onSelectInicio,
  onSelectCalzado,
  onSelectAccesorios,
  onSelectNovedades,
  onSelectContacto,
  onOpenSearch,
  onOpenClub,
  isClubMember = false,
}: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const displayedCartCount = cartCount ?? totalItems;
  const resolvedActiveNav: NavSection =
    activeNav ??
    (activeGenero === 'Dama'
      ? 'dama'
      : activeGenero === 'Caballero'
        ? 'caballero'
        : activeGenero === 'Niño'
          ? 'nino'
          : 'inicio');

  const handleInicioClick = () => {
    setMobileMenuOpen(false);
    if (onSelectInicio) {
      onSelectInicio();
    } else {
      onSelectGenero('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectGenero = (genero: 'Dama' | 'Caballero' | 'Niño' | '') => {
    setMobileMenuOpen(false);
    onSelectGenero(genero);
  };

  const handleCalzadoClick = () => {
    setMobileMenuOpen(false);
    if (onSelectCalzado) {
      onSelectCalzado();
    } else {
      document
        .getElementById('novedades')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAccesoriosClick = () => {
    setMobileMenuOpen(false);
    if (onSelectAccesorios) {
      onSelectAccesorios();
    } else {
      document
        .getElementById('novedades')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNovedadesClick = () => {
    setMobileMenuOpen(false);
    if (onSelectNovedades) {
      onSelectNovedades();
    } else {
      document
        .getElementById('novedades')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactoClick = () => {
    setMobileMenuOpen(false);
    if (onSelectContacto) {
      onSelectContacto();
    } else {
      document
        .getElementById('contacto')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinkClass = (isActive: boolean) =>
    [
      'relative py-1 text-xs uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer',
      isActive
        ? 'text-[#4B584A] font-medium after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#4B584A]'
        : 'text-[#1F1E1C]/65 hover:text-[#1F1E1C]',
    ].join(' ');

  const mobileLinkClass = (isActive: boolean) =>
    [
      'flex w-full items-center justify-between py-3 text-left text-xs uppercase tracking-[0.18em] border-b border-[#1F1E1C]/12 last:border-b-0 transition-colors cursor-pointer',
      isActive
        ? 'text-[#4B584A] font-medium'
        : 'text-[#1F1E1C]/70 hover:text-[#1F1E1C]',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E6E1D9]">
      {/* Barra superior editorial */}
      <div className="bg-[#4B584A] text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-2 text-center text-[11px] sm:text-xs tracking-[0.08em] leading-snug">
          Atención y entregas en Ambato y Guaranda • Envíos a todo el Ecuador • Stock real actualizado
        </div>
      </div>

      {/* Header principal */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Izquierda: botón menú móvil + marca */}
          <div className="flex items-center gap-3 lg:flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="inline-flex lg:hidden items-center justify-center p-2 -ml-2 text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={handleInicioClick}
              className="group flex items-center text-left cursor-pointer focus:outline-none"
              aria-label={`Ir al inicio de ${BRAND_NAME}`}
            >
              {!logoError ? (
                <img
                  src="/logo-kea.png"
                  alt={BRAND_NAME}
                  onError={() => setLogoError(true)}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              ) : (
                <span className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-normal tracking-[0.34em] uppercase text-[#1F1E1C] group-hover:text-[#4B584A] transition-colors">
                  {BRAND_NAME}
                </span>
              )}
            </button>
          </div>

          {/* Centro: navegación escritorio */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 whitespace-nowrap"
          >
            <button
              type="button"
              onClick={handleInicioClick}
              aria-current={resolvedActiveNav === 'inicio' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'inicio')}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => handleSelectGenero('Dama')}
              aria-current={resolvedActiveNav === 'dama' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'dama')}
            >
              Dama
            </button>
            <button
              type="button"
              onClick={() => handleSelectGenero('Caballero')}
              aria-current={resolvedActiveNav === 'caballero' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'caballero')}
            >
              Caballero
            </button>
            <button
              type="button"
              onClick={() => handleSelectGenero('Niño')}
              aria-current={resolvedActiveNav === 'nino' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'nino')}
            >
              Niño
            </button>
            <button
              type="button"
              onClick={handleCalzadoClick}
              aria-current={resolvedActiveNav === 'calzado' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'calzado')}
            >
              Calzado
            </button>
            <button
              type="button"
              onClick={handleAccesoriosClick}
              aria-current={resolvedActiveNav === 'accesorios' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'accesorios')}
            >
              Accesorios
            </button>
            <button
              type="button"
              onClick={handleNovedadesClick}
              aria-current={resolvedActiveNav === 'novedades' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'novedades')}
            >
              Novedades
            </button>
            <button
              type="button"
              onClick={handleContactoClick}
              aria-current={resolvedActiveNav === 'contacto' ? 'page' : undefined}
              className={navLinkClass(resolvedActiveNav === 'contacto')}
            >
              Contacto
            </button>
          </nav>

          {/* Derecha: acciones (lupa búsqueda, bolsa carrito, casita Club KÉA) */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 lg:flex-1">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar prendas en el catálogo"
              title="Buscar"
              className="p-2 text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Carrito de compras, ${displayedCartCount} ${displayedCartCount === 1 ? 'artículo' : 'artículos'}`}
              title="Carrito de compras"
              className="relative p-2 text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span
                className={[
                  'absolute top-0.5 right-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-medium leading-none transition-colors',
                  displayedCartCount > 0
                    ? 'bg-[#4B584A] text-[#FAF8F5]'
                    : 'bg-[#1F1E1C]/12 text-[#1F1E1C]',
                ].join(' ')}
              >
                {displayedCartCount > 99 ? '99+' : displayedCartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenClub}
              aria-label="Club KÉA — Promociones y Rifas"
              title="Club KÉA — Promociones y Rifas"
              className="relative p-2 text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m3 10 9-7 9 7" />
                <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
                <path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" />
              </svg>
              {isClubMember && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#4B584A]"
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="lg:hidden border-t border-[#1F1E1C]/12 bg-[#FAF8F5] px-6 py-2"
        >
          <button
            type="button"
            onClick={handleInicioClick}
            aria-current={resolvedActiveNav === 'inicio' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'inicio')}
          >
            <span>Inicio</span>
            {resolvedActiveNav === 'inicio' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleSelectGenero('Dama')}
            aria-current={resolvedActiveNav === 'dama' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'dama')}
          >
            <span>Dama</span>
            {resolvedActiveNav === 'dama' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleSelectGenero('Caballero')}
            aria-current={resolvedActiveNav === 'caballero' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'caballero')}
          >
            <span>Caballero</span>
            {resolvedActiveNav === 'caballero' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleSelectGenero('Niño')}
            aria-current={resolvedActiveNav === 'nino' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'nino')}
          >
            <span>Niño</span>
            {resolvedActiveNav === 'nino' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleCalzadoClick}
            aria-current={resolvedActiveNav === 'calzado' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'calzado')}
          >
            <span>Calzado</span>
            {resolvedActiveNav === 'calzado' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleAccesoriosClick}
            aria-current={resolvedActiveNav === 'accesorios' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'accesorios')}
          >
            <span>Accesorios</span>
            {resolvedActiveNav === 'accesorios' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleNovedadesClick}
            aria-current={resolvedActiveNav === 'novedades' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'novedades')}
          >
            <span>Novedades</span>
            {resolvedActiveNav === 'novedades' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleContactoClick}
            aria-current={resolvedActiveNav === 'contacto' ? 'page' : undefined}
            className={mobileLinkClass(resolvedActiveNav === 'contacto')}
          >
            <span>Contacto</span>
            {resolvedActiveNav === 'contacto' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B584A]" aria-hidden="true" />
            )}
          </button>
        </nav>
      )}
    </header>
  );
}

export default Header;
