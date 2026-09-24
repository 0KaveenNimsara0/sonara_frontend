import { createContext } from 'react';
import { useCart, useCompare } from './storage';

export interface StoreContextType {
  cart: ReturnType<typeof useCart>;
  compare: ReturnType<typeof useCompare>;
}

export const StoreContext = createContext<StoreContextType | null>(null);
