// src/pages/CatalogPage.jsx
// Полноценная страница каталога — объединяет все компоненты Этапа 4

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import FilterPanel from "../components/shared/FilterPanel";
import SortBar from "../components/shared/SortBar";
import ProductGrid from "../components/shared/ProductGrid";
import QuickViewModal from "../components/shared/QuickViewModal";

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get("category") ? [searchParams.get("category")] : [],
    size: [],
    color: searchParams.get("color") || "",
    minPrice: Number(searchParams.get("minPrice")) || 0,
    maxPrice: Number(searchParams.get("maxPrice")) || 50000,
    sort: searchParams.get("sort") || "newest",
  });

  const [view, setView] = useState("grid");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Синхронизация фильтров с URL
  useEffect(() => {
    const params = {};
    if (filters.category?.length) params.category = filters.category[0];
    if (filters.color) params.color = filters.color;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.sort) params.sort = filters.sort;
    setSearchParams(params);
  }, [filters, setSearchParams]);

  // Запрос товаров через TanStack Query
  const { data: products = [], isLoading } = useProducts(filters);

  return (
    <div className="flex min-h-screen">
      {/* Боковая панель фильтров (на десктопе всегда видна) */}
      <div className="hidden lg:block">
        <FilterPanel filters={filters} setFilters={setFilters} />
      </div>

      {/* Основная часть */}
      <div className="flex-1">
        {/* Мобильная кнопка открытия фильтров */}
        <button
          onClick={() => setIsFilterOpen(true)}
          className="lg:hidden fixed bottom-20 right-6 bg-accent text-bg px-6 py-3 rounded-full shadow-xl z-50 flex items-center gap-2"
        >
          Фильтры
        </button>

        <SortBar
          sort={filters.sort}
          setSort={(v) => setFilters({ ...filters, sort: v })}
          view={view}
          setView={setView}
          totalProducts={products.length}
        />

        <div className="p-6">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            view={view}
          />
        </div>
      </div>

      {/* Мобильная панель фильтров */}
      {isFilterOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/70 z-[100] flex">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            onClose={() => setIsFilterOpen(false)}
          />
        </div>
      )}

      {/* Быстрый просмотр */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product) => {
          // Здесь можно добавить в корзину
          console.log("Добавлено в корзину из QuickView:", product);
        }}
      />
    </div>
  );
}

export default CatalogPage;