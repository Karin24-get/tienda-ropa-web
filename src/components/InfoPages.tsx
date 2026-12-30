import { BRAND_NAME } from '../data/mockCatalog';

export type InfoPageKey = 'faq' | 'privacidad' | 'terminos';

export interface InfoPagesProps {
  page: InfoPageKey;
  onSelectPage: (page: InfoPageKey) => void;
  onBack: () => void;
}

const WHATSAPP_LINES = [
  {
    label: 'WhatsApp 1',
    display: '0981092879',
    href: 'https://wa.me/593981092879',
  },
  {
    label: 'WhatsApp 2',
    display: '0963136429',
    href: 'https://wa.me/593963136429',
  },
] as const;

const FAQ_ITEMS = [
  {
    question: '¿Cómo elijo mi talla correcta entre XS y XL?',
    answer:
      'Todas nuestras prendas cuentan con tallaje estándar desde XS hasta XL. Dentro del detalle de cada producto puedes abrir la “Guía de tallas” para consultar las medidas aproximadas en centímetros (pecho, cintura y largo). Si dudas entre dos tallas o buscas un calce más relajado, escríbenos por WhatsApp y te asesoramos según el tejido de la prenda.',
  },
  {
    question: '¿Cómo funcionan los cambios hasta 15 días?',
    answer:
      'Puedes solicitar un cambio de talla o prenda dentro de los 15 días calendario posteriores a la recepción de tu pedido. La prenda debe encontrarse sin uso, sin lavado, en perfecto estado y con sus etiquetas originales. Coordinamos el proceso directamente contigo por WhatsApp.',
  },
  {
    question: '¿Realizan envíos a todo el Ecuador y cuánto tardan?',
    answer:
      'Sí. Realizamos envíos seguros únicamente dentro de Ecuador. Una vez confirmado tu pedido por WhatsApp, despachamos tu compra con número de guía para seguimiento. El tiempo estimado de entrega es de 24 a 48 horas laborables en ciudades principales y hasta 72 horas en cantones secundarios.',
  },
  {
    question: '¿Cómo realizo mi pedido y qué métodos de pago aceptan?',
    answer:
      'Agrega al carrito las prendas y tallas que deseas y abre el ícono de la bolsa en la parte superior. Al elegir “Pedir por WhatsApp 1 (0981092879)” o “Pedir por WhatsApp 2 (0963136429)”, se generará automáticamente un mensaje con el detalle completo de tu selección, cantidades, subtotales y total en USD. Los pagos se coordinan directamente por WhatsApp mediante transferencia bancaria en Ecuador.',
  },
  {
    question: '¿El stock mostrado en la tienda está actualizado?',
    answer:
      'Sí, mantenemos nuestro catálogo actualizado con stock real por talla. Al confirmar tu orden por WhatsApp validamos de inmediato tu reserva para garantizar el despacho sin contratiempos.',
  },
] as const;

const INFO_TABS: Array<{ key: InfoPageKey; label: string }> = [
  { key: 'faq', label: 'Preguntas frecuentes' },
  { key: 'privacidad', label: 'Política de privacidad' },
  { key: 'terminos', label: 'Términos de atención' },
];

