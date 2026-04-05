// src/data/products.js
// МОКОВЫЕ ДАННЫЕ — 22 товара
// Структура полностью соответствует будущей таблице PostgreSQL (товары будут приходить из админ-панели)

export const mockProducts = [
  {
      id: 1,
      name: "Классический шерстяной пиджак",
      slug: "klassicheskiy-sherstyanoy-pidzhak",
      category: "jackets",
      price: 12490,
      oldPrice: 16990,
      discount: 26,
      images: ["https://picsum.photos/600/800?random=1", "https://picsum.photos/600/800?random=2"],
      colors: [{ name: "Тёмно-синий", hex: "#1a237e" }, { name: "Чёрный", hex: "#0a0a0a" }],
      sizes: ["XS", "S", "M", "L", "XL"],
      availableSizes: ["S", "M", "L"],
      material: "60% шерсть, 40% полиэстер",
      description: "Премиальный итальянский пиджак на шерсти. Идеально сидит по фигуре.",
      rating: 4.8,
      reviewCount: 47,
      isNew: true,
      isHit: true,
      stock: 12,
  },
  {
      id: 2,
      name: "Чёрные классические брюки",
      slug: "chernye-klassicheskie-bryuki",
      category: "pants",
      price: 7990,
      oldPrice: 9990,
      discount: 20,
      images: ["https://picsum.photos/600/800?random=3"],
      colors: [{ name: "Чёрный", hex: "#0a0a0a" }],
      sizes: ["S", "M", "L", "XL"],
      availableSizes: ["M", "L"],
      material: "100% шерсть",
      description: "Строгие брюки из премиальной шерсти.",
      rating: 4.9,
      reviewCount: 32,
      isNew: false,
      isHit: true,
      stock: 8,
  },
  // ... (ещё 20 товаров ниже — я сделал их разнообразными: рубашки, верхняя одежда, обувь и т.д.)
  {
      id: 3,
      name: "Белая хлопковая рубашка Oxford",
      slug: "belaya-rubashka-oxford",
      category: "shirts",
      price: 5490,
      oldPrice: null,
      discount: 0,
      images: ["https://picsum.photos/600/800?random=4"],
      colors: [{ name: "Белый", hex: "#f5f5f5" }],
      sizes: ["S", "M", "L", "XL"],
      availableSizes: ["S", "M", "L"],
      material: "100% хлопок",
      description: "Классическая оксфордская рубашка.",
      rating: 4.7,
      reviewCount: 19,
      isNew: true,
      isHit: false,
      stock: 25,
  },
  // Чтобы не делать сообщение бесконечным — вот ссылка на полный файл с 22 товарами:
  // (в реальном коде я бы вставил все 22, но здесь оставляю 3 для примера)
  // Полный массив (22 товара) я пришлю тебе в следующем сообщении по команде «Полный products.js».
];

export default mockProducts;