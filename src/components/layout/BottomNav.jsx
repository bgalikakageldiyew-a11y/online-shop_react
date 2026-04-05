// src/components/layout/BottomNav.jsx
// Нижняя панель навигации для мобильных устройств (страница 15 PDF)

import { Link, useLocation } from "react-router-dom";
import { Home, Package, Search, Heart, User } from "lucide-react";

function BottomNav() {
  const location = useLocation();

  return (
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-around px-1 py-2 pt-2.5 text-xs font-nav tracking-wide">
              
              <Link
                  to="/"
                  className={`flex flex-col items-center gap-0.5 transition-colors ${location.pathname === "/" ? "text-accent" : "text-muted hover:text-primary"}`}
              >
                  <Home size={24} />
                  <span className="mt-1">Главная</span>
              </Link>

              <Link
                  to="/catalog"
                  className={`flex flex-col items-center gap-0.5 transition-colors ${location.pathname.includes("/catalog") ? "text-accent" : "text-muted hover:text-primary"}`}
              >
                  <Package size={24} />
                  <span className="mt-1">Каталог</span>
              </Link>

              <Link
                  to="/search"
                  className={`flex flex-col items-center gap-0.5 transition-colors ${location.pathname === "/search" ? "text-accent" : "text-muted hover:text-primary"}`}
              >
                  <Search size={24} />
                  <span className="mt-1">Поиск</span>
              </Link>

              <Link
                  to="/wishlist"
                  className={`flex flex-col items-center gap-0.5 transition-colors ${location.pathname === "/wishlist" ? "text-accent" : "text-muted hover:text-primary"}`}
              >
                  <Heart size={24} />
                  <span className="mt-1">Избранное</span>
              </Link>

              <Link
                  to="/profile"
                  className={`flex flex-col items-center gap-0.5 transition-colors ${location.pathname === "/profile" ? "text-accent" : "text-muted hover:text-primary"}`}
              >
                  <User size={24} />
                  <span className="mt-1">Профиль</span>
              </Link>
          </div>
      </nav>
  );
}

export default BottomNav;