import type { Banner, Categoria, Producto } from '../types/catalog';

export const BRAND_NAME = 'KÉA';

export const categorias: Categoria[] = [
  {
    idCategoria: 1,
    nombre: 'Dama',
    slug: 'dama',
    genero: 'Dama',
    imagenUrl:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
  {
    idCategoria: 2,
    nombre: 'Caballero',
    slug: 'caballero',
    genero: 'Caballero',
    imagenUrl:
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
  {
    idCategoria: 3,
    nombre: 'Blazers',
    slug: 'blazers',
    genero: 'Dama',
    imagenUrl:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
  {
    idCategoria: 4,
    nombre: 'Camisas',
    slug: 'camisas',
    genero: 'Caballero',
    imagenUrl:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
  {
    idCategoria: 5,
    nombre: 'Pantalones',
    slug: 'pantalones',
    genero: 'Unisex',
    imagenUrl:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
  {
    idCategoria: 6,
    nombre: 'Accesorios',
    slug: 'accesorios',
    genero: 'Unisex',
    imagenUrl:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    activa: true,
  },
];

export const banners: Banner[] = [
  {
    idBanner: 1,
    titulo: `${BRAND_NAME} Dama — Siluetas de Temporada`,
    subtitulo:
      'Sastrería ligera, tejidos naturales y tonos piedra pensados para un armario atemporal.',
    imagenUrl:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80',
    textoBoton: 'Explorar colección Dama',
    enlace: '/catalogo/dama',
    orden: 1,
    activo: true,
  },
  {
    idBanner: 2,
    titulo: `${BRAND_NAME} Caballero — Esenciales de Sastrería`,
    subtitulo:
      'Cortes limpios en algodón orgánico, lino lavado y sobrecamisas estructuradas.',
    imagenUrl:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80',
    textoBoton: 'Descubrir Caballero',
    enlace: '/catalogo/caballero',
    orden: 2,
    activo: true,
  },
];

export const productos: Producto[] = [
  {
    idProducto: 1,
    idCategoria: 3,
    nombre: 'Blazer Estructurado de Lino',
    descripcion:
      'Blazer de corte recto confeccionado en mezcla de lino europeo y viscosa con solapa clásica, forro ligero y bolsillos de vivo.',
    precioVenta: 165,
    enTendencia: true,
    estado: 'Activo',
    fechaCreacion: '2026-10-04T10:00:00Z',
    imagenes: [
      {
        idImagen: 101,
        idProducto: 1,
        urlImagen:
          'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 102,
        idProducto: 1,
        urlImagen:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1001,
        idProducto: 1,
        talla: 'XS',
        color: 'Arena',
        codigoHex: '#D8CFC2',
        sku: 'BLZ-LIN-ARN-XS',
        stockActual: 7,
      },
      {
        idVariante: 1002,
        idProducto: 1,
        talla: 'S',
        color: 'Arena',
        codigoHex: '#D8CFC2',
        sku: 'BLZ-LIN-ARN-S',
        stockActual: 12,
      },
      {
        idVariante: 1003,
        idProducto: 1,
        talla: 'M',
        color: 'Oliva',
        codigoHex: '#4B584A',
        sku: 'BLZ-LIN-OLV-M',
        stockActual: 5,
      },
    ],
  },
  {
    idProducto: 2,
    idCategoria: 1,
    nombre: 'Vestido Midi Fluido en Crepé',
    descripcion:
      'Vestido midi de caída limpia con cuello barco, pinzas sutiles en la cintura y abertura discreta en la espalda.',
    precioVenta: 128,
    enTendencia: true,
    estado: 'Activo',
    fechaCreacion: '2026-10-08T11:30:00Z',
    imagenes: [
      {
        idImagen: 103,
        idProducto: 2,
        urlImagen:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 104,
        idProducto: 2,
        urlImagen:
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1004,
        idProducto: 2,
        talla: 'XS',
        color: 'Marfil',
        codigoHex: '#F4EFE6',
        sku: 'VST-CRP-MRF-XS',
        stockActual: 6,
      },
      {
        idVariante: 1005,
        idProducto: 2,
        talla: 'S',
        color: 'Marfil',
        codigoHex: '#F4EFE6',
        sku: 'VST-CRP-MRF-S',
        stockActual: 9,
      },
      {
        idVariante: 1006,
        idProducto: 2,
        talla: 'M',
        color: 'Obsidiana',
        codigoHex: '#1F1E1C',
        sku: 'VST-CRP-OBS-M',
        stockActual: 4,
      },
    ],
  },
  {
    idProducto: 3,
    idCategoria: 1,
    nombre: 'Abrigo Cruzado en Mezcla de Lana',
    descripcion:
      'Abrigo largo de silueta relajada con hombros ligeramente caídos, cinturón desmontable y acabado cepillado suave.',
    precioVenta: 215,
    enTendencia: false,
    estado: 'Activo',
    fechaCreacion: '2026-10-12T09:15:00Z',
    imagenes: [
      {
        idImagen: 105,
        idProducto: 3,
        urlImagen:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 106,
        idProducto: 3,
        urlImagen:
          'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1007,
        idProducto: 3,
        talla: 'S',
        color: 'Camel',
        codigoHex: '#B69574',
        sku: 'ABR-LAN-CML-S',
        stockActual: 8,
      },
      {
        idVariante: 1008,
        idProducto: 3,
        talla: 'M',
        color: 'Camel',
        codigoHex: '#B69574',
        sku: 'ABR-LAN-CML-M',
        stockActual: 6,
      },
      {
        idVariante: 1009,
        idProducto: 3,
        talla: 'L',
        color: 'Grafito',
        codigoHex: '#3A3A38',
        sku: 'ABR-LAN-GRF-L',
        stockActual: 3,
      },
    ],
  },
  {
    idProducto: 4,
    idCategoria: 3,
    nombre: 'Blazer Oversize Doble Botonadura',
    descripcion:
      'Diseño contemporáneo de inspiración sartorial masculina con botones efecto carey y tejido con caída estructurada.',
    precioVenta: 179,
    enTendencia: true,
    estado: 'Activo',
    fechaCreacion: '2026-10-18T14:00:00Z',
    imagenes: [
      {
        idImagen: 107,
        idProducto: 4,
        urlImagen:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 108,
        idProducto: 4,
        urlImagen:
          'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1010,
        idProducto: 4,
        talla: 'XS',
        color: 'Carbón',
        codigoHex: '#2C2B29',
        sku: 'BLZ-OVR-CRB-XS',
        stockActual: 5,
      },
      {
        idVariante: 1011,
        idProducto: 4,
        talla: 'S',
        color: 'Carbón',
        codigoHex: '#2C2B29',
        sku: 'BLZ-OVR-CRB-S',
        stockActual: 10,
      },
      {
        idVariante: 1012,
        idProducto: 4,
        talla: 'M',
        color: 'Taupe',
        codigoHex: '#8E8275',
        sku: 'BLZ-OVR-TPE-M',
        stockActual: 0,
      },
    ],
  },
  {
    idProducto: 5,
    idCategoria: 4,
    nombre: 'Camisa Oxford de Algodón Orgánico',
    descripcion:
      'Camisa de tejido Oxford lavado a la piedra con cuello italiano suave, tapeta francesa y botones de nácar natural.',
    precioVenta: 89,
    enTendencia: true,
    estado: 'Activo',
    fechaCreacion: '2026-10-20T16:20:00Z',
    imagenes: [
      {
        idImagen: 109,
        idProducto: 5,
        urlImagen:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 110,
        idProducto: 5,
        urlImagen:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1013,
        idProducto: 5,
        talla: 'S',
        color: 'Blanco Roto',
        codigoHex: '#F7F5F0',
        sku: 'CAM-OXF-BLR-S',
        stockActual: 14,
      },
      {
        idVariante: 1014,
        idProducto: 5,
        talla: 'M',
        color: 'Blanco Roto',
        codigoHex: '#F7F5F0',
        sku: 'CAM-OXF-BLR-M',
        stockActual: 18,
      },
      {
        idVariante: 1015,
        idProducto: 5,
        talla: 'L',
        color: 'Azul Niebla',
        codigoHex: '#B8C5CE',
        sku: 'CAM-OXF-AZN-L',
        stockActual: 9,
      },
    ],
  },
  {
    idProducto: 6,
    idCategoria: 2,
    nombre: 'Sobrecamisa de Sarga Japonesa',
    descripcion:
      'Prenda versátil de entretiempo en sarga de algodón de alto gramaje con bolsillos frontales de parche y puños abotonados.',
    precioVenta: 138,
    enTendencia: false,
    estado: 'Activo',
    fechaCreacion: '2026-10-24T12:45:00Z',
    imagenes: [
      {
        idImagen: 111,
        idProducto: 6,
        urlImagen:
          'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 112,
        idProducto: 6,
        urlImagen:
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1016,
        idProducto: 6,
        talla: 'S',
        color: 'Oliva Oscuro',
        codigoHex: '#4B584A',
        sku: 'SBC-SRG-OLV-S',
        stockActual: 6,
      },
      {
        idVariante: 1017,
        idProducto: 6,
        talla: 'M',
        color: 'Oliva Oscuro',
        codigoHex: '#4B584A',
        sku: 'SBC-SRG-OLV-M',
        stockActual: 11,
      },
      {
        idVariante: 1018,
        idProducto: 6,
        talla: 'L',
        color: 'Tierra',
        codigoHex: '#6F5849',
        sku: 'SBC-SRG-TRR-L',
        stockActual: 7,
      },
    ],
  },
  {
    idProducto: 7,
    idCategoria: 5,
    nombre: 'Pantalón Sastre de Pinzas Anchas',
    descripcion:
      'Pantalón unisex de tiro medio-alto con doble pinza frontal, pernera recta relajada y caída impecable en lana fría.',
    precioVenta: 118,
    enTendencia: true,
    estado: 'Activo',
    fechaCreacion: '2026-11-02T10:10:00Z',
    imagenes: [
      {
        idImagen: 113,
        idProducto: 7,
        urlImagen:
          'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 114,
        idProducto: 7,
        urlImagen:
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1019,
        idProducto: 7,
        talla: 'S',
        color: 'Piedra',
        codigoHex: '#CFC7BC',
        sku: 'PNT-SAS-PDR-S',
        stockActual: 10,
      },
      {
        idVariante: 1020,
        idProducto: 7,
        talla: 'M',
        color: 'Piedra',
        codigoHex: '#CFC7BC',
        sku: 'PNT-SAS-PDR-M',
        stockActual: 15,
      },
      {
        idVariante: 1021,
        idProducto: 7,
        talla: 'L',
        color: 'Negro Mate',
        codigoHex: '#1F1E1C',
        sku: 'PNT-SAS-NGR-L',
        stockActual: 8,
      },
    ],
  },
  {
    idProducto: 8,
    idCategoria: 6,
    nombre: 'Bolso Tote Minimalista en Piel Graneada',
    descripcion:
      'Tote unisex de líneas depuradas elaborado en piel vacuna de curtición vegetal, con bolsillo interior y asas reforzadas.',
    precioVenta: 154,
    enTendencia: false,
    estado: 'Activo',
    fechaCreacion: '2026-11-08T15:00:00Z',
    imagenes: [
      {
        idImagen: 115,
        idProducto: 8,
        urlImagen:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
        esPrincipal: true,
        orden: 1,
      },
      {
        idImagen: 116,
        idProducto: 8,
        urlImagen:
          'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
        esPrincipal: false,
        orden: 2,
      },
    ],
    variantes: [
      {
        idVariante: 1022,
        idProducto: 8,
        talla: 'S',
        color: 'Expreso',
        codigoHex: '#3E2F26',
        sku: 'ACC-TOT-EXP-S',
        stockActual: 5,
      },
      {
        idVariante: 1023,
        idProducto: 8,
        talla: 'M',
        color: 'Expreso',
        codigoHex: '#3E2F26',
        sku: 'ACC-TOT-EXP-M',
        stockActual: 9,
      },
      {
        idVariante: 1024,
        idProducto: 8,
        talla: 'L',
        color: 'Negro',
        codigoHex: '#1F1E1C',
        sku: 'ACC-TOT-NGR-L',
        stockActual: 6,
      },
    ],
  },
];
