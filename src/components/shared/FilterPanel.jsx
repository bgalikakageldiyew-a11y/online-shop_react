// src/components/shared/FilterPanel.jsx
// Боковая панель фильтров — полностью соответствует описанию на странице 5 PDF

import { useState } from "react";
import { X } from "lucide-react";

function FilterPanel({ filters, setFilters, onClose }) {
  const [localPrice, setLocalPrice] = useState({
    min: filters.minPrice || 0,
    max: filters.maxPrice || 50000,
  });

  // Обработчик изменения фильтров
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-72 bg-surface border-r border-border h-full p-6 overflow-auto">
      {/* Заголовок + кнопка закрытия на мобильных */}
      <div className="flex justify-between items-center mb-8 lg:hidden">
        <h3 className="text-xl font-medium">Фильтры</h3>
        <button onClick={onClose} className="text-muted">
          <X size={24} />
        </button>
      </div>

      {/* 1. Категория */}
      <div className="mb-8">
        <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Категория</h4>
        <div className="space-y-3">
          {["jackets", "pants", "shirts", "outerwear", "accessories", "shoes"].map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category?.includes(cat)}
                onChange={(e) => {
                  const cats = filters.category || [];
                  updateFilter(
                    "category",
                    e.target.checked ? [...cats, cat] : cats.filter((c) => c !== cat)
                  );
                }}
                className="accent-accent"
              />
              <span className="capitalize">{cat === "jackets" ? "Пиджаки" : cat === "pants" ? "Брюки" : cat === "shirts" ? "Рубашки" : cat === "outerwear" ? "Верхняя одежда" : cat === "accessories" ? "Аксессуары" : "Обувь"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 2. Размер */}
      <div className="mb-8">
        <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Размер</h4>
        <div className="flex flex-wrap gap-2">
          {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
            <button
              key={size}
              onClick={() => {
                const sizes = filters.size || [];
                updateFilter(
                  "size",
                  sizes.includes(size) ? sizes.filter((s) => s !== size) : [...sizes, size]
                );
              }}
              className={`w-9 h-9 border flex items-center justify-center text-sm transition-colors ${
                filters.size?.includes(size)
                  ? "bg-accent text-bg border-accent"
                  : "border-border hover:border-accent"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Цвет */}
      <div className="mb-8">
        <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Цвет</h4>
        <div className="flex gap-3">
          {[
            { name: "Чёрный", hex: "#0a0a0a" },
            { name: "Тёмно-синий", hex: "#1a237e" },
            { name: "Серый", hex: "#555555" },
            { name: "Бежевый", hex: "#d2b48c" },
          ].map((color) => (
            <button
              key={color.name}
              onClick={() => updateFilter("color", color.name)}
              className={`w-8 h-8 rounded-full border-2 ${filters.color === color.name ? "border-accent" : "border-border"}`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* 4. Цена */}
      <div className="mb-8">
        <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Цена, ₽</h4>
        <div className="flex gap-4">
          <input
            type="number"
            value={localPrice.min}
            onChange={(e) => setLocalPrice({ ...localPrice, min: +e.target.value })}
            className="w-24 bg-bg border border-border px-3 py-2"
            placeholder="0"
          />
          <span className="text-muted self-center">—</span>
          <input
            type="number"
            value={localPrice.max}
            onChange={(e) => setLocalPrice({ ...localPrice, max: +e.target.value })}
            className="w-24 bg-bg border border-border px-3 py-2"
            placeholder="50000"
          />
        </div>
        <button
          onClick={() => {
            updateFilter("minPrice", localPrice.min);
            updateFilter("maxPrice", localPrice.max);
          }}
          className="mt-6 w-full bg-accent text-bg py-3 text-sm font-medium"
        >
          ПРИМЕНИТЬ ЦЕНУ
        </button>
      </div>

      {/* Кнопки действий */}
      <div className="flex gap-3 mt-10">
        <button
          onClick={() => setFilters({})} // сброс всех фильтров
          className="flex-1 border border-border py-3 text-sm hover:bg-surface transition-colors"
        >
          СБРОСИТЬ
        </button>
        <button
          onClick={onClose}
          className="flex-1 bg-accent text-bg py-3 text-sm font-medium"
        >
          ПРИМЕНИТЬ
        </button>
      </div>
    </div>
  );
}

export default FilterPanel;