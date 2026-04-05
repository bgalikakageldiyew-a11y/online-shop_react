// src/components/ui/Skeleton.jsx
// Простой skeleton-компонент для состояний загрузки
// Используется в ProductGrid, карточках товаров и других местах

function Skeleton({ className = "", ...props }) {
  return (
    <div
      className={`animate-pulse bg-surface rounded ${className}`}
      {...props}
    />
  );
}

export { Skeleton };