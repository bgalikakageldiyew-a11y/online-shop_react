// src/store/cartStore.js
// Глобальный стор корзины (Zustand) — соответствует описанию на странице 12 PDF
// Сохраняется в localStorage через persist

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // массив товаров в корзине

      // Добавить товар в корзину
      addItem: (product, size, color, qty = 1) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.id === product.id && i.size === size && i.color === color
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === existing.id && i.size === size && i.color === color
                  ? { ...i, qty: i.qty + qty }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...product, size, color, qty }] };
        });
      },

      // Удалить товар
      removeItem: (id, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.size === size && i.color === color)
          ),
        }));
      },

      // Изменить количество
      updateQty: (id, size, color, qty) => {
        if (qty < 1) return;
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.size === size && i.color === color
              ? { ...i, qty }
              : i
          ),
        }));
      },

      // Очистить корзину
      clearCart: () => set({ items: [] }),

      // Вычисляемые значения
      get totalItems() {
        return get().items.reduce((sum, item) => sum + item.qty, 0);
      },
      get totalPrice() {
        return get().items.reduce((sum, item) => sum + item.price * item.qty, 0);
      },
    }),
    {
      name: 'cart-storage', // ключ в localStorage
    }
  )
);

export { useCartStore };