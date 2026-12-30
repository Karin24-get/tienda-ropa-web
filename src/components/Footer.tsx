import { BRAND_NAME } from '../data/mockCatalog';
import type { InfoPageKey } from './InfoPages';

// Horario editable de atención en Ecuador
const BUSINESS_HOURS = 'Lunes a Sábado · 09:00 a 19:00';

const WHATSAPP_CONTACTS = [
  { display: '0981092879', href: 'https://wa.me/593981092879' },
  { display: '0963136429', href: 'https://wa.me/593963136429' },
] as const;

const INSTAGRAM_HANDLE = 'kea.atelier';
const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  onSelectInicio: () => void;
  onSelectGenero: (genero: 'Dama' | 'Caballero' | 'Niño' | '') => void;
  onSelectCalzado?: () => void;
  onSelectAccesorios?: () => void;
  onSelectNovedades: () => void;
  onOpenInfoPage: (page: InfoPageKey) => void;
}

export function Footer({
  onSelectInicio,
  onSelectGenero,
  onSelectCalzado,
  onSelectAccesorios,
  onSelectNovedades,
  onOpenInfoPage,
}: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contacto"
      className="w-full bg-[#FAF8F5] text-[#1F1E1C] border-t border-[#1F1E1C]/15 scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Grilla editorial de 4 columnas en escritorio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10">
          {/* Columna 1: Marca KÉA y Volver arriba */}
          <div className="space-y-5">
            <p className="font-serif text-2xl sm:text-[1.75rem] font-normal tracking-[0.34em] uppercase text-[#1F1E1C]">
              {BRAND_NAME}
            </p>
            <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#1F1E1C]/68">
              Moda editorial contemporánea para dama y caballero. Siluetas limpias, tejidos seleccionados y diseño atemporal.
            </p>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-2 border border-[#1F1E1C]/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#1F1E1C] transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
            >
              <span>Volver arriba</span>
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5" />
                <path d="m6 11 6-6 6 6" />
              </svg>
            </button>
          </div>

          {/* Columna 2: Navegación */}
          <div className="space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Navegación
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-[0.16em] text-[#1F1E1C]/75">
              <li>
                <button
                  type="button"
                  onClick={onSelectInicio}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectGenero('Dama')}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Dama
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectGenero('Caballero')}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Caballero
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectGenero('Niño')}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Niño
                </button>
              </li>
              {onSelectCalzado && (
                <li>
                  <button
                    type="button"
                    onClick={onSelectCalzado}
                    className="hover:text-[#4B584A] transition-colors cursor-pointer"
                  >
                    Calzado
                  </button>
                </li>
              )}
              {onSelectAccesorios && (
                <li>
                  <button
                    type="button"
                    onClick={onSelectAccesorios}
                    className="hover:text-[#4B584A] transition-colors cursor-pointer"
                  >
                    Accesorios
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={onSelectNovedades}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Novedades
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 3: Políticas de la tienda y Métodos de pago */}
          <div className="space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Políticas de la tienda
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-[0.14em] text-[#1F1E1C]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoPage('faq')}
                  className="text-left hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Preguntas frecuentes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoPage('privacidad')}
                  className="text-left hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Política de privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoPage('terminos')}
                  className="text-left hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Términos de atención
                </button>
              </li>
            </ul>

            <div className="pt-3 border-t border-[#1F1E1C]/12 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#4B584A] font-medium">
                Métodos de pago
              </p>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#1F1E1C]/72">
                <li className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4B584A]"
                  />
                  <span>Transferencia bancaria (coordinación por WhatsApp)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4B584A]"
                  />
                  <span>Efectivo (contra entrega en Ambato y Guaranda)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Columna 4: Contacto y logística en Ecuador */}
          <div className="space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Contacto y logística
            </h3>

            <div className="space-y-1.5 text-xs leading-relaxed text-[#1F1E1C]/72">
              <p className="font-medium text-[#1F1E1C]">{BUSINESS_HOURS}</p>
              <p>
                Atención y entregas en Ambato y Guaranda • Envíos a todo el Ecuador
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              {WHATSAPP_CONTACTS.map((contact, index) => (
                <a
                  key={contact.display}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    'inline-flex items-center justify-between gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors',
                    index === 0
                      ? 'bg-[#1F1E1C] text-[#FAF8F5] hover:bg-[#4B584A]'
                      : 'border border-[#1F1E1C]/25 text-[#1F1E1C] hover:border-[#4B584A] hover:text-[#4B584A]',
                  ].join(' ')}
                >
                  <span className="inline-flex items-center gap-2">
                    <svg
                      className="h-3.5 w-3.5"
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
                    <span>WhatsApp {index + 1}</span>
                  </span>
                  <span className="tracking-[0.12em]">{contact.display}</span>
                </a>
              ))}

              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-[11px] uppercase tracking-[0.16em] text-[#4B584A] hover:text-[#1F1E1C] transition-colors"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram @{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-14 pt-6 border-t border-[#1F1E1C]/12 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] tracking-[0.12em] uppercase text-[#1F1E1C]/55">
          <p>
            © {CURRENT_YEAR} {BRAND_NAME}. Todos los derechos reservados.
          </p>
          <p>Ambato y Guaranda • Envíos a todo el Ecuador</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
