// src/components/shared/ProductGrid.jsx
// Сетка товаров + skeleton-загрузка (страница 5–6 PDF)

import ProductCard from "./ProductCard";
import { Skeleton } from "../ui/Skeleton"; // создадим простой skeleton ниже

function ProductGrid({ products, isLoading, view = "grid" }) {
  if (isLoading) {
    return (
      <div className={`grid ${view === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" : "grid-cols-1 gap-6"}`}>
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="aspect-[4/5] bg-surface" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-muted">
        <p className="text-2xl">Ничего не найдено</p>
        <p className="mt-2">Попробуйте изменить фильтры</p>
      </div>
    );
  }

  return (
    <div className={`grid ${view === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" : "grid-cols-1 gap-6"}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;