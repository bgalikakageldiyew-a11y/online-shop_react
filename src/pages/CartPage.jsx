// src/pages/CartPage.jsx
// Страница корзины — список товаров, итог заказа, рекомендации (страница 7–8 PDF)

import { Link } from "react-router-dom";
import { Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import toast from "react-hot-toast";
import ProductCard from "../components/shared/ProductCard";
import { mockProducts } from "../data/products";

function CartPage() {
  const { items, removeItem, updateQty, totalPrice, totalItems } = useCartStore();

  const handleRemove = (id, size, color) => {
    removeItem(id, size, color);
    toast.success("Товар удалён из корзины");
  };

  const handleQtyChange = (id, size, color, newQty) => {
    updateQty(id, size, color, newQty);
  };

  // Рекомендации "С этим часто покупают"
  const recommendations = mockProducts.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-display mb-8">Корзина</h1>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Левая колонка — товары в корзине (70%) */}
        <div className="lg:col-span-8">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-muted">Корзина пуста</p>
              <Link to="/catalog" className="mt-6 inline-block bg-accent text-bg px-8 py-4">
                Перейти в каталог
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-6 border-b border-border pb-8">
                  {/* Фото */}
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-28 h-28 object-cover border border-border"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-muted">
                          Размер: {item.size} • Цвет: {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id, item.size, item.color)}
                        className="text-muted hover:text-red-500"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      {/* Количество */}
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => handleQtyChange(item.id, item.size, item.color, item.qty - 1)}
                          className="px-4 py-2 hover:bg-surface"
                        >
                          –
                        </button>
                        <span className="px-6">{item.qty}</span>
                        <button
                          onClick={() => handleQtyChange(item.id, item.size, item.color, item.qty + 1)}
                          className="px-4 py-2 hover:bg-surface"
                        >
                          +
                        </button>
                      </div>

                      {/* Цена */}
                      <div className="text-right">
                        <p className="text-xl font-semibold">{item.price * item.qty} ₽</p>
                        {item.oldPrice && (
                          <p className="text-sm text-muted line-through">
                            {item.oldPrice * item.qty} ₽
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Правая колонка — итог заказа (30%) */}
        <div className="lg:col-span-4">
          <div className="bg-surface border border-border p-8 sticky top-24">
            <h3 className="text-xl font-medium mb-6">ИТОГ ЗАКАЗА</h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span>Товары ({totalItems} шт):</span>
                <span>{totalPrice} ₽</span>
              </div>
              <div className="flex justify-between text-accent">
                <span>Скидка:</span>
                <span>-2 400 ₽</span>
              </div>
              <div className="flex justify-between">
                <span>Доставка:</span>
                <span className="text-emerald-400">БЕСПЛАТНО</span>
              </div>
              <div className="h-px bg-border my-6"></div>
              <div className="flex justify-between text-xl font-semibold">
                <span>ИТОГО:</span>
                <span>{totalPrice} ₽</span>
              </div>
            </div>

            {/* Промокод */}
            <div className="mt-10">
              <p className="text-sm mb-3">Промокод</p>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Введите промокод"
                  className="flex-1 bg-bg border border-border px-5 py-4 text-sm outline-none"
                />
                <button className="bg-accent px-8 text-bg">ПРИМЕНИТЬ</button>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-10 block w-full bg-accent hover:bg-accent-2 text-bg py-6 text-center text-xl font-medium transition-colors"
            >
              ОФОРМИТЬ ЗАКАЗ <ArrowRight className="inline ml-2" />
            </Link>

            <p className="text-xs text-center text-muted mt-6">Принимаем Visa • МИР • СБП</p>
          </div>
        </div>
      </div>

      {/* Рекомендации */}
      <div className="mt-20">
        <h2 className="text-2xl font-display mb-8">С этим часто покупают</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CartPage;