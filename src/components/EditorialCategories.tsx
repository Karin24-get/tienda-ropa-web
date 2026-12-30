import type { Categoria } from '../types/catalog';

export interface EditorialCategoriesProps {
  categorias: Categoria[];
  selectedCategoriaId: number | null;
  onSelectCategoria: (idCategoria: number | null) => void;
  totalProductos: number;
}

export function EditorialCategories({
  categorias,
  selectedCategoriaId,
  onSelectCategoria,
  totalProductos,
}: EditorialCategoriesProps) {
  const activeCategorias = categorias.filter((categoria) => categoria.activa);
  const isAllSelected = selectedCategoriaId === null;

  return (
    <section
      id="categorias"
      aria-labelledby="categorias-heading"
      className="w-full bg-[#FAF8F5] border-b border-[#1F1E1C]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Encabezado y filtro rápido con opción "Todo" */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <div className="space-y-3">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              <span className="inline-block h-[1px] w-7 bg-[#4B584A]" aria-hidden="true" />
              <span>Categorías Editoriales</span>
            </p>
            <h2
              id="categorias-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.01em] text-[#1F1E1C]"
            >
              Explorar la colección
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isAllSelected}
              onClick={() => onSelectCategoria(null)}
              className={[
                'px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors duration-200 cursor-pointer',
                isAllSelected
                  ? 'bg-[#4B584A] border-[#4B584A] text-[#FAF8F5]'
                  : 'bg-[#FAF8F5] border-[#1F1E1C]/20 text-[#1F1E1C] hover:border-[#4B584A] hover:text-[#4B584A]',
              ].join(' ')}
            >
              Todo ({totalProductos})
            </button>

            {activeCategorias.map((categoria) => {
              const isSelected = selectedCategoriaId === categoria.idCategoria;
              return (
                <button
                  key={categoria.idCategoria}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategoria(categoria.idCategoria)}
                  className={[
                    'px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors duration-200 cursor-pointer',
                    isSelected
                      ? 'bg-[#1F1E1C] border-[#1F1E1C] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] border-[#1F1E1C]/15 text-[#1F1E1C]/75 hover:border-[#4B584A] hover:text-[#4B584A]',
                  ].join(' ')}
                >
                  {categoria.nombre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla editorial de categorías */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {activeCategorias.map((categoria) => {
            const isSelected = selectedCategoriaId === categoria.idCategoria;
            return (
              <button
                key={categoria.idCategoria}
                type="button"
                onClick={() =>
                  onSelectCategoria(isSelected ? null : categoria.idCategoria)
                }
                aria-pressed={isSelected}
                className={[
                  'group flex flex-col text-left bg-[#FAF8F5] border p-2 transition-all duration-300 cursor-pointer focus:outline-none',
                  isSelected
                    ? 'border-[#4B584A] ring-1 ring-[#4B584A]'
                    : 'border-[#1F1E1C]/12 hover:border-[#4B584A]/70',
                ].join(' ')}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F1E1C]/5">
                  <img
                    src={categoria.imagenUrl}
                    alt={categoria.nombre}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {isSelected && (
                    <span className="absolute top-2 left-2 bg-[#4B584A] px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#FAF8F5]">
                      Activa
                    </span>
                  )}
                </div>

                <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-2">
                  <div>
                    <p
                      className={[
                        'font-serif text-sm sm:text-base transition-colors',
                        isSelected
                          ? 'text-[#4B584A]'
                          : 'text-[#1F1E1C] group-hover:text-[#4B584A]',
                      ].join(' ')}
                    >
                      {categoria.nombre}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/55">
                      {categoria.genero}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={[
                      'h-1.5 w-1.5 rounded-full transition-colors',
                      isSelected
                        ? 'bg-[#4B584A]'
                        : 'bg-[#1F1E1C]/15 group-hover:bg-[#4B584A]',
                    ].join(' ')}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EditorialCategories;
