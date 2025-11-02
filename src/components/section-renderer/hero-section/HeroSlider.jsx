// components/section-renderer/HeroSlider.jsx
'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/zoom';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Zoom, Navigation, Pagination } from 'swiper/modules';
import { getImageUrl } from '@/utils/helpers';
import AppImage from '@/components/common/AppImage';

const HeroSlider = ({ sliderImages = [], sliderConfig = {}, onSlideClick }) => {
  const {
    autoplay = true,
    autoplayDelay = 3000,
    showNavigation = true,
    showPagination = true,
    loop = true,
    zoom = true,
  } = sliderConfig;

  const swiperStyle = {
    '--swiper-navigation-color': '#fff',
    '--swiper-pagination-color': '#fff',
  };

  return (
    <div className="image-gallery w-full h-full rounded-md overflow-hidden">
      <Swiper
        style={swiperStyle}
        zoom={zoom}
        loop={loop}
        navigation={showNavigation}
        pagination={showPagination ? { clickable: true } : false}
        autoplay={
          autoplay
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
              }
            : false
        }
        modules={[Autoplay, Zoom, Navigation, Pagination]}
        className="mySwiper"
      >
        {sliderImages.map((slide, index) => (
          <SwiperSlide key={slide.id || `slide-${index}`}>
            <div
              className="swiper-zoom-container cursor-pointer w-full h-full"
              onClick={onSlideClick}
            >
              <AppImage
                src={getImageUrl(slide.image?.url || slide.image)}
                alt={`Slide ${index + 1}`}
                width="100%"
                height="auto"
                className="w-full h-auto object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
