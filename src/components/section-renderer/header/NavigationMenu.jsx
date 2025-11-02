'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

const NavigationMenu = ({ navigation }) => {
  const swiperRef = useRef(null);
  const items = navigation?.items || [];

  const navStyle = {
    backgroundColor: navigation?.backgroundColor || '#ffffff',
    color: navigation?.textColor || '#003262',
  };

  const linkStyle = {
    color: navigation?.textColor || '#003262',
    fontSize: `${navigation?.fontSize || 16}px`,
    fontWeight: navigation?.fontWeight || '600',
  };

  return (
    <div
      style={navStyle}
      className="relative flex items-center justify-center w-full custom-shadow-2 rounded-xl min-h-[35px]"
    >
      <Swiper
        ref={swiperRef}
        modules={[FreeMode, Mousewheel]}
        freeMode={true}
        mousewheel={true}
        slidesPerView="auto"
        spaceBetween={0}
        className="absolute w-full px-5 navigation-swiper"
        resistance={true}
        resistanceRatio={0.85}
      >
        {items.map((item, i) => (
          <SwiperSlide key={i} style={{ width: 'auto' }}>
            <div className="flex items-center gap-3.5">
              <Link
                href={item?.href || '#'}
                style={linkStyle}
                className="hover:text-[#FF0000] transition-colors duration-300 no-underline whitespace-nowrap"
                onMouseEnter={(e) => {
                  e.target.style.color = navigation?.hoverColor || '#FF0000';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = navigation?.textColor || '#003262';
                }}
              >
                {item?.name}
              </Link>
              {i !== items.length - 1 && (
                <span
                  style={{ color: navigation?.textColor || '#003262' }}
                  className="mr-3.5"
                >
                  |
                </span>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default NavigationMenu;
