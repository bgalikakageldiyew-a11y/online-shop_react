// src/pages/ProductPage.jsx
// Полноценная страница одного товара — /product/:id (страницы 6–7 PDF)

import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";
import toast from "react-hot-toast";
import ProductGallery from "../components/shared/ProductGallery";
import ProductTabs from "../components/shared/ProductTabs";
import ProductCard from "../components/shared/ProductCard";
import { mockProducts } from "../data/products"; // для похожих товаров
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function ProductPage() {
  const { id } = useParams();
  const { data: product, isLoading } = useProduct(id);
  const { addItem } = useCartStore();
  const { toggle, isInWishlist } = useWishlistStore();

  if (isLoading) return <div className="p-20 text-center">Загрузка товара...</div>;
  if (!product) return <div className="p-20 text-center">Товар не найден</div>;

  const handleAddToCart = () => {
    addItem(product, product.availableSizes[0], product.colors[0].name);
    toast.success("✅ Добавлено в корзину");
  };

  const handleToggleWishlist = () => {
    toggle(product);
    toast.success(isInWishlist(product.id) ? "❤️ Убрано из избранного" : "❤️ Добавлено в избранное");
  };

  // Похожие товары
  const related = mockProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Левая колонка — галерея */}
        <ProductGallery images={product.images} />

        {/* Правая колонка — информация */}
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-display tracking-wide">{product.name}</h1>
              <p className="text-muted mt-1">Артикул: {product.slug}</p>
            </div>
            <button
              type="button"
              onClick={handleToggleWishlist}
              className="rounded-full border border-border p-3 text-muted transition-colors hover:border-accent hover:text-accent"
              aria-label={isInWishlist(product.id) ? "Убрать из избранного" : "В избранное"}
            >
              <Heart
                className="h-7 w-7"
                fill={isInWishlist(product.id) ? "currentColor" : "none"}
              />
            </button>
          </div>

          {/* Цена */}
          <div className="mt-6 flex items-baseline gap-4">
            <span className="text-4xl font-semibold">{product.price} ₽</span>
            {product.oldPrice && (
              <>
                <span className="text-2xl line-through text-muted">{product.oldPrice} ₽</span>
                <span className="bg-accent-2 text-white px-3 py-1 text-sm">- {product.discount}%</span>
              </>
            )}
          </div>

          {/* Цвета */}
          <div className="mt-10">
            <p className="text-sm uppercase tracking-widest mb-3">Цвет</p>
            <div className="flex gap-4">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  className="w-9 h-9 rounded-full border-2 border-border hover:border-accent"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Размеры */}
          <div className="mt-8">
            <p className="text-sm uppercase tracking-widest mb-3">Размер</p>
            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="w-12 h-12 border border-border hover:border-accent transition-colors flex items-center justify-center"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Кнопки действий */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="mt-12 w-full bg-accent hover:bg-accent-2 text-bg py-6 text-xl font-medium transition-colors"
          >
            В КОРЗИНУ
          </motion.button>

          <p className="mt-6 text-center text-sm text-muted flex items-center justify-center gap-2">
            ✓ В наличии ({product.stock} шт)
          </p>

          {/* Табы */}
          <div className="mt-16">
            <ProductTabs product={product} />
          </div>
        </div>
      </div>

      {/* ПОХОЖИЕ ТОВАРЫ */}
      <div className="mt-24">
        <h2 className="text-3xl font-display mb-8">Похожие товары</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;