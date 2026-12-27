import { BRAND_NAME } from '../data/mockCatalog';

const WHATSAPP_CONTACTS = [
  { display: '0981092879', href: 'https://wa.me/593981092879' },
  { display: '0963136429', href: 'https://wa.me/593963136429' },
] as const;
const INSTAGRAM_HANDLE = 'kea.atelier';
const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  onSelectGenero: (genero: 'Dama' | 'Caballero' | '') => void;
  onSelectNovedades: () => void;
}

export function Footer({ onSelectGenero, onSelectNovedades }: FooterProps) {
  return (
    <footer
      id="contacto"
      className="w-full bg-[#FAF8F5] text-[#1F1E1C] border-t border-[#1F1E1C]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Marca */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-serif text-2xl sm:text-[1.75rem] font-normal tracking-[0.34em] uppercase text-[#1F1E1C]">
              {BRAND_NAME}
            </p>
            <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#1F1E1C]/68">
              Moda editorial contemporánea para dama y caballero. Siluetas limpias, tejidos seleccionados y diseño atemporal.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-xs uppercase tracking-[0.16em] text-[#1F1E1C]/75">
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
                  onClick={onSelectNovedades}
                  className="hover:text-[#4B584A] transition-colors cursor-pointer"
                >
                  Novedades
                </button>
              </li>
            </ul>
          </div>

          {/* Políticas resumidas */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Políticas
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[#1F1E1C]/72">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4B584A]"
                />
                <span>Cambios hasta 15 días en prendas sin uso y con etiqueta.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4B584A]"
                />
                <span>Envíos a todo el Ecuador con seguimiento garantizado.</span>
              </li>
            </ul>
          </div>

          {/* Contacto WhatsApp / Instagram */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
              Contacto
            </h3>
            <p className="text-xs leading-relaxed text-[#1F1E1C]/68">
              Atención y envíos únicamente dentro de Ecuador.
            </p>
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
        <div className="mt-12 pt-6 border-t border-[#1F1E1C]/12 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] tracking-[0.12em] uppercase text-[#1F1E1C]/55">
          <p>
            © {CURRENT_YEAR} {BRAND_NAME}. Todos los derechos reservados.
          </p>
          <p>Ecuador • Moda Editorial</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
