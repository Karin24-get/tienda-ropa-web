export type Genero = 'Dama' | 'Caballero' | 'Niño' | 'Unisex';

export type EstadoProducto = 'Activo' | 'Oculto' | 'Agotado';

export interface Categoria {
  idCategoria: number;
  nombre: string;
  slug: string;
  genero: Genero;
  imagenUrl: string;
  activa: boolean;
}

export interface VarianteProducto {
  idVariante: number;
  idProducto: number;
  talla: string;
  color: string;
  codigoHex: string;
  sku: string;
  stockActual: number;
}

export interface ImagenProducto {
  idImagen: number;
  idProducto: number;
  urlImagen: string;
  esPrincipal: boolean;
  orden: number;
}

export interface Producto {
  idProducto: number;
  idCategoria: number;
  nombre: string;
  descripcion: string;
  precioVenta: number;
  enTendencia: boolean;
  estado: EstadoProducto;
  fechaCreacion: string;
  imagenes: ImagenProducto[];
  variantes: VarianteProducto[];
}

export interface Banner {
  idBanner: number;
  titulo: string;
  subtitulo: string;
  imagenUrl: string;
  textoBoton: string;
  enlace: string;
  orden: number;
  activo: boolean;
}
