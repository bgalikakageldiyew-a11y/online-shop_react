// src/store/userStore.js
// Стор пользователя (авторизация) — пока мок

import { create } from 'zustand';

const useUserStore = create((set) => ({
  user: null, // { id, name, email, bonusPoints }
  isAuth: false,

  login: (userData) => set({ user: userData, isAuth: true }),
  logout: () => set({ user: null, isAuth: false }),
}));

export { useUserStore };