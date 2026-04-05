// src/components/shared/QuickViewModal.jsx
// Модальное окно быстрого просмотра товара (страница 6 PDF)

import { X } from "lucide-react";
import { motion } from "framer-motion";

function QuickViewModal({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg border border-border bg-surface shadow-2xl shadow-black/40"
      >
        <button type="button" onClick={onClose} className="absolute right-5 top-5 z-10 rounded-md p-1 text-muted transition-colors hover:bg-bg hover:text-primary" aria-label="Закрыть">
          <X size={28} />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Фото */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />

          {/* Инфо */}
          <div>
            <h2 className="text-3xl font-display">{product.name}</h2>
            <p className="mt-2 text-xl font-semibold text-accent">{product.price} ₽</p>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="btn-primary mt-10 w-full py-4"
            >
              В КОРЗИНУ
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default QuickViewModal;