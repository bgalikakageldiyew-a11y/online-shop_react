// src/components/shared/ProductGallery.jsx
// Галерея: на десктопе — превью + крупное фото; на мобильных — один Swiper без дублирования

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { motion } from "framer-motion";

function ProductGallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="w-full">
      {/* Мобильный слайдер */}
      <div className="lg:hidden">
        <Swiper
          slidesPerView={1}
          className="w-full"
          onSlideChange={(swiper) => setSelectedImage(swiper.activeIndex)}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="relative aspect-square overflow-hidden rounded-sm border border-border">
                <img src={img} alt="" className="h-full w-full object-cover" />
                <div className="absolute left-4 top-4 bg-accent px-3 py-1 text-xs font-bold text-bg">NEW</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {images.length > 1 && (
          <div className="mt-3 flex justify-center gap-2">
            {images.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 w-1.5 rounded-full transition-colors ${selectedImage === index ? "bg-accent" : "bg-border"}`}
                aria-hidden
              />
            ))}
          </div>
        )}
      </div>

      {/* Десктоп: миниатюры + основное фото */}
      <div className="hidden gap-6 lg:flex lg:flex-row">
        <div className="flex max-h-[520px] flex-shrink-0 flex-col gap-3 overflow-y-auto pr-1">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedImage(index)}
              className={`h-20 w-20 flex-shrink-0 border-2 transition-all ${
                selectedImage === index ? "border-accent" : "border-border hover:border-accent/50"
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative flex-1 overflow-hidden border border-border aspect-square"
        >
          <img
            src={images[selectedImage]}
            alt="Товар"
            className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute left-6 top-6 bg-accent px-4 py-1 text-sm font-bold text-bg">NEW</div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductGallery;
