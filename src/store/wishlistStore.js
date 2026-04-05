// src/store/wishlistStore.js
// Стор избранного — persist в localStorage (страница 12 PDF)

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [], // массив товаров в избранном

      toggle: (product) => {
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);
          if (exists) {
            return { items: state.items.filter((item) => item.id !== product.id) };
          }
          return { items: [...state.items, product] };
        });
      },

      isInWishlist: (id) => get().items.some((item) => item.id === id),
    }),
    { name: 'wishlist-storage' }
  )
);

export { useWishlistStore };