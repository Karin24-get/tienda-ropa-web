import { useEffect, useState } from 'react';
import { useCart } from '../context/cartStore';
import type { TallaDisponible } from '../context/cartStore';
import type { Producto } from '../types/catalog';

export interface ProductDetailModalProps {
  producto: Producto | null;
  categoriaNombre: string;
  onClose: () => void;
}

const SIZES: TallaDisponible[] = ['XS', 'S', 'M', 'L', 'XL'];

const SIZE_GUIDE_ROWS: Array<{
  talla: TallaDisponible;
  pecho: string;
  cintura: string;
  largo: string;
}> = [
  { talla: 'XS', pecho: '82 - 86', cintura: '64 - 68', largo: '62' },
  { talla: 'S', pecho: '87 - 92', cintura: '69 - 74', largo: '64' },
  { talla: 'M', pecho: '93 - 98', cintura: '75 - 80', largo: '66' },
  { talla: 'L', pecho: '99 - 104', cintura: '81 - 87', largo: '68' },
  { talla: 'XL', pecho: '105 - 112', cintura: '88 - 95', largo: '70' },
];

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

function getInitialSize(producto: Producto): TallaDisponible {
  const firstAvailable = producto.variantes.find(
    (variante) =>
      variante.stockActual > 0 &&
      SIZES.includes(variante.talla as TallaDisponible),
  );
  if (firstAvailable) {
    return firstAvailable.talla as TallaDisponible;
  }
  return 'M';
}

export function ProductDetailModal({
  producto,
  categoriaNombre,
  onClose,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!producto) {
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
  }, [producto, onClose]);

  if (!producto) {
    return null;
  }

  return (
    <ProductDetailModalContent
      key={producto.idProducto}
      producto={producto}
      categoriaNombre={categoriaNombre}
      onClose={onClose}
    />
  );
}

interface ProductDetailModalContentProps {
  producto: Producto;
  categoriaNombre: string;
  onClose: () => void;
}

