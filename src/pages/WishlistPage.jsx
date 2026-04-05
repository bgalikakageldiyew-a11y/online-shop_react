// src/pages/WishlistPage.jsx
// Страница избранного — сетка товаров (страница 9 PDF)

import { Link } from "react-router-dom";
import { useWishlistStore } from "../store/wishlistStore";
import ProductCard from "../components/shared/ProductCard";

function WishlistPage() {
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-3xl font-display mb-4">Ваш список избранного пуст</p>
        <Link to="/catalog" className="inline-block bg-accent text-bg px-10 py-5 mt-6">
          Найти товары
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-display mb-8">Избранное</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;