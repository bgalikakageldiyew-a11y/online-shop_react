// src/components/shared/SortBar.jsx
// Верхняя панель сортировки и переключения вида (страница 5 PDF)

import { Grid, List } from "lucide-react";

function SortBar({ sort, setSort, view, setView, totalProducts }) {
  return (
    <div className="sticky top-16 z-40 flex flex-col gap-4 border-b border-border bg-surface/95 px-4 py-4 backdrop-blur-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6">
      {/* Счётчик товаров */}
      <p className="text-sm text-muted">
        Найдено <span className="font-medium text-primary">{totalProducts}</span> товаров
      </p>

      {/* Сортировка */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="bg-bg border border-border px-4 py-2 text-sm focus:border-accent outline-none"
      >
        <option value="newest">Новинки</option>
        <option value="price-asc">По цене: от дешёвых</option>
        <option value="price-desc">По цене: от дорогих</option>
        <option value="popular">Популярные</option>
        <option value="discount">Со скидкой</option>
      </select>

      {/* Переключатель вида: сетка / список */}
      <div className="flex border border-border">
        <button
          onClick={() => setView("grid")}
          className={`p-3 ${view === "grid" ? "bg-accent text-bg" : "text-muted hover:text-primary"}`}
        >
          <Grid size={20} />
        </button>
        <button
          onClick={() => setView("list")}
          className={`p-3 ${view === "list" ? "bg-accent text-bg" : "text-muted hover:text-primary"}`}
        >
          <List size={20} />
        </button>
      </div>
    </div>
  );
}

export default SortBar;