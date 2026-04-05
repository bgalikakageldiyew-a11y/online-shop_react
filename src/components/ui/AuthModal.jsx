// src/components/ui/AuthModal.jsx
// Модальное окно входа / регистрации — открывается по клику на иконку пользователя в Header

import { useState } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { useUserStore } from "../../store/userStore";
import toast from "react-hot-toast";

function AuthModal({ isOpen, onClose }) {
  const [tab, setTab] = useState("login"); // "login" или "register"
  const { login } = useUserStore();

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    // Мок авторизации
    login({
      id: 1,
      name: form.name || "Иван Иванов",
      email: form.email,
      bonusPoints: 1240,
    });
    toast.success("✅ Вы вошли в аккаунт");
    onClose();
  };

  const handleRegister = (e) => {
    e.preventDefault();
    login({
      id: 1,
      name: form.name,
      email: form.email,
      bonusPoints: 0,
    });
    toast.success("✅ Аккаунт создан и вы вошли");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="card-surface w-full max-w-md overflow-hidden rounded-lg shadow-2xl shadow-black/40"
      >
        {/* Заголовок */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-border">
          <h2 className="text-2xl font-display">Вход в аккаунт</h2>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-muted transition-colors hover:bg-bg hover:text-primary" aria-label="Закрыть">
            <X size={28} />
          </button>
        </div>

        {/* Табы */}
        <div className="flex border-b border-border">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={`flex-1 py-4 text-center font-medium transition-colors ${tab === "login" ? "border-b-2 border-accent text-accent" : "text-muted hover:text-primary"}`}
          >
            Войти
          </button>
          <button
            type="button"
            onClick={() => setTab("register")}
            className={`flex-1 py-4 text-center font-medium transition-colors ${tab === "register" ? "border-b-2 border-accent text-accent" : "text-muted hover:text-primary"}`}
          >
            Регистрация
          </button>
        </div>

        <div className="p-6">
          {tab === "login" ? (
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field mb-4"
                required
              />
              <input
                type="password"
                placeholder="Пароль"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field mb-8"
                required
              />
              <button type="submit" className="btn-primary w-full py-4 text-base tracking-wide">
                Войти
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Имя"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field mb-4"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field mb-4"
                required
              />
              <input
                type="password"
                placeholder="Пароль"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field mb-8"
                required
              />
              <button type="submit" className="btn-primary w-full py-4 text-base tracking-wide">
                Зарегистрироваться
              </button>
            </form>
          )}
        </div>

        <div className="px-6 py-4 border-t border-border text-center text-sm text-muted">
          Или войти через Telegram
        </div>
      </motion.div>
    </div>
  );
}

export default AuthModal;