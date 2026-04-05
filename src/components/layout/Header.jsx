// src/components/layout/Header.jsx
// Шапка сайта — sticky, с мегаменю, поиском, иконками и адаптивом

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";

// Zustand стора
import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";

// Модальное окно авторизации
import AuthModal from "../ui/AuthModal";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);   // ← новое состояние

  const navigate = useNavigate();

  const { totalItems } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 shadow-sm backdrop-blur-md">
      {/* Верхняя панель */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* ЛОГОТИП */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-display tracking-wider">
            <span className="text-accent">LUXE</span>
            <span className="text-primary">MAN</span>
          </Link>

          {/* ДЕСКТОП НАВИГАЦИЯ */}
          <nav className="hidden lg:flex items-center gap-x-8 text-sm font-nav tracking-widest uppercase text-muted">
            <Link to="/catalog" className="text-primary hover:text-accent transition-colors">Каталог</Link>
            <Link to="/catalog?category=jackets" className="hover:text-accent transition-colors">Пиджаки</Link>
            <Link to="/catalog?category=pants" className="hover:text-accent transition-colors">Брюки</Link>
            <Link to="/catalog?category=shirts" className="hover:text-accent transition-colors">Рубашки</Link>
            <Link to="/catalog?category=outerwear" className="hover:text-accent transition-colors">Верхняя одежда</Link>
            <Link to="/catalog?category=accessories" className="hover:text-accent transition-colors">Аксессуары</Link>
          </nav>

          {/* ПРАВАЯ ЧАСТЬ */}
          <div className="flex items-center gap-x-6">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:text-accent transition-colors"
              aria-label="Поиск"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link to="/wishlist" className="relative p-2 hover:text-accent transition-colors">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-bg text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 hover:text-accent transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-bg text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Кнопка профиля — открывает модалку */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="p-2 hover:text-accent transition-colors"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:text-accent transition-colors"
              aria-label="Меню"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* РАСКРЫВАЮЩИЙСЯ ПОИСК */}
      {isSearchOpen && (
        <div className="bg-surface border-t border-border py-4">
          <div className="max-w-7xl mx-auto px-4">
            <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по товарам..."
                className="input-field flex-1 sm:min-w-0"
              />
              <button type="submit" className="btn-primary shrink-0 px-8 py-3 text-sm sm:text-base">
                Найти
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SUB-NAV */}
      <div className="hidden lg:block bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3 text-xs font-nav uppercase tracking-widest">
            <Link to="/catalog?category=jackets" className="text-muted transition-colors hover:text-accent">Пиджаки</Link>
            <Link to="/catalog?category=pants" className="text-muted transition-colors hover:text-accent">Брюки</Link>
            <Link to="/catalog?category=shirts" className="text-muted transition-colors hover:text-accent">Рубашки</Link>
            <Link to="/catalog?category=outerwear" className="text-muted transition-colors hover:text-accent">Верхняя одежда</Link>
            <Link to="/catalog?category=accessories" className="text-muted transition-colors hover:text-accent">Аксессуары</Link>
            <Link to="/catalog?category=shoes" className="text-muted transition-colors hover:text-accent">Обувь</Link>
          </div>
        </div>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-bg pt-16">
          <div className="flex flex-col gap-1 p-6 font-nav text-lg tracking-wide">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-4 py-3 text-primary transition-colors hover:bg-surface hover:text-accent">Главная</Link>
            <Link to="/catalog" onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-4 py-3 text-primary transition-colors hover:bg-surface hover:text-accent">Каталог</Link>
            <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-4 py-3 text-primary transition-colors hover:bg-surface hover:text-accent">Избранное</Link>
            <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-4 py-3 text-primary transition-colors hover:bg-surface hover:text-accent">Корзина</Link>
            <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-4 py-3 text-primary transition-colors hover:bg-surface hover:text-accent">Профиль</Link>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО АВТОРИЗАЦИИ */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  );
}

export default Header;