export function InfoPages({ page, onSelectPage, onBack }: InfoPagesProps) {
  return (
    <section className="w-full bg-[#FAF8F5] text-[#1F1E1C]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Barra superior de retorno y navegación entre páginas informativas */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between pb-8 border-b border-[#1F1E1C]/12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#1F1E1C] hover:text-[#4B584A] transition-colors cursor-pointer self-start"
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
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
            <span>Volver a la tienda</span>
          </button>

          <nav
            aria-label="Secciones informativas"
            className="flex flex-wrap items-center gap-2"
          >
            {INFO_TABS.map((tab) => {
              const isActive = tab.key === page;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectPage(tab.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'px-3.5 py-2 text-[11px] uppercase tracking-[0.15em] border transition-colors cursor-pointer',
                    isActive
                      ? 'bg-[#4B584A] border-[#4B584A] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] border-[#1F1E1C]/15 text-[#1F1E1C]/75 hover:border-[#4B584A] hover:text-[#4B584A]',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Contenido principal según vista activa */}
        {page === 'faq' && (
          <div className="pt-10 sm:pt-12 space-y-10">
            <header className="space-y-3">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                <span className="inline-block h-[1px] w-7 bg-[#4B584A]" aria-hidden="true" />
                <span>Guía de Compra • {BRAND_NAME}</span>
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#1F1E1C]">
                Preguntas frecuentes
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#1F1E1C]/70">
                Respuestas claras sobre tallas XS–XL, cambios fáciles hasta 15 días, envíos dentro de Ecuador y pedidos directos por WhatsApp.
              </p>
            </header>

            <div className="divide-y divide-[#1F1E1C]/12 border-y border-[#1F1E1C]/12">
              {FAQ_ITEMS.map((item, index) => (
                <details
                  key={item.question}
                  open={index === 0}
                  className="group py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-serif text-lg sm:text-xl text-[#1F1E1C] transition-colors hover:text-[#4B584A] [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#1F1E1C]/15 text-sm font-sans text-[#4B584A] transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pt-4 pr-8 text-sm leading-relaxed text-[#1F1E1C]/75">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}

        {page === 'privacidad' && (
          <article className="pt-10 sm:pt-12 space-y-10">
            <header className="space-y-3">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                <span className="inline-block h-[1px] w-7 bg-[#4B584A]" aria-hidden="true" />
                <span>Transparencia • {BRAND_NAME}</span>
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#1F1E1C]">
                Política de privacidad
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#1F1E1C]/70">
                En {BRAND_NAME} cuidamos tu información personal con criterio editorial, claridad y respeto absoluto por tu privacidad.
              </p>
            </header>

            <div className="space-y-8 border-t border-[#1F1E1C]/12 pt-8 text-sm leading-relaxed text-[#1F1E1C]/78">
              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  1. Datos que recopilamos
                </h2>
                <p>
                  Al coordinar tu compra a través de nuestras líneas oficiales de WhatsApp en Ecuador, solicitamos únicamente la información indispensable para procesar y entregar tu pedido: nombre completo, número de contacto, ciudad, dirección de entrega y referencia de pago.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  2. Uso de la información
                </h2>
                <p>
                  Tus datos se utilizan exclusivamente para confirmar disponibilidad de tallas, emitir comprobantes, coordinar el despacho mediante courier nacional y atender solicitudes de cambios dentro del plazo vigente.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  3. Resguardo y confidencialidad
                </h2>
                <p>
                  No vendemos ni compartimos tu información personal con terceros ajenos a la logística de entrega en Ecuador. En cualquier momento puedes solicitar la actualización o eliminación de tus datos escribiéndonos directamente por WhatsApp.
                </p>
              </section>
            </div>
          </article>
        )}

        {page === 'terminos' && (
          <article className="pt-10 sm:pt-12 space-y-10">
            <header className="space-y-3">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                <span className="inline-block h-[1px] w-7 bg-[#4B584A]" aria-hidden="true" />
                <span>Condiciones de Servicio • {BRAND_NAME}</span>
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#1F1E1C]">
                Términos de atención
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#1F1E1C]/70">
                Lineamientos claros sobre precios en USD, reservas por WhatsApp, cobertura de envíos en Ecuador y cambios de prendas.
              </p>
            </header>

            <div className="space-y-8 border-t border-[#1F1E1C]/12 pt-8 text-sm leading-relaxed text-[#1F1E1C]/78">
              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  1. Precios y métodos de pago en Ecuador
                </h2>
                <p>
                  Todos los precios del catálogo de {BRAND_NAME} se muestran en dólares estadounidenses (USD). El pedido y el pago se coordinan directamente por WhatsApp mediante transferencia bancaria en Ecuador, validando de inmediato el stock real de la talla elegida.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  2. Envíos exclusivos dentro de Ecuador
                </h2>
                <p>
                  Nuestra atención comercial y logística de envíos opera únicamente dentro del territorio ecuatoriano. El costo y tiempo estimado de entrega se informan de manera transparente antes de confirmar tu despacho.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl text-[#1F1E1C]">
                  3. Cambios fáciles hasta 15 días
                </h2>
                <p>
                  Aceptamos cambios por talla o por otra prenda disponible hasta 15 días después de recibida tu compra, siempre que la prenda no presente señales de uso, conserve sus etiquetas originales y sea enviada en su empaque correspondiente.
                </p>
              </section>
            </div>
          </article>
        )}

        {/* Bloque de acceso directo a WhatsApp y regreso */}
        <div className="mt-14 border border-[#1F1E1C]/15 bg-[#FAF8F5] p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Atención directa en Ecuador
            </p>
            <h2 className="font-serif text-2xl text-[#1F1E1C]">
              ¿Necesitas asesoría personalizada?
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#1F1E1C]/70">
              Escríbenos a cualquiera de nuestras dos líneas oficiales de WhatsApp para consultas de tallas, cambios o seguimiento de tu envío.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            {WHATSAPP_LINES.map((line, index) => (
              <a
                key={line.display}
                href={line.href}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'inline-flex items-center justify-center gap-2.5 px-5 py-3 text-xs uppercase tracking-[0.16em] transition-colors',
                  index === 0
                    ? 'bg-[#1F1E1C] text-[#FAF8F5] hover:bg-[#4B584A]'
                    : 'border border-[#1F1E1C] text-[#1F1E1C] hover:bg-[#4B584A] hover:border-[#4B584A] hover:text-[#FAF8F5]',
                ].join(' ')}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                </svg>
                <span>
                  {line.label} ({line.display})
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#4B584A] underline underline-offset-4 hover:text-[#1F1E1C] transition-colors cursor-pointer"
            >
              Regresar al catálogo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InfoPages;
