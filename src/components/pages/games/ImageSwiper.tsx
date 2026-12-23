import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface ImageSwiperProps {
  images: string[];
  title: string;
  onSwiper?: (swiper: SwiperInstance) => void;
}

export default function ImageSwiper({
  images,
  title,
  onSwiper,
}: ImageSwiperProps) {
  return (
    <Swiper
      onSwiper={onSwiper}
      modules={[Autoplay, Pagination, EffectFade, A11y]}
      effect="fade"
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop={images.length > 1}
      className="size-full [--swiper-pagination-color:var(--color-arcade-yellow)] [--swiper-pagination-bullet-inactive-color:white]"
    >
      {images.map((src, idx) => (
        <SwiperSlide key={src}>
          <div className="box-border size-full bg-background-dark pb-8">
            <img
              src={src}
              alt={`${title} screenshot ${idx + 1}`}
              className="block size-full object-contain"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
