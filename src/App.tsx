import { useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { EditorialCategories } from './components/EditorialCategories';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoPages } from './components/InfoPages';
import type { InfoPageKey } from './components/InfoPages';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { banners, categorias, productos } from './data/mockCatalog';
import type { Producto } from './types/catalog';

function App() {
  const [selectedCategoriaId, setSelectedCategoriaId] = useState<number | null>(null);
  const [activeGenero, setActiveGenero] = useState<'Dama' | 'Caballero' | ''>('');
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [activeInfoPage, setActiveInfoPage] = useState<InfoPageKey | null>(null);

  const categoriaById = useMemo(
    () => new Map(categorias.map((categoria) => [categoria.idCategoria, categoria])),
    [],
  );

  const scrollToCatalog = () => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById('novedades');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectGenero = (genero: 'Dama' | 'Caballero' | '') => {
    setActiveInfoPage(null);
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

  const handleOpenInfoPage = (page: InfoPageKey) => {
    setActiveInfoPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseInfoPage = () => {
    setActiveInfoPage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        {activeInfoPage ? (
          <InfoPages
            page={activeInfoPage}
            onSelectPage={handleOpenInfoPage}
            onBack={handleCloseInfoPage}
          />
        ) : (
          <>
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
          </>
        )}
      </main>

      <ProductDetailModal
        producto={selectedProduct}
        categoriaNombre={selectedProductCategory}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer />

      <Footer
        onSelectInicio={() => {
          handleSelectGenero('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectGenero={(genero) => {
          handleSelectGenero(genero);
          scrollToCatalog();
        }}
        onSelectNovedades={() => {
          setActiveInfoPage(null);
          handleSelectCategoria(null);
          scrollToCatalog();
        }}
        onOpenInfoPage={handleOpenInfoPage}
      />
    </div>
  );
}

export default App;