function ProductDetailModalContent({
  producto,
  categoriaNombre,
  onClose,
}: ProductDetailModalContentProps) {
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<TallaDisponible>(() =>
    getInitialSize(producto),
  );
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const orderedImages = [...producto.imagenes].sort((a, b) => {
    if (a.esPrincipal !== b.esPrincipal) {
      return a.esPrincipal ? -1 : 1;
    }
    return a.orden - b.orden;
  });

  const currentImage =
    orderedImages[activeImageIndex]?.urlImagen ?? orderedImages[0]?.urlImagen ?? '';

  const matchingVariant = producto.variantes.find(
    (variante) => variante.talla === selectedSize,
  );
  const isOutOfStock =
    matchingVariant !== undefined && matchingVariant.stockActual === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      return;
    }
    addItem(producto, selectedSize);
    setAddedFeedback(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1E1C]/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F5] border border-[#1F1E1C]/15 text-[#1F1E1C]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de producto"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center border border-[#1F1E1C]/15 bg-[#FAF8F5]/95 text-[#1F1E1C] transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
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

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Columna fotográfica */}
          <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-[#1F1E1C]/12 p-4 sm:p-6 bg-[#FAF8F5]">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#1F1E1C]/10 bg-[#1F1E1C]/5">
              <img
                src={currentImage}
                alt={producto.nombre}
                className="h-full w-full object-cover object-center"
              />
              {producto.enTendencia && (
                <span className="absolute top-3 left-3 bg-[#4B584A] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]">
                  Tendencia
                </span>
              )}
            </div>

            {orderedImages.length > 1 && (
              <div className="mt-3 flex items-center gap-2.5">
                {orderedImages.map((imagen, index) => {
                  const isActive = index === activeImageIndex;
                  return (
                    <button
                      key={imagen.idImagen}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Ver imagen ${index + 1} de ${producto.nombre}`}
                      className={[
                        'h-16 w-12 overflow-hidden border transition-colors cursor-pointer',
                        isActive
                          ? 'border-[#4B584A] ring-1 ring-[#4B584A]'
                          : 'border-[#1F1E1C]/15 opacity-70 hover:opacity-100',
                      ].join(' ')}
                    >
                      <img
                        src={imagen.urlImagen}
                        alt=""
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columna de detalle */}
          <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="space-y-5">
              <div className="space-y-2 pr-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                  {categoriaNombre}
                </p>
                <h2
                  id="modal-product-title"
                  className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#1F1E1C]"
                >
                  {producto.nombre}
                </h2>
                <p className="pt-1 text-base sm:text-lg font-medium tracking-[0.06em] text-[#1F1E1C]">
                  {usdFormatter.format(producto.precioVenta)} USD
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#1F1E1C]/72 border-t border-[#1F1E1C]/12 pt-5">
                {producto.descripcion}
              </p>

              {/* Selector de talla + enlace Guía de tallas */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#1F1E1C]">
                    Talla:{' '}
                    <strong className="font-medium text-[#4B584A]">
                      {selectedSize}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    aria-expanded={showSizeGuide}
                    className="text-xs uppercase tracking-[0.14em] text-[#4B584A] underline underline-offset-4 hover:text-[#1F1E1C] transition-colors cursor-pointer"
                  >
                    {showSizeGuide ? 'Ocultar guía de tallas' : 'Guía de tallas'}
                  </button>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Seleccionar talla"
                  className="grid grid-cols-5 gap-2"
                >
                  {SIZES.map((size) => {
                    const variant = producto.variantes.find(
                      (v) => v.talla === size,
                    );
                    const disabled =
                      variant !== undefined && variant.stockActual === 0;
                    const isSelected = selectedSize === size;

                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={disabled}
                        onClick={() => {
                          setSelectedSize(size);
                          setAddedFeedback(false);
                        }}
                        className={[
                          'py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors duration-200',
                          disabled
                            ? 'border-[#1F1E1C]/10 text-[#1F1E1C]/30 line-through cursor-not-allowed'
                            : isSelected
                              ? 'bg-[#1F1E1C] border-[#1F1E1C] text-[#FAF8F5] cursor-pointer'
                              : 'bg-[#FAF8F5] border-[#1F1E1C]/20 text-[#1F1E1C] hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer',
                        ].join(' ')}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {matchingVariant && matchingVariant.stockActual > 0 && (
                  <p className="text-[11px] tracking-[0.06em] text-[#4B584A]">
                    Disponible en stock ({matchingVariant.stockActual}{' '}
                    {matchingVariant.stockActual === 1 ? 'unidad' : 'unidades'})
                  </p>
                )}
              </div>

              {/* Tabla Guía de tallas desplegable */}
              {showSizeGuide && (
                <div className="border border-[#1F1E1C]/15 bg-[#FAF8F5] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#4B584A] font-medium">
                      Guía de tallas (cm)
                    </p>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#1F1E1C]/55">
                      Medidas aproximadas
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#1F1E1C]/15 text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/65">
                          <th className="py-2 pr-3 font-medium">Talla</th>
                          <th className="py-2 px-3 font-medium">Pecho (cm)</th>
                          <th className="py-2 px-3 font-medium">Cintura (cm)</th>
                          <th className="py-2 pl-3 font-medium">Largo (cm)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_GUIDE_ROWS.map((row) => {
                          const isCurrent = row.talla === selectedSize;
                          return (
                            <tr
                              key={row.talla}
                              className={[
                                'border-b border-[#1F1E1C]/10 last:border-b-0',
                                isCurrent
                                  ? 'bg-[#4B584A]/10 text-[#1F1E1C] font-medium'
                                  : 'text-[#1F1E1C]/80',
                              ].join(' ')}
                            >
                              <td className="py-2 pr-3">{row.talla}</td>
                              <td className="py-2 px-3">{row.pecho}</td>
                              <td className="py-2 px-3">{row.cintura}</td>
                              <td className="py-2 pl-3">{row.largo}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Acción principal */}
            <div className="space-y-3 pt-4 border-t border-[#1F1E1C]/12">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className={[
                  'w-full py-3.5 text-xs uppercase tracking-[0.2em] transition-colors duration-200',
                  isOutOfStock
                    ? 'bg-[#1F1E1C]/30 text-[#FAF8F5] cursor-not-allowed'
                    : 'bg-[#1F1E1C] text-[#FAF8F5] hover:bg-[#4B584A] cursor-pointer',
                ].join(' ')}
              >
                {isOutOfStock ? 'Talla agotada' : 'Agregar al carrito'}
              </button>

              {addedFeedback && (
                <div className="flex items-center justify-between border border-[#4B584A]/35 bg-[#4B584A]/8 px-4 py-2.5 text-xs">
                  <span className="text-[#4B584A] font-medium">
                    Agregado al carrito (Talla {selectedSize})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openCart();
                    }}
                    className="uppercase tracking-[0.14em] text-[#1F1E1C] underline underline-offset-4 hover:text-[#4B584A] cursor-pointer"
                  >
                    Ver carrito
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailModal;
