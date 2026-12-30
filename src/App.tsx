import { useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { ClubKeaModal } from './components/ClubKeaModal';
import { EditorialCategories } from './components/EditorialCategories';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { NavSection } from './components/Header';
import { Hero } from './components/Hero';
import { InfoPages } from './components/InfoPages';
import type { InfoPageKey } from './components/InfoPages';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { SearchModal } from './components/SearchModal';
import type { QuickCategoryKey } from './components/SearchModal';
import { banners, categorias, productos } from './data/mockCatalog';
import type { Producto } from './types/catalog';

function hasStoredClubMember(): boolean {
  try {
    return Boolean(window.localStorage.getItem('kea_club_member'));
  } catch {
    return false;
  }
}

function App() {
  const [selectedCategoriaId, setSelectedCategoriaId] = useState<number | null>(null);
  const [activeGenero, setActiveGenero] = useState<'Dama' | 'Caballero' | 'Niño' | ''>('');
  const [onlyTrending, setOnlyTrending] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSection>('inicio');
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [activeInfoPage, setActiveInfoPage] = useState<InfoPageKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [clubOpen, setClubOpen] = useState(false);
  const [isClubMember, setIsClubMember] = useState<boolean>(() =>
    hasStoredClubMember(),
  );

  const categoriaById = useMemo(
    () => new Map(categorias.map((categoria) => [categoria.idCategoria, categoria])),
    [],
  );

  const scrollToSection = (sectionId: string) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const scrollToCatalog = () => scrollToSection('novedades');

  const handleSelectInicio = () => {
    setActiveInfoPage(null);
    setSelectedCategoriaId(null);
    setActiveGenero('');
    setOnlyTrending(false);
    setActiveNav('inicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGenero = (genero: 'Dama' | 'Caballero' | 'Niño' | '') => {
    setActiveInfoPage(null);
    setOnlyTrending(false);
    setActiveGenero(genero);

    if (genero === '') {
      setSelectedCategoriaId(null);
      setActiveNav('inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetSlug =
      genero === 'Niño' ? 'nino' : genero.toLowerCase();
    const matchingCategoria = categorias.find(
      (categoria) => categoria.slug === targetSlug,
    );
    setSelectedCategoriaId(matchingCategoria?.idCategoria ?? null);
    setActiveNav(
      genero === 'Dama'
        ? 'dama'
        : genero === 'Caballero'
          ? 'caballero'
          : 'nino',
    );
    scrollToCatalog();
  };

  const handleSelectCalzado = () => {
    setActiveInfoPage(null);
    setOnlyTrending(false);
    setActiveGenero('');
    const calzadoCategoria = categorias.find(
      (categoria) => categoria.slug === 'calzado',
    );
    setSelectedCategoriaId(calzadoCategoria?.idCategoria ?? 5);
    setActiveNav('calzado');
    scrollToCatalog();
  };

  const handleSelectAccesorios = () => {
    setActiveInfoPage(null);
    setOnlyTrending(false);
    setActiveGenero('');
    const accesoriosCategoria = categorias.find(
      (categoria) => categoria.slug === 'accesorios',
    );
    setSelectedCategoriaId(accesoriosCategoria?.idCategoria ?? 6);
    setActiveNav('accesorios');
    scrollToCatalog();
  };

  const handleSelectNovedades = () => {
    setActiveInfoPage(null);
    setSelectedCategoriaId(null);
    setActiveGenero('');
    setOnlyTrending(true);
    setActiveNav('novedades');
    scrollToCatalog();
  };

  const handleSelectContacto = () => {
    setActiveNav('contacto');
    scrollToSection('contacto');
  };

  const handleOpenInfoPage = (page: InfoPageKey) => {
    setActiveInfoPage(page);
    setActiveNav('contacto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseInfoPage = () => {
    setActiveInfoPage(null);
    const currentSelected =
      selectedCategoriaId !== null
        ? categoriaById.get(selectedCategoriaId)
        : undefined;
    setActiveNav(
      onlyTrending
        ? 'novedades'
        : currentSelected?.slug === 'calzado'
          ? 'calzado'
          : currentSelected?.slug === 'accesorios'
            ? 'accesorios'
            : activeGenero === 'Dama'
              ? 'dama'
              : activeGenero === 'Caballero'
                ? 'caballero'
                : activeGenero === 'Niño'
                  ? 'nino'
                  : 'inicio',
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoria = (idCategoria: number | null) => {
    setOnlyTrending(false);
    setSelectedCategoriaId(idCategoria);
    if (idCategoria === null) {
      setActiveGenero('');
      setActiveNav('inicio');
      return;
    }

    const selected = categoriaById.get(idCategoria);
    if (selected?.slug === 'dama') {
      setActiveGenero('Dama');
      setActiveNav('dama');
    } else if (selected?.slug === 'caballero') {
      setActiveGenero('Caballero');
      setActiveNav('caballero');
    } else if (selected?.slug === 'nino') {
      setActiveGenero('Niño');
      setActiveNav('nino');
    } else if (selected?.slug === 'calzado') {
      setActiveGenero('');
      setActiveNav('calzado');
    } else if (selected?.slug === 'accesorios') {
      setActiveGenero('');
      setActiveNav('accesorios');
    } else {
      setActiveGenero('');
      setActiveNav('inicio');
    }
  };

  const handleHeroAction = (enlace: string) => {
    if (enlace.includes('dama')) {
      handleSelectGenero('Dama');
    } else if (enlace.includes('caballero')) {
      handleSelectGenero('Caballero');
    } else {
      handleSelectNovedades();
    }
  };

  const visibleProductos = useMemo(() => {
    const activeProductos = productos.filter(
      (producto) => producto.estado === 'Activo',
    );

    if (onlyTrending) {
      return activeProductos.filter((producto) => producto.enTendencia);
    }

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
        const categoria = categoriaById.get(producto.idCategoria);
        if (
          !categoria ||
          categoria.slug === 'calzado' ||
          categoria.slug === 'accesorios'
        ) {
          return false;
        }
        return categoria.genero === 'Caballero' || categoria.genero === 'Unisex';
      });
    }

    if (selectedCategoria?.slug === 'nino' || activeGenero === 'Niño') {
      return activeProductos.filter(
        (producto) => categoriaById.get(producto.idCategoria)?.genero === 'Niño',
      );
    }

    if (selectedCategoriaId !== null) {
      return activeProductos.filter(
        (producto) => producto.idCategoria === selectedCategoriaId,
      );
    }

    return activeProductos;
  }, [activeGenero, categoriaById, onlyTrending, selectedCategoriaId]);

  const activeLabel = useMemo(() => {
    if (onlyTrending) {
      return 'Novedades y Tendencia';
    }
    if (selectedCategoriaId !== null) {
      return categoriaById.get(selectedCategoriaId)?.nombre ?? 'Colección Completa';
    }
    if (activeGenero !== '') {
      return activeGenero;
    }
    return 'Colección Completa';
  }, [activeGenero, categoriaById, onlyTrending, selectedCategoriaId]);

  const hasActiveFilter =
    onlyTrending || selectedCategoriaId !== null || activeGenero !== '';

  const selectedProductCategory =
    selectedProduct !== null
      ? (categoriaById.get(selectedProduct.idCategoria)?.nombre ?? 'Colección')
      : '';

  const handleQuickCategoryFromSearch = (category: QuickCategoryKey) => {
    if (category === 'dama') {
      handleSelectGenero('Dama');
    } else if (category === 'caballero') {
      handleSelectGenero('Caballero');
    } else if (category === 'nino') {
      handleSelectGenero('Niño');
    } else if (category === 'calzado') {
      handleSelectCalzado();
    } else {
      handleSelectAccesorios();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F1E1C]">
      <Header
        onSelectGenero={handleSelectGenero}
        activeGenero={activeGenero}
        activeNav={activeNav}
        onSelectInicio={handleSelectInicio}
        onSelectCalzado={handleSelectCalzado}
        onSelectAccesorios={handleSelectAccesorios}
        onSelectNovedades={handleSelectNovedades}
        onSelectContacto={handleSelectContacto}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenClub={() => setClubOpen(true)}
        isClubMember={isClubMember}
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

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onSelectQuickCategory={handleQuickCategoryFromSearch}
      />

      <ClubKeaModal
        isOpen={clubOpen}
        onClose={() => setClubOpen(false)}
        onRegistered={() => setIsClubMember(true)}
      />

      <Footer
        onSelectInicio={handleSelectInicio}
        onSelectGenero={handleSelectGenero}
        onSelectCalzado={handleSelectCalzado}
        onSelectAccesorios={handleSelectAccesorios}
        onSelectNovedades={handleSelectNovedades}
        onOpenInfoPage={handleOpenInfoPage}
      />
    </div>
  );
}

export default App;
