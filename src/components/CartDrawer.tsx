import { useEffect, useState } from 'react';
import { useCart } from '../context/cartStore';
import type { CartItem } from '../context/cartStore';
import { BRAND_NAME } from '../data/mockCatalog';
import type { Producto } from '../types/catalog';

const WHATSAPP_NUMBERS = [
  { label: 'WhatsApp 1 (0981092879)', number: '593981092879' },
  { label: 'WhatsApp 2 (0963136429)', number: '593963136429' },
] as const;

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

function buildWhatsAppOrderUrl(
  phoneNumber: string,
  items: CartItem[],
  total: number,
): string {
  const lines = [
    `Hola ${BRAND_NAME}, deseo confirmar mi pedido (envío dentro de Ecuador):`,
    '',
    ...items.map((item) => {
      const lineSubtotal = usdFormatter.format(
        item.producto.precioVenta * item.cantidad,
      );
      return `• ${item.producto.nombre} | Talla: ${item.talla} | Cant: ${item.cantidad} | Subtotal: ${lineSubtotal} USD`;
    }),
    '',
    `Total: ${usdFormatter.format(total)} USD`,
  ];

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function getThumbnail(producto: Producto): string {
  const principal = producto.imagenes.find((img) => img.esPrincipal);
  return principal?.urlImagen ?? producto.imagenes[0]?.urlImagen ?? '';
}

export function CartDrawer() {
  const { isOpen, closeCart } = useCart();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  return <CartDrawerContent />;
}

function CartDrawerContent() {
  const {
    items,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [lastOrderUrl, setLastOrderUrl] = useState('');
  const [lastWhatsAppLabel, setLastWhatsAppLabel] = useState('');

  const handleConfirmWhatsApp = (phoneNumber: string, label: string) => {
    const whatsappUrl = buildWhatsAppOrderUrl(phoneNumber, items, subtotal);
    setLastOrderUrl(whatsappUrl);
    setLastWhatsAppLabel(label);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    clearCart();
    setCheckoutDone(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1E1C]/50 backdrop-blur-[2px]"
      onClick={closeCart}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] text-[#1F1E1C] border-l border-[#1F1E1C]/15"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-[#1F1E1C]/12 px-6 py-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Tu Selección
            </p>
            <h2
              id="cart-drawer-title"
              className="font-serif text-xl font-normal text-[#1F1E1C]"
            >
              Carrito ({totalItems})
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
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

        {/* Lista de artículos */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkoutDone ? (
            <div className="py-12 text-center space-y-4 border border-[#4B584A]/30 bg-[#4B584A]/8 px-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#4B584A] font-medium">
                Pedido listo en WhatsApp
              </p>
              <p className="font-serif text-2xl text-[#1F1E1C]">
                Gracias por elegir {BRAND_NAME}
              </p>
              <p className="text-xs leading-relaxed text-[#1F1E1C]/70">
                Abrimos tu resumen de compra en {lastWhatsAppLabel || 'WhatsApp'} para coordinar el envío dentro de Ecuador.
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                {lastOrderUrl && (
                  <a
                    href={lastOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full bg-[#4B584A] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF8F5] hover:bg-[#1F1E1C] transition-colors"
                  >
                    Abrir WhatsApp nuevamente
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  className="w-full border border-[#1F1E1C] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#1F1E1C] hover:bg-[#1F1E1C] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Seguir explorando
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-serif text-xl text-[#1F1E1C]">
                Tu carrito está vacío
              </p>
              <p className="text-xs leading-relaxed text-[#1F1E1C]/65">
                Explora la colección y selecciona tu talla para añadir prendas.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 border border-[#1F1E1C] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#1F1E1C] hover:bg-[#1F1E1C] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1F1E1C]/12">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <div className="h-24 w-20 shrink-0 overflow-hidden border border-[#1F1E1C]/12 bg-[#1F1E1C]/5">
                    <img
                      src={getThumbnail(item.producto)}
                      alt={item.producto.nombre}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-sm leading-snug text-[#1F1E1C]">
                          {item.producto.nombre}
                        </p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#4B584A]">
                          Talla {item.talla}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Eliminar ${item.producto.nombre} talla ${item.talla}`}
                        className="text-[11px] uppercase tracking-[0.12em] text-[#1F1E1C]/50 hover:text-[#1F1E1C] cursor-pointer"
                      >
                        Quitar
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#1F1E1C]/20">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Reducir cantidad"
                          className="h-7 w-7 text-xs text-[#1F1E1C] hover:bg-[#1F1E1C]/8 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="min-w-[28px] text-center text-xs">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Aumentar cantidad"
                          className="h-7 w-7 text-xs text-[#1F1E1C] hover:bg-[#1F1E1C]/8 cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-xs font-medium tracking-[0.05em] text-[#1F1E1C]">
                        {usdFormatter.format(
                          item.producto.precioVenta * item.cantidad,
                        )}{' '}
                        USD
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pie del carrito */}
        {items.length > 0 && !checkoutDone && (
          <div className="border-t border-[#1F1E1C]/15 px-6 py-5 space-y-4 bg-[#FAF8F5]">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[#1F1E1C]/70">
                Subtotal
              </span>
              <span className="font-serif text-lg text-[#1F1E1C]">
                {usdFormatter.format(subtotal)} USD
              </span>
            </div>

            <div className="space-y-2.5">
              <p className="border border-[#4B584A]/25 bg-[#4B584A]/8 px-3 py-2 text-[11px] leading-snug text-[#4B584A] text-center">
                Pagos por transferencia bancaria o efectivo (Ambato y Guaranda)
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#1F1E1C]/65 text-center">
                Elige una línea de WhatsApp • Envíos a todo el Ecuador
              </p>
              {WHATSAPP_NUMBERS.map((line, index) => (
                <button
                  key={line.number}
                  type="button"
                  onClick={() => handleConfirmWhatsApp(line.number, line.label)}
                  className={[
                    'w-full py-3 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer',
                    index === 0
                      ? 'bg-[#1F1E1C] text-[#FAF8F5] hover:bg-[#4B584A]'
                      : 'border border-[#1F1E1C] bg-[#FAF8F5] text-[#1F1E1C] hover:bg-[#4B584A] hover:border-[#4B584A] hover:text-[#FAF8F5]',
                  ].join(' ')}
                >
                  Pedir por {line.label}
                </button>
              ))}
              <button
                type="button"
                onClick={clearCart}
                className="w-full py-2 text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]/60 hover:text-[#4B584A] transition-colors cursor-pointer"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
