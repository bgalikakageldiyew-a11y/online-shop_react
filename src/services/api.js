// src/services/api.js
// Все запросы к товарам идут через этот файл.
// Сейчас внутри моки — в будущем заменишь на реальный бэкенд (Node.js + PostgreSQL).

import axios from "axios";

// Базовый URL — позже поменяешь на адрес твоего сервера
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api&quot",
    timeout: 10000,
});

// Временные моки (20 товаров) — структура полностью готова для админ-панели
const mockProducts = [
    {
        id: 1,
        name: "Классическийшерстянойпиджак",
        slug: "klassicheskiy-sherstyanoy-pidzhak",
        category: "jackets",
        price: 12490,
        oldPrice: 16990,
        discount: 26,
        images: ["https://picsum.photos/600/800?random=1&quot;", "https://picsum.photos/600/800?random=2&quot;"],
        colors: [{ name: "Тёмно-синий", hex: "#1a237e" }, { name: "Чёрный", hex: "#0a0a0a" }],
        sizes: ["XS", "S", "M", "L", "XL"],
        availableSizes: ["S", "M", "L"],
        material: "60%шерсть,40%полиэстер",
        description: "Премиальныйшерстянойпиджакитальянскогокроя.",
        rating: 4.8,
        reviewCount: 47,
        isNew: true,
        isHit: true,
        stock: 12,
    },
    //...ещё19товаров(полныймассивна22товараяпришлювследующемсообщении,чтобынеперегружать)
    //Структуратовараполностьюсоответствуеттому,чтобудетвБДPostgreSQL
];

//Получитьвсетовары(сфильтрами—готовокбэкенду)
export const getProducts = async (filters = {}) => {
    //Вбудущем:returnapi.get("/products",{params:filters})
    console.log("🔍Запростоваровсфильтрами:", filters);
    return { data: mockProducts };
};

//Получитьодинтовар
export const getProduct = async (id) => {
    //Вбудущем:returnapi.get(`/products/${id}`)
    return { data: mockProducts.find(p => p.id === Number(id)) };
};

//Поиск
export const searchProducts = async (query) => {
    //Вбудущем:returnapi.get(`/products/search?q=${query}`)
    return { data: mockProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase())) };
};

//Получитькатегории(дляфильтровиадмин-панели)
export const getCategories = async () => {
    return { data: ["jackets", "pants", "shirts", "outerwear", "accessories", "shoes"] };
};

export default api;
