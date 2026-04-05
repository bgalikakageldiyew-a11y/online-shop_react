// src/pages/ProfilePage.jsx
// Личный кабинет с боковым меню (страница 9 PDF)

import { Link, Routes, Route, useLocation } from "react-router-dom";
import { useUserStore } from "../store/userStore";
import { User, Package, Heart, MapPin, Gift, Shield, LogOut } from "lucide-react";

function ProfilePage() {
  const { user, logout } = useUserStore();
  const location = useLocation();
  const menuItems = [
    { icon: User, label: "Мой профиль", path: "/profile" },
    { icon: Package, label: "Мои заказы", path: "/profile/orders" },
    { icon: Heart, label: "Избранное", path: "/wishlist" },
    { icon: MapPin, label: "Адреса", path: "/profile/addresses" },
    { icon: Gift, label: "Бонусная карта", path: "/profile/bonuses" },
    { icon: Shield, label: "Безопасность", path: "/profile/security" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex gap-12">
      {/* Боковое меню */}
      <div className="w-64 hidden md:block">
        <div className="bg-surface border border-border p-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-5 py-4 rounded hover:bg-accent hover:text-bg mb-2 transition-colors ${location.pathname === item.path ? "bg-accent text-bg" : ""}`}
              >
                <Icon size={22} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={logout}
            className="flex items-center gap-4 px-5 py-4 text-red-400 hover:bg-surface w-full mt-8"
          >
            <LogOut size={22} />
            <span className="font-medium">Выйти</span>
          </button>
        </div>
      </div>

      {/* Основной контент */}
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <h1 className="text-4xl font-display">Здравствуйте, {user?.name || "Гость"}</h1>
                <div className="mt-12 bg-surface border border-border p-8">
                  <p className="text-5xl font-display text-accent">{user?.bonusPoints || 0} бонусов</p>
                  <p className="text-muted">Уровень: Gold</p>
                </div>
              </div>
            }
          />
          <Route path="orders" element={<div className="text-2xl">Мои заказы (пока пусто)</div>} />
          <Route path="addresses" element={<div className="text-2xl">Адреса доставки</div>} />
          <Route path="bonuses" element={<div className="text-2xl">Бонусная карта</div>} />
          <Route path="security" element={<div className="text-2xl">Безопасность</div>} />
        </Routes>
      </div>
    </div>
  );
}

export default ProfilePage;