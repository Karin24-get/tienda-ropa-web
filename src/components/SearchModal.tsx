import { useEffect, useMemo, useRef, useState } from 'react';
import { categorias, productos } from '../data/mockCatalog';
import type { Producto } from '../types/catalog';

export type QuickCategoryKey =
  | 'dama'
  | 'caballero'
  | 'nino'
  | 'calzado'
  | 'accesorios';

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (producto: Producto) => void;
  onSelectQuickCategory: (category: QuickCategoryKey) => void;
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

const QUICK_CATEGORIES: Array<{ key: QuickCategoryKey; label: string }> = [
  { key: 'dama', label: 'Dama' },
  { key: 'caballero', label: 'Caballero' },
  { key: 'nino', label: 'Niño' },
  { key: 'calzado', label: 'Calzado' },
  { key: 'accesorios', label: 'Accesorios' },
];

const QUICK_SEARCH_TERMS = [
  'Tommy Hilfiger',
  "Levi's",
  'Calvin Klein',
  'Adidas',
  'Nautica',
  'Michael Kors',
  'Talla S',
  'Talla M',
  'Talla L',
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getMainImage(producto: Producto): string {
  const principal = producto.imagenes.find((img) => img.esPrincipal);
  return principal?.urlImagen ?? producto.imagenes[0]?.urlImagen ?? '';
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectQuickCategory,
}: SearchModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <SearchModalContent
      onClose={onClose}
      onSelectProduct={onSelectProduct}
      onSelectQuickCategory={onSelectQuickCategory}
    />
  );
}

interface SearchModalContentProps {
  onClose: () => void;
  onSelectProduct: (producto: Producto) => void;
  onSelectQuickCategory: (category: QuickCategoryKey) => void;
}

function SearchModalContent({
  onClose,
  onSelectProduct,
  onSelectQuickCategory,
}: SearchModalContentProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const categoriaById = useMemo(
    () => new Map(categorias.map((categoria) => [categoria.idCategoria, categoria])),
    [],
  );

  const results = useMemo(() => {
    const activeProducts = productos.filter((p) => p.estado === 'Activo');
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
      return activeProducts.filter((p) => p.enTendencia).slice(0, 8);
    }

    const cleanedTokens = normalizedQuery
      .replace(/\btalla\b/g, '')
      .split(/\s+/)
      .filter(Boolean);

    if (cleanedTokens.length === 0) {
      return activeProducts.slice(0, 8);
    }

    return activeProducts.filter((producto) => {
      const categoria = categoriaById.get(producto.idCategoria);
      const availableSizes = producto.variantes
        .filter((v) => v.stockActual > 0)
        .map((v) => normalizeText(v.talla));
      const allSizes = producto.variantes.map((v) => normalizeText(v.talla));

      const searchableText = normalizeText(
        [
          producto.nombre,
          producto.descripcion,
          categoria?.nombre ?? '',
          categoria?.genero ?? '',
          categoria?.slug ?? '',
          ...producto.variantes.map((v) => v.color),
        ].join(' '),
      );

      return cleanedTokens.every((token) => {
        if (searchableText.includes(token)) {
          return true;
        }
        return (
          availableSizes.some((size) => size === token) ||
          allSizes.some((size) => size === token && token.length >= 2)
        );
      });
    });
  }, [categoriaById, query]);

  const isSearching = query.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1F1E1C]/55 backdrop-blur-[2px] p-4 sm:pt-14 sm:px-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden bg-[#FAF8F5] border border-[#1F1E1C]/15 text-[#1F1E1C]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabecera y barra de búsqueda */}
        <div className="border-b border-[#1F1E1C]/12 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                Búsqueda Instantánea
              </p>
              <h2
                id="search-modal-title"
                className="font-serif text-xl sm:text-2xl font-normal text-[#1F1E1C]"
              >
                Buscar en KÉA
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar búsqueda"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#1F1E1C]/15 text-[#1F1E1C] transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div className="relative flex items-center">
            <svg
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#4B584A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por prenda, marca (Tommy, Levi's, CK), categoría o talla (S, M, 34)..."
              className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] py-3 pl-10 pr-20 text-sm text-[#1F1E1C] placeholder:text-[#1F1E1C]/45 focus:border-[#4B584A] focus:outline-none"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 text-[11px] uppercase tracking-[0.14em] text-[#4B584A] hover:text-[#1F1E1C] cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Accesos rápidos por sección */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#1F1E1C]/55 mr-1">
                Secciones:
              </span>
              {QUICK_CATEGORIES.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectQuickCategory(item.key);
                  }}
                  className="border border-[#4B584A]/35 bg-[#4B584A]/8 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#4B584A] transition-colors hover:bg-[#4B584A] hover:text-[#FAF8F5] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#1F1E1C]/55 mr-1">
                Sugerencias:
              </span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="border border-[#1F1E1C]/15 px-2.5 py-1 text-[11px] tracking-[0.06em] text-[#1F1E1C]/75 transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resultados instantáneos */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1F1E1C]/60">
              {isSearching
                ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} para “${query.trim()}”`
                : 'Prendas destacadas de temporada'}
            </p>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center border border-[#1F1E1C]/12 space-y-3">
              <p className="font-serif text-lg text-[#1F1E1C]">
                No encontramos prendas con esa búsqueda.
              </p>
              <p className="text-xs text-[#1F1E1C]/65">
                Prueba con otra marca, categoría (Dama, Caballero, Niño, Calzado, Accesorios) o talla.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-2 bg-[#1F1E1C] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#FAF8F5] hover:bg-[#4B584A] transition-colors cursor-pointer"
              >
                Ver sugerencias
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {results.map((producto) => {
                const categoriaNombre =
                  categoriaById.get(producto.idCategoria)?.nombre ?? 'Colección';
                const activeSizes = Array.from(
                  new Set(
                    producto.variantes
                      .filter((v) => v.stockActual > 0)
                      .map((v) => v.talla),
                  ),
                );

                return (
                  <li key={producto.idProducto}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(producto);
                      }}
                      className="group flex w-full items-center gap-3.5 border border-[#1F1E1C]/12 bg-[#FAF8F5] p-2.5 text-left transition-colors hover:border-[#4B584A] cursor-pointer"
                    >
                      <div className="h-20 w-16 shrink-0 overflow-hidden border border-[#1F1E1C]/10 bg-[#1F1E1C]/5">
                        <img
                          src={getMainImage(producto)}
                          alt={producto.nombre}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#4B584A]">
                          {categoriaNombre}
                        </p>
                        <p className="truncate font-serif text-sm text-[#1F1E1C] group-hover:text-[#4B584A] transition-colors">
                          {producto.nombre}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="text-xs font-medium text-[#1F1E1C]">
                            {usdFormatter.format(producto.precioVenta)} USD
                          </span>
                          {activeSizes.length > 0 && (
                            <span className="truncate text-[10px] uppercase tracking-[0.1em] text-[#1F1E1C]/55">
                              Tallas: {activeSizes.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchModal;
