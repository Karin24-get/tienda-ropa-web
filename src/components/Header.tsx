import { useState } from 'react';
import { useCart } from '../context/cartStore';
import { BRAND_NAME } from '../data/mockCatalog';

export interface HeaderProps {
  cartCount?: number;
  onSelectGenero: (genero: 'Dama' | 'Caballero' | '') => void;
  activeGenero: string;
}

export function Header({
  cartCount,
  onSelectGenero,
  activeGenero,
}: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const displayedCartCount = cartCount ?? totalItems;

  const handleSelectGenero = (genero: 'Dama' | 'Caballero' | '') => {
    onSelectGenero(genero);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (isActive: boolean) =>
    [
      'relative py-1 text-xs uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer',
      isActive
        ? 'text-[#4B584A] font-medium after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#4B584A]'
        : 'text-[#6E6A63] hover:text-[#1F1E1C]',
    ].join(' ');

  const mobileLinkClass = (isActive: boolean) =>
    [
      'block w-full py-3 text-left text-xs uppercase tracking-[0.18em] border-b border-[#E6E1D9]/70 transition-colors cursor-pointer',
      isActive
        ? 'text-[#4B584A] font-medium'
        : 'text-[#6E6A63] hover:text-[#1F1E1C]',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E6E1D9]">
      {/* Barra superior editorial */}
      <div className="bg-[#4B584A] text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-2 text-center text-[11px] sm:text-xs tracking-[0.08em] leading-snug">
          Envíos a todo el país • Cambios fáciles hasta 15 días • Stock real actualizado
        </div>
      </div>

      {/* Header principal */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Izquierda: botón menú móvil + marca */}
          <div className="flex items-center gap-3 md:flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="inline-flex md:hidden items-center justify-center p-2 -ml-2 text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer"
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
              onClick={() => handleSelectGenero('')}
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
            className="hidden md:flex items-center justify-center gap-7 lg:gap-9"
          >
            <button
              type="button"
              onClick={() => handleSelectGenero('')}
              className={navLinkClass(activeGenero === '')}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => handleSelectGenero('Dama')}
              className={navLinkClass(activeGenero === 'Dama')}
            >
              Dama
            </button>
            <button
              type="button"
              onClick={() => handleSelectGenero('Caballero')}
              className={navLinkClass(activeGenero === 'Caballero')}
            >
              Caballero
            </button>
            <a
              href="#novedades"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(false)}
            >
              Novedades
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(false)}
            >
              Contacto
            </a>
          </nav>

          {/* Derecha: acciones (búsqueda, favoritos, carrito) */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 md:flex-1">
            <button
              type="button"
              aria-label="Buscar prendas"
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
              aria-label="Favoritos"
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
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Carrito de compras, ${displayedCartCount} ${displayedCartCount === 1 ? 'artículo' : 'artículos'}`}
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
                    : 'bg-[#E6E1D9] text-[#1F1E1C]',
                ].join(' ')}
              >
                {displayedCartCount > 99 ? '99+' : displayedCartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#E6E1D9] bg-[#FFFFFF] px-6 py-2"
        >
          <button
            type="button"
            onClick={() => handleSelectGenero('')}
            className={mobileLinkClass(activeGenero === '')}
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => handleSelectGenero('Dama')}
            className={mobileLinkClass(activeGenero === 'Dama')}
          >
            Dama
          </button>
          <button
            type="button"
            onClick={() => handleSelectGenero('Caballero')}
            className={mobileLinkClass(activeGenero === 'Caballero')}
          >
            Caballero
          </button>
          <a
            href="#novedades"
            onClick={() => setMobileMenuOpen(false)}
            className={mobileLinkClass(false)}
          >
            Novedades
          </a>
          <a
            href="#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full py-3 text-left text-xs uppercase tracking-[0.18em] text-[#6E6A63] hover:text-[#1F1E1C] transition-colors"
          >
            Contacto
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
