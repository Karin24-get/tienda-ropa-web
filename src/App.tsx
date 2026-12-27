import { useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { EditorialCategories } from './components/EditorialCategories';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import {
  BRAND_NAME,
  banners,
  categorias,
  productos,
} from './data/mockCatalog';
import type { Producto } from './types/catalog';

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const [selectedCategoriaId, setSelectedCategoriaId] = useState<number | null>(null);
  const [activeGenero, setActiveGenero] = useState<'Dama' | 'Caballero' | ''>('');
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);

  const categoriaById = useMemo(
    () => new Map(categorias.map((categoria) => [categoria.idCategoria, categoria])),
    [],
  );

  const scrollToCatalog = () => {
    const target = document.getElementById('novedades');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectGenero = (genero: 'Dama' | 'Caballero' | '') => {
    setActiveGenero(genero);
    if (genero === '') {
      setSelectedCategoriaId(null);
      return;
    }

    const matchingCategoria = categorias.find(
      (categoria) => categoria.slug === genero.toLowerCase(),
    );
    setSelectedCategoriaId(matchingCategoria?.idCategoria ?? null);
  };

  const handleSelectCategoria = (idCategoria: number | null) => {
    setSelectedCategoriaId(idCategoria);
    if (idCategoria === null) {
      setActiveGenero('');
      return;
    }

    const selected = categoriaById.get(idCategoria);
    if (selected?.slug === 'dama') {
      setActiveGenero('Dama');
    } else if (selected?.slug === 'caballero') {
      setActiveGenero('Caballero');
    } else {
      setActiveGenero('');
    }
  };

  const handleHeroAction = (enlace: string) => {
    if (enlace.includes('dama')) {
      handleSelectGenero('Dama');
    } else if (enlace.includes('caballero')) {
      handleSelectGenero('Caballero');
    } else {
      handleSelectGenero('');
    }
    scrollToCatalog();
  };

  const visibleProductos = useMemo(() => {
    const activeProductos = productos.filter(
      (producto) => producto.estado === 'Activo',
    );

    if (selectedCategoriaId === null && activeGenero === '') {
      return activeProductos;
    }

    const selectedCategoria =
      selectedCategoriaId !== null ? categoriaById.get(selectedCategoriaId) : undefined;

    if (selectedCategoria?.slug === 'dama' || activeGenero === 'Dama') {
      return activeProductos.filter(
        (producto) => categoriaById.get(producto.idCategoria)?.genero === 'Dama',
      );
    }

    if (selectedCategoria?.slug === 'caballero' || activeGenero === 'Caballero') {
      return activeProductos.filter((producto) => {
        const genero = categoriaById.get(producto.idCategoria)?.genero;
        return genero === 'Caballero' || genero === 'Unisex';
      });
    }

    if (selectedCategoriaId !== null) {
      return activeProductos.filter(
        (producto) => producto.idCategoria === selectedCategoriaId,
      );
    }

    return activeProductos;
  }, [activeGenero, categoriaById, selectedCategoriaId]);

  const activeLabel = useMemo(() => {
    if (selectedCategoriaId !== null) {
      return categoriaById.get(selectedCategoriaId)?.nombre ?? 'Colección Completa';
    }
    if (activeGenero !== '') {
      return activeGenero;
    }
    return 'Colección Completa';
  }, [activeGenero, categoriaById, selectedCategoriaId]);

  const hasActiveFilter = selectedCategoriaId !== null || activeGenero !== '';

  const selectedProductCategory =
    selectedProduct !== null
      ? (categoriaById.get(selectedProduct.idCategoria)?.nombre ?? 'Colección')
      : '';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F1E1C]">
      <Header
        onSelectGenero={handleSelectGenero}
        activeGenero={activeGenero}
      />

      <main className="flex-1">
        <Hero banners={banners} onAction={handleHeroAction} />

        <EditorialCategories
          categorias={categorias}
          selectedCategoriaId={selectedCategoriaId}
          onSelectCategoria={handleSelectCategoria}
          totalProductos={productos.filter((p) => p.estado === 'Activo').length}
        />

        <ProductGrid
          productos={visibleProductos}
          categorias={categorias}
          activeLabel={activeLabel}
          hasActiveFilter={hasActiveFilter}
          onResetFilter={() => handleSelectCategoria(null)}
          onSelectProduct={setSelectedProduct}
        />
      </main>

      <ProductDetailModal
        producto={selectedProduct}
        categoriaNombre={selectedProductCategory}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer />

      <footer
        id="contacto"
        className="w-full bg-[#FAF8F5] border-t border-[#1F1E1C]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="font-serif text-xl sm:text-2xl tracking-[0.34em] uppercase text-[#1F1E1C]">
                {BRAND_NAME}
              </p>
              <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1F1E1C]/65">
                Prendas contemporáneas de líneas depuradas y tejidos naturales para un armario atemporal.
              </p>
            </div>

            <div className="space-y-2 text-xs tracking-[0.14em] uppercase text-[#1F1E1C]/70 sm:text-right">
              <p className="text-[#4B584A] font-medium">Atención y Contacto</p>
              <p>hola@kea-studio.com</p>
              <p className="text-[11px] text-[#1F1E1C]/50">
                © {CURRENT_YEAR} {BRAND_NAME}. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
