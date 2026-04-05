// src/hooks/useProducts.js
import { useQuery } from '@tanstack/react-query';
import { getProducts, getProduct, searchProducts } from '../services/api';

// Хук для получения списка товаров (с фильтрами)
export const useProducts = (filters = {}) => {
  return useQuery({
    queryKey: ['products', filters], // уникальный ключ кэша
    queryFn: () => getProducts(filters),
    select: (data) => data.data, // сразу возвращаем массив товаров
  });
};

// Хук для одного товара
export const useProduct = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
    enabled: !!id,
    select: (data) => data.data,
  });
};

// Хук поиска
export const useSearchProducts = (query) => {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchProducts(query),
    enabled: !!query && query.length > 2,
    select: (data) => data.data,
  });
};