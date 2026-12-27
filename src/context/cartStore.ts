import { createContext, useContext } from 'react';
import type { Producto } from '../types/catalog';

export type TallaDisponible = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface CartItem {
  key: string;
  producto: Producto;
  talla: TallaDisponible;
  cantidad: number;
}

export interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (producto: Producto, talla: TallaDisponible) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return context;
}
