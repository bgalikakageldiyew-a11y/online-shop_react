// src/pages/CheckoutPage.jsx
// Многошаговое оформление заказа — 4 шага (страница 8–9 PDF)

import { useState } from "react";
import { useCartStore } from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function CheckoutPage() {
  const { clearCart } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=Данные, 2=Доставка, 3=Оплата, 4=Подтверждение

  // Простые состояния форм (в будущем можно добавить React Hook Form + Zod)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    deliveryType: "courier",
    paymentType: "card",
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    // Имитация успешного заказа
    toast.success("🎉 Заказ оформлен! Номер заказа #123456");
    clearCart();
    navigate("/");
  };

  const renderStep = () => {
    switch (step) {
      case 1: // Личные данные
        return (
          <div>
            <h2 className="text-2xl font-medium mb-8">Личные данные</h2>
            <input
              type="text"
              placeholder="Имя и фамилия"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field mb-4"
            />
            <input
              type="tel"
              placeholder="Телефон"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input-field mb-4"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-field mb-8"
            />
          </div>
        );

      case 2: // Доставка
        return (
          <div>
            <h2 className="text-2xl font-medium mb-8">Способ доставки</h2>
            <div className="space-y-4">
              <label className="flex cursor-pointer items-center gap-4 rounded-sm border border-border p-5 transition-colors hover:border-accent has-[:checked]:border-accent">
                <input
                  type="radio"
                  name="delivery"
                  checked={formData.deliveryType === "courier"}
                  onChange={() => setFormData({ ...formData, deliveryType: "courier" })}
                  className="accent-accent"
                />
                <span>🚚 Курьером по адресу</span>
              </label>
              <label className="flex cursor-pointer items-center gap-4 rounded-sm border border-border p-5 transition-colors hover:border-accent has-[:checked]:border-accent">
                <input
                  type="radio"
                  name="delivery"
                  checked={formData.deliveryType === "pickup"}
                  onChange={() => setFormData({ ...formData, deliveryType: "pickup" })}
                  className="accent-accent"
                />
                <span>🏪 Самовывоз</span>
              </label>
            </div>
            <textarea
              placeholder="Адрес доставки"
              className="input-field mt-8 min-h-32 resize-y py-4"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
        );

      case 3: // Оплата
        return (
          <div>
            <h2 className="text-2xl font-medium mb-8">Способ оплаты</h2>
            <div className="space-y-4">
              <label className="flex cursor-pointer items-center gap-4 rounded-sm border border-border p-5 transition-colors hover:border-accent has-[:checked]:border-accent">
                <input
                  type="radio"
                  name="payment"
                  checked={formData.paymentType === "card"}
                  onChange={() => setFormData({ ...formData, paymentType: "card" })}
                  className="accent-accent"
                />
                <span>💳 Картой онлайн</span>
              </label>
              <label className="flex cursor-pointer items-center gap-4 rounded-sm border border-border p-5 transition-colors hover:border-accent has-[:checked]:border-accent">
                <input
                  type="radio"
                  name="payment"
                  checked={formData.paymentType === "sbp"}
                  onChange={() => setFormData({ ...formData, paymentType: "sbp" })}
                  className="accent-accent"
                />
                <span>📱 СБП (QR-код)</span>
              </label>
            </div>
          </div>
        );

      case 4: // Подтверждение
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-8">🎉</div>
            <h2 className="text-4xl font-display">Заказ успешно оформлен!</h2>
            <p className="mt-4 text-xl text-muted">Номер заказа #123456</p>
            <p className="mt-8">Мы отправили подтверждение на ваш email</p>
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-primary mt-12 px-16 py-6 text-xl"
            >
              Вернуться на главную
            </button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Stepper */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:mb-12 sm:flex sm:flex-wrap sm:justify-between sm:gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`rounded-sm border border-border px-2 py-2 text-center text-xs font-medium sm:flex-1 sm:border-0 sm:px-1 sm:text-sm ${step >= s ? "border-accent/50 text-accent" : "text-muted"}`}
          >
            <span className="hidden sm:inline">Шаг {s} </span>
            {s === 1 && "Данные"}
            {s === 2 && "Доставка"}
            {s === 3 && "Оплата"}
            {s === 4 && "Готово"}
          </div>
        ))}
      </div>

      <div className="card-surface rounded-lg p-6 sm:p-10">
        {renderStep()}
      </div>

      {/* Кнопки навигации между шагами */}
      <div className="flex justify-between mt-10">
        {step > 1 && (
          <button
            type="button"
            onClick={prevStep}
            className="btn-outline px-8 py-4 text-sm"
          >
            ← Назад
          </button>
        )}
        {step < 4 ? (
          <button
            type="button"
            onClick={nextStep}
            className="btn-primary ml-auto px-12 py-4 text-lg sm:px-16 sm:py-5 sm:text-xl"
          >
            Продолжить →
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default CheckoutPage;