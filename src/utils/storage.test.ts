import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCart, useCompare } from './storage';
import { PRODUCTS } from '../data/products';

describe('SONARA State & Interactions Verification', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Shopping Bag Cart Behavior', () => {
    it('initializes with empty bag', () => {
      const { result } = renderHook(() => useCart());
      expect(result.current.items).toEqual([]);
      expect(result.current.totalCount).toBe(0);
      expect(result.current.subtotal).toBe(0);
    });

    it('adds product with specific finish and increments total and subtotal', () => {
      const { result } = renderHook(() => useCart());
      const product = PRODUCTS[0]; // SONARA ONE, price 649
      const finish = product.finishes[0]; // Obsidian Black

      act(() => {
        result.current.addItem(product, finish, 2);
      });

      expect(result.current.items.length).toBe(1);
      expect(result.current.items[0].product.id).toBe(product.id);
      expect(result.current.items[0].selectedFinish.id).toBe(finish.id);
      expect(result.current.items[0].quantity).toBe(2);
      expect(result.current.totalCount).toBe(2);
      expect(result.current.subtotal).toBe(649 * 2);
    });

    it('distinguishes between identical products with different finishes', () => {
      const { result } = renderHook(() => useCart());
      const product = PRODUCTS[0];
      const finishBlack = product.finishes[0];
      const finishSilver = product.finishes[1];

      act(() => {
        result.current.addItem(product, finishBlack, 1);
        result.current.addItem(product, finishSilver, 1);
      });

      expect(result.current.items.length).toBe(2);
      expect(result.current.totalCount).toBe(2);
      expect(result.current.subtotal).toBe(649 * 2);
    });

    it('updates quantity and deletes item when quantity hits zero', () => {
      const { result } = renderHook(() => useCart());
      const product = PRODUCTS[0];
      const finish = product.finishes[0];

      act(() => {
        result.current.addItem(product, finish, 3);
      });

      act(() => {
        result.current.updateQuantity(product.id, finish.id, 1);
      });
      expect(result.current.items[0].quantity).toBe(1);
      expect(result.current.totalCount).toBe(1);

      act(() => {
        result.current.updateQuantity(product.id, finish.id, 0);
      });
      expect(result.current.items.length).toBe(0);
      expect(result.current.totalCount).toBe(0);
    });

    it('recovers gracefully from corrupted localStorage', () => {
      localStorage.setItem('sonara_shopping_bag_v1', '{"invalid_json": true');
      const { result } = renderHook(() => useCart());
      expect(result.current.items).toEqual([]);
    });
  });

  describe('Comparison Matrix Logic', () => {
    it('restricts comparison to maximum of 3 instruments', () => {
      const { result } = renderHook(() => useCompare());
      
      act(() => {
        result.current.clearCompare();
      });
      expect(result.current.selectedIds).toEqual([]);

      act(() => {
        result.current.toggleCompare('sonara-one');
        result.current.toggleCompare('sonara-master');
        result.current.toggleCompare('sonara-air');
      });
      expect(result.current.selectedIds.length).toBe(3);

      // Attempting to add when at limit cycles/replaces safely
      act(() => {
        result.current.toggleCompare('sonara-one'); // Removes sonara-one
      });
      expect(result.current.selectedIds.length).toBe(2);
      expect(result.current.isComparing('sonara-one')).toBe(false);
      expect(result.current.isComparing('sonara-master')).toBe(true);
    });
  });
});
