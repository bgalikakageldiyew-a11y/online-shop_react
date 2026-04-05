// src/pages/HomePage.jsx
// Полноценная главная страница — все секции по ТЗ PDF (страницы 3–4)

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import ProductCard from "../components/shared/ProductCard";
import { mockProducts } from "../data/products";

// Пример категорий
const categories = [
  { name: "Пиджаки", slug: "jackets", image: "https://picsum.photos/400/400?random=10" },
  { name: "Брюки", slug: "pants", image: "https://picsum.photos/400/400?random=11" },
  { name: "Рубашки", slug: "shirts", image: "https://picsum.photos/400/400?random=12" },
  { name: "Верхняя одежда", slug: "outerwear", image: "https://picsum.photos/400/400?random=13" },
  { name: "Аксессуары", slug: "accessories", image: "https://picsum.photos/400/400?random=14" },
  { name: "Обувь", slug: "shoes", image: "https://picsum.photos/400/400?random=15" },
];

function HomePage() {
  // Пример данных (в будущем заменим на useProducts())
  const novelties = mockProducts.slice(0, 8);
  const hits = mockProducts.slice(4, 12);

  return (
    <div className="bg-bg">
      {/* 1. HERO-СЕКЦИЯ */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://picsum.photos/2000/1200?random=100"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-7xl md:text-8xl font-display tracking-widest text-white"
          >
            НОВАЯ КОЛЛЕКЦИЯ
          </motion.h1>
          <p className="mt-4 text-2xl text-white/80">Весна 2026 • Премиум классика</p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/catalog"
              className="btn-primary px-12 py-5 text-center text-lg sm:text-xl"
            >
              СМОТРЕТЬ КОЛЛЕКЦИЮ
            </Link>
            <Link
              to="/catalog"
              className="border border-white/90 px-12 py-5 text-center text-lg text-white transition-colors hover:bg-white/10 sm:text-xl"
            >
              О БРЕНДЕ
            </Link>
          </div>

          {/* Бегущая строка */}
          <div className="mt-20 overflow-hidden">
            <div className="animate-ticker whitespace-nowrap text-accent text-sm tracking-[4px]">
            НОВИНКИ • ПИДЖАКИ • БРЮКИ • РУБАШКИ • ВЕРХНЯЯ ОДЕЖДА • АКСЕССУАРЫ •
            </div>
          </div>
        </div>
      </motion.section>

      {/* 2. КАТЕГОРИИ */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title mb-10 text-center">Выберите категорию</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/catalog?category=${cat.slug}`}
                className="group relative aspect-square overflow-hidden rounded-sm border border-border transition-shadow hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <span className="text-white text-2xl font-medium">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. НОВИНКИ */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="section-title">Новинки</h2>
            <Link to="/catalog" className="link-accent text-sm font-nav uppercase tracking-widest">Смотреть все →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {novelties.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. РЕКЛАМНЫЙ БАННЕР */}
      <div className="bg-surface py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-4xl font-display text-accent">БЕСПЛАТНАЯ ДОСТАВКА ОТ 5000 ₽</p>
          <p className="mt-4 text-muted">И 30 дней на возврат без вопросов</p>
        </div>
      </div>

      {/* 5. ХИТЫ ПРОДАЖ */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="section-title">Хиты продаж</h2>
            <Link to="/catalog" className="link-accent text-sm font-nav uppercase tracking-widest">Смотреть все →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {hits.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. ОБРАЗЫ ОТ СТИЛИСТОВ (Swiper) */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title mb-8">Образы от стилистов</h2>
          <Swiper slidesPerView="auto" spaceBetween={24} className="py-4">
            {[1, 2, 3, 4].map((i) => (
              <SwiperSlide key={i} style={{ width: "320px" }}>
                <div className="card-surface p-4">
                  <img
                    src={`https://picsum.photos/600/800?random=${20 + i}`}
                    alt="Образ"
                    className="w-full aspect-[4/5] object-cover"
                  />
                  <div className="mt-4 text-center">
                    <p className="font-medium">Деловой образ</p>
                    <button type="button" className="btn-outline mt-4 w-full border-accent py-3 text-accent hover:bg-accent hover:text-bg">
                      СОБРАТЬ ОБРАЗ
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 7. ПРЕИМУЩЕСТВА */}
      <section className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
        {[
          { icon: "🚚", text: "Бесплатная доставка от 5000 ₽" },
          { icon: "🔄", text: "30 дней на возврат" },
          { icon: "⭐", text: "Гарантия качества" },
          { icon: "🎟️", text: "Программа лояльности" },
        ].map((item, i) => (
          <div key={i} className="text-center">
            <div className="text-5xl mb-4">{item.icon}</div>
            <p className="font-medium">{item.text}</p>
          </div>
        ))}
      </section>

      {/* 8. ПОДПИСКА НА EMAIL */}
      <div className="bg-surface py-16 text-center">
        <div className="max-w-md mx-auto px-4">
          <h3 className="section-title mb-2">Будь в курсе</h3>
          <p className="mb-8 text-muted">Получи -10% на первый заказ</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Ваш email"
              className="input-field flex-1 sm:min-w-0"
            />
            <button type="button" className="btn-primary shrink-0 px-10 py-3 text-sm uppercase tracking-wide">
              Подписаться
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;