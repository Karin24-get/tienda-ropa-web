import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { BRAND_NAME } from '../data/mockCatalog';

export interface ClubKeaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegistered?: () => void;
}

interface ClubMemberRecord {
  nombre: string;
  whatsapp: string;
  ciudad: string;
  categoriaFavorita: string;
  tallaFavorita: string;
  aceptaPromos: boolean;
  codigo: string;
  fechaRegistro: string;
}

const STORAGE_KEY = 'kea_club_member';

const FAVORITE_CATEGORIES = [
  'Dama',
  'Caballero',
  'Niño',
  'Calzado',
  'Accesorios',
] as const;

const FAVORITE_SIZES = [
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'Numérica / Única',
] as const;

function readSavedMember(): ClubMemberRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<ClubMemberRecord>;
    if (parsed && typeof parsed.codigo === 'string' && typeof parsed.nombre === 'string') {
      return {
        nombre: parsed.nombre,
        whatsapp: parsed.whatsapp ?? '',
        ciudad: parsed.ciudad ?? '',
        categoriaFavorita: parsed.categoriaFavorita ?? 'Dama',
        tallaFavorita: parsed.tallaFavorita ?? 'M',
        aceptaPromos: Boolean(parsed.aceptaPromos),
        codigo: parsed.codigo,
        fechaRegistro: parsed.fechaRegistro ?? '',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function generateParticipationCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `KEA-${suffix}`;
}

export function ClubKeaModal({
  isOpen,
  onClose,
  onRegistered,
}: ClubKeaModalProps) {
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

  return <ClubKeaModalContent onClose={onClose} onRegistered={onRegistered} />;
}

interface ClubKeaModalContentProps {
  onClose: () => void;
  onRegistered?: () => void;
}

function ClubKeaModalContent({
  onClose,
  onRegistered,
}: ClubKeaModalContentProps) {
  const [savedMember, setSavedMember] = useState<ClubMemberRecord | null>(() =>
    readSavedMember(),
  );
  const [isEditing, setIsEditing] = useState(() => readSavedMember() === null);

  const [nombre, setNombre] = useState(() => savedMember?.nombre ?? '');
  const [whatsapp, setWhatsapp] = useState(() => savedMember?.whatsapp ?? '');
  const [ciudad, setCiudad] = useState(() => savedMember?.ciudad ?? '');
  const [categoriaFavorita, setCategoriaFavorita] = useState(
    () => savedMember?.categoriaFavorita ?? 'Dama',
  );
  const [tallaFavorita, setTallaFavorita] = useState(
    () => savedMember?.tallaFavorita ?? 'M',
  );
  const [aceptaPromos, setAceptaPromos] = useState(
    () => savedMember?.aceptaPromos ?? true,
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const cleanName = nombre.trim();
    const digitsOnly = whatsapp.replace(/\D/g, '');
    const cleanCity = ciudad.trim();

    if (cleanName.length < 2) {
      setErrorMessage('Por favor ingresa tu nombre.');
      return;
    }

    if (digitsOnly.length < 9 || digitsOnly.length > 12) {
      setErrorMessage(
        'Ingresa un número de WhatsApp válido en Ecuador (ej. 0981234567).',
      );
      return;
    }

    if (cleanCity.length < 2) {
      setErrorMessage('Indícanos tu ciudad o provincia en Ecuador.');
      return;
    }

    if (!aceptaPromos) {
      setErrorMessage(
        'Debes aceptar el consentimiento para participar en promociones y rifas del Club KÉA.',
      );
      return;
    }

    const record: ClubMemberRecord = {
      nombre: cleanName,
      whatsapp: whatsapp.trim(),
      ciudad: cleanCity,
      categoriaFavorita,
      tallaFavorita,
      aceptaPromos,
      codigo: savedMember?.codigo ?? generateParticipationCode(),
      fechaRegistro: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    setSavedMember(record);
    setIsEditing(false);
    setCopiedCode(false);
    onRegistered?.();
  };

  const handleCopyCode = () => {
    if (!savedMember) {
      return;
    }
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(savedMember.codigo);
    }
    setCopiedCode(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="club-kea-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1E1C]/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF8F5] border border-[#1F1E1C]/15 p-6 sm:p-8 text-[#1F1E1C]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar Club KÉA"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#1F1E1C]/15 text-[#1F1E1C] transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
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

        {/* Cabecera */}
        <div className="space-y-2 pr-10 pb-5 border-b border-[#1F1E1C]/12">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
            Club {BRAND_NAME} • Promociones y Rifas
          </p>
          <h2
            id="club-kea-title"
            className="font-serif text-2xl sm:text-3xl font-normal text-[#1F1E1C]"
          >
            {savedMember && !isEditing
              ? 'Ya eres parte del Club KÉA'
              : 'Únete al Club KÉA'}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-[#1F1E1C]/70">
            Registro rápido sin contraseñas para acceder a promociones exclusivas, nuevos ingresos y rifas dentro de Ecuador.
          </p>
        </div>

        {/* Confirmación con código de participación */}
        {savedMember && !isEditing ? (
          <div className="pt-6 space-y-6">
            <div className="border border-[#4B584A]/35 bg-[#4B584A]/8 p-5 text-center space-y-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#4B584A] font-medium">
                Código de participación confirmado
              </p>
              <p className="font-serif text-3xl tracking-[0.22em] text-[#1F1E1C]">
                {savedMember.codigo}
              </p>
              <p className="text-xs text-[#1F1E1C]/70">
                Guarda este código para futuras rifas y beneficios del Club {BRAND_NAME}.
              </p>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center justify-center border border-[#4B584A] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#4B584A] transition-colors hover:bg-[#4B584A] hover:text-[#FAF8F5] cursor-pointer"
              >
                {copiedCode ? 'Código copiado' : 'Copiar código'}
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 border-t border-[#1F1E1C]/12 pt-5 text-xs">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/55">
                  Nombre
                </dt>
                <dd className="mt-1 font-medium text-[#1F1E1C]">
                  {savedMember.nombre}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/55">
                  WhatsApp Ecuador
                </dt>
                <dd className="mt-1 font-medium text-[#1F1E1C]">
                  {savedMember.whatsapp}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/55">
                  Ciudad / Provincia
                </dt>
                <dd className="mt-1 font-medium text-[#1F1E1C]">
                  {savedMember.ciudad}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#1F1E1C]/55">
                  Preferencia
                </dt>
                <dd className="mt-1 font-medium text-[#1F1E1C]">
                  {savedMember.categoriaFavorita} • Talla {savedMember.tallaFavorita}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#1F1E1C] py-3 text-xs uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#4B584A] cursor-pointer"
              >
                Seguir explorando
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="border border-[#1F1E1C]/25 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#1F1E1C] transition-colors hover:border-[#4B584A] hover:text-[#4B584A] cursor-pointer"
              >
                Actualizar datos
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="club-nombre"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]"
              >
                Nombre
              </label>
              <input
                id="club-nombre"
                type="text"
                required
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                placeholder="Tu nombre y apellido"
                className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1E1C] placeholder:text-[#1F1E1C]/40 focus:border-[#4B584A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="club-whatsapp"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]"
                >
                  WhatsApp (Ecuador)
                </label>
                <input
                  id="club-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(event) => setWhatsapp(event.target.value)}
                  placeholder="09XXXXXXXX"
                  className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1E1C] placeholder:text-[#1F1E1C]/40 focus:border-[#4B584A] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="club-ciudad"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]"
                >
                  Ciudad / Provincia
                </label>
                <input
                  id="club-ciudad"
                  type="text"
                  required
                  value={ciudad}
                  onChange={(event) => setCiudad(event.target.value)}
                  placeholder="Ej. Quito, Pichincha"
                  className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1E1C] placeholder:text-[#1F1E1C]/40 focus:border-[#4B584A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="club-categoria"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]"
                >
                  Categoría favorita
                </label>
                <select
                  id="club-categoria"
                  value={categoriaFavorita}
                  onChange={(event) => setCategoriaFavorita(event.target.value)}
                  className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1E1C] focus:border-[#4B584A] focus:outline-none"
                >
                  {FAVORITE_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="club-talla"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#1F1E1C]"
                >
                  Talla favorita
                </label>
                <select
                  id="club-talla"
                  value={tallaFavorita}
                  onChange={(event) => setTallaFavorita(event.target.value)}
                  className="w-full border border-[#1F1E1C]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1E1C] focus:border-[#4B584A] focus:outline-none"
                >
                  {FAVORITE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-start gap-3 pt-1 text-xs leading-relaxed text-[#1F1E1C]/78 cursor-pointer">
              <input
                type="checkbox"
                checked={aceptaPromos}
                onChange={(event) => setAceptaPromos(event.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#4B584A] cursor-pointer"
              />
              <span>
                Acepto recibir promociones exclusivas, avisos de nuevos ingresos y participar en rifas del Club {BRAND_NAME} por WhatsApp (solo Ecuador).
              </span>
            </label>

            {errorMessage && (
              <p className="border border-[#1F1E1C]/25 bg-[#1F1E1C]/5 px-3.5 py-2 text-xs text-[#1F1E1C]">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#1F1E1C] py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] transition-colors hover:bg-[#4B584A] cursor-pointer"
            >
              Registrarme y obtener código
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ClubKeaModal;
