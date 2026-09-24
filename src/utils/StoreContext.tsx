import React, { type ReactNode } from 'react';
import { useCart, useCompare } from './storage';
import { StoreContext } from './StoreContextInstance';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cart = useCart();
  const compare = useCompare();

  return (
    <StoreContext.Provider value={{ cart, compare }}>
      {children}
    </StoreContext.Provider>
  );
};
