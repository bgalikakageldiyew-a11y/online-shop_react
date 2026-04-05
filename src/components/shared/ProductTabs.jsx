// src/components/shared/ProductTabs.jsx
// Табы на странице товара: Описание, Состав, Размеры, Отзывы (страница 7 PDF)

import { useState } from "react";

function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Описание" },
    { id: "composition", label: "Состав и уход" },
    { id: "sizes", label: "Размеры" },
    { id: "reviews", label: `Отзывы (${product.reviewCount})` },
  ];

  return (
    <div>
      {/* Переключатели табов */}
      <div className="flex border-b border-border mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Контент табов */}
      <div className="min-h-[300px]">
        {activeTab === "description" && (
          <div className="prose text-muted">
            <p>{product.description}</p>
            <p className="mt-6">Идеально подходит для деловых встреч и повседневной носки.</p>
          </div>
        )}

        {activeTab === "composition" && (
          <div>
            <p className="font-medium">Состав:</p>
            <p className="text-muted">{product.material}</p>
            <div className="mt-8 grid grid-cols-4 gap-6 text-center">
              <div>🧼</div>
              <div>🌡️</div>
              <div>🚫</div>
              <div>🧺</div>
            </div>
          </div>
        )}

        {activeTab === "sizes" && (
          <table className="w-full border border-border text-sm">
            <thead>
              <tr className="bg-surface">
                <th className="p-4">Размер</th>
                <th className="p-4">Грудь (см)</th>
                <th className="p-4">Плечи (см)</th>
                <th className="p-4">Длина рукава (см)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-4 border-t">M</td><td className="p-4 border-t">98</td><td className="p-4 border-t">44</td><td className="p-4 border-t">62</td></tr>
              <tr><td className="p-4 border-t">L</td><td className="p-4 border-t">102</td><td className="p-4 border-t">45</td><td className="p-4 border-t">63</td></tr>
            </tbody>
          </table>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-8">
            <p className="text-4xl font-display">4.8 ★★★★☆</p>
            <p className="text-muted">47 отзывов</p>
            {/* Можно добавить реальные отзывы позже */}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductTabs;