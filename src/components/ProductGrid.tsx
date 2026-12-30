import type { Categoria, Producto } from '../types/catalog';

export interface ProductGridProps {
  productos: Producto[];
  categorias: Categoria[];
  activeLabel: string;
  hasActiveFilter: boolean;
  onResetFilter: () => void;
  onSelectProduct: (producto: Producto) => void;
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

function getPrincipalImage(producto: Producto): string {
  const principal = producto.imagenes.find((img) => img.esPrincipal);
  if (principal) {
    return principal.urlImagen;
  }
  const sorted = [...producto.imagenes].sort((a, b) => a.orden - b.orden);
  return sorted[0]?.urlImagen ?? '';
}

function getSecondaryImage(producto: Producto): string | null {
  const secondary = [...producto.imagenes]
    .filter((img) => !img.esPrincipal)
    .sort((a, b) => a.orden - b.orden)[0];
  return secondary?.urlImagen ?? null;
}

export function ProductGrid({
  productos,
  categorias,
  activeLabel,
  hasActiveFilter,
  onResetFilter,
  onSelectProduct,
}: ProductGridProps) {
  const categoriaById = new Map(
    categorias.map((categoria) => [categoria.idCategoria, categoria.nombre]),
  );

  return (
    <section
      id="novedades"
      aria-labelledby="catalogo-heading"
      className="w-full bg-[#FAF8F5] scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Encabezado de la grilla */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-8 mb-10 sm:mb-12 border-b border-[#1F1E1C]/12">
          <div className="space-y-2.5">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              <span className="inline-block h-[1px] w-7 bg-[#4B584A]" aria-hidden="true" />
              <span>Selección de Temporada</span>
            </p>
            <h2
              id="catalogo-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.01em] text-[#1F1E1C]"
            >
              {activeLabel}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <span className="text-xs uppercase tracking-[0.16em] text-[#1F1E1C]/60">
              {productos.length} {productos.length === 1 ? 'prenda' : 'prendas'}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilter}
                className="text-xs uppercase tracking-[0.16em] text-[#4B584A] underline underline-offset-4 hover:text-[#1F1E1C] transition-colors cursor-pointer"
              >
                Ver todo
              </button>
            )}
          </div>
        </div>

        {/* Grilla minimalista y responsive: 2 columnas móvil, 4 escritorio */}
        {productos.length === 0 ? (
          <div className="py-16 text-center border border-[#1F1E1C]/12">
            <p className="font-serif text-xl text-[#1F1E1C]">
              No hay prendas disponibles en esta categoría.
            </p>
            <button
              type="button"
              onClick={onResetFilter}
              className="mt-6 bg-[#1F1E1C] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF8F5] hover:bg-[#4B584A] transition-colors cursor-pointer"
            >
              Mostrar todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:gap-x-8 lg:gap-y-14">
            {productos.map((producto) => {
              const mainImg = getPrincipalImage(producto);
              const hoverImg = getSecondaryImage(producto);
              const categoriaNombre =
                categoriaById.get(producto.idCategoria) ?? 'Colección';

              return (
                <article
                  key={producto.idProducto}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(producto)}
                    aria-label={`Ver detalles de ${producto.nombre}`}
                    className="flex flex-col text-left cursor-pointer focus:outline-none"
                  >
                    {/* Imagen editorial */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#1F1E1C]/12 bg-[#1F1E1C]/5">
                      <img
                        src={mainImg}
                        alt={producto.nombre}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      {hoverImg && (
                        <img
                          src={hoverImg}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      )}

                      {producto.enTendencia && (
                        <span className="absolute top-3 left-3 bg-[#4B584A] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]">
                          Tendencia
                        </span>
                      )}

                      <span className="absolute inset-x-3 bottom-3 bg-[#1F1E1C]/92 py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5] opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 group-hover:bg-[#4B584A]">
                        Ver detalle
                      </span>
                    </div>

                    {/* Información de producto */}
                    <div className="pt-4 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#4B584A]">
                        {categoriaNombre}
                      </p>
                      <h3 className="font-serif text-sm sm:text-base lg:text-[1.05rem] font-normal leading-snug text-[#1F1E1C] group-hover:text-[#4B584A] transition-colors">
                        {producto.nombre}
                      </h3>
                      <p className="pt-0.5 text-xs sm:text-sm font-medium tracking-[0.06em] text-[#1F1E1C]/80">
                        {usdFormatter.format(producto.precioVenta)} USD
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
