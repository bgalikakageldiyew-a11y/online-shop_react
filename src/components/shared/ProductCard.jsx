// src/components/shared/ProductCard.jsx
// Переиспользуемая карточка товара — используется в Новинках, Хитах, каталоге и т.д.
// Полностью соответствует описанию на странице 5–6 PDF

import { Link } from "react-router-dom";
import { Heart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";
import toast from "react-hot-toast";

function ProductCard({ product }) {
  const { addItem } = useCartStore();
  const { toggle, isInWishlist } = useWishlistStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, product.availableSizes[0], product.colors[0].name);
    toast.success("✅ Добавлено в корзину");
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
    toast.success(isInWishlist(product.id) ? "❤️ Убрано из избранного" : "❤️ Добавлено в избранное");
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-surface border border-border hover:border-accent transition-all duration-300"
    >
      {/* Фото */}
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Бейджи */}
        {product.isNew && (
          <div className="absolute top-3 left-3 bg-accent text-bg text-xs font-bold px-3 py-1">NEW</div>
        )}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-accent-2 text-white text-xs font-bold px-3 py-1">
            -{product.discount}%
          </div>
        )}

        {/* Иконки при hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
          <button
            onClick={handleToggleWishlist}
            className="text-white hover:text-accent transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-accent text-accent" : ""}`}
            />
          </button>
          <button className="text-white hover:text-accent transition-colors">
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Информация */}
      <div className="p-4">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="font-medium line-clamp-2 text-primary group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted mt-1">{product.material}</p>
        </Link>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-xl font-semibold">{product.price} ₽</span>
          {product.oldPrice && (
            <span className="text-muted line-through text-sm">{product.oldPrice} ₽</span>
          )}
        </div>

        {/* Кнопка "В корзину" */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full bg-accent hover:bg-accent-2 text-bg py-3 text-sm font-medium transition-colors"
        >
          В КОРЗИНУ
        </button>
      </div>
    </motion.div>
  );
}

export default ProductCard;