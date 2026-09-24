import { useState, useEffect } from 'react';
import type { CartItem, Product, ProductFinish } from '../types/product';

const CART_STORAGE_KEY = 'sonara_shopping_bag_v1';
const COMPARE_STORAGE_KEY = 'sonara_compare_items_v1';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Graceful fallback if localStorage is disabled or corrupted
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota error or disabled storage
    }
  }, [items]);

  const addItem = (product: Product, selectedFinish: ProductFinish, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedFinish.id === selectedFinish.id
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedFinish, quantity }];
      }
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, finishId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, finishId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedFinish.id === finishId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeItem = (productId: string, finishId: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedFinish.id === finishId)
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    totalCount,
    subtotal,
  };
}

export function useCompare() {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed.slice(0, 3);
      }
    } catch {
      // Fallback
    }
    return ['sonara-one', 'sonara-master']; // Useful default comparison
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // Ignore
    }
  }, [selectedIds]);

  const toggleCompare = (productId: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        if (prev.length >= 3) {
          // Limit to 3 items
          return [...prev.slice(1), productId];
        }
        return [...prev, productId];
      }
    });
  };

  const removeCompare = (productId: string) => {
    setSelectedIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearCompare = () => {
    setSelectedIds([]);
  };

  return {
    selectedIds,
    toggleCompare,
    removeCompare,
    clearCompare,
    isComparing: (productId: string) => selectedIds.includes(productId),
  };
}
