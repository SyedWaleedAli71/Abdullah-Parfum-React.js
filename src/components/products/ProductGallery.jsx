'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { A11y, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export default function ProductGallery({ name, images }) {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  return <div className="mx-auto w-full max-w-[700px]" data-reveal>
    <div className="group relative overflow-hidden bg-[#f6f3ed]">
      <Swiper
        modules={[A11y, Keyboard]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        keyboard={{ enabled: true, onlyInViewport: true }}
        slidesPerView={1}
        speed={650}
        watchOverflow
        a11y={{ prevSlideMessage: 'Previous product image', nextSlideMessage: 'Next product image' }}
      >
        {images.map((image, index) => <SwiperSlide key={image}>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={image}
              alt={`${name} fragrance, view ${index + 1}`}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              priority={index === 0}
              className="object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035] motion-reduce:transition-none"
            />
          </div>
        </SwiperSlide>)}
      </Swiper>
      <div className="absolute bottom-3 right-3 z-[2] flex items-center gap-3 rounded-full border border-black/[0.08] bg-white/[0.92] px-2.5 py-1.5 backdrop-blur-[10px] sm:bottom-4 sm:right-4">
        <motion.button
          type="button"
          className="grid size-9 place-items-center rounded-full text-[#1a1a1a] transition-colors hover:bg-black/5 disabled:cursor-default disabled:opacity-35 motion-reduce:transition-none"
          aria-label="Previous product image"
          disabled={activeIndex === 0}
          onClick={() => swiperRef.current?.slidePrev()}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        ><ArrowLeft size={18} aria-hidden="true" /></motion.button>
        <span className="min-w-10 text-center text-xs tabular-nums text-[#555]" aria-live="polite">{activeIndex + 1} / {images.length}</span>
        <motion.button
          type="button"
          className="grid size-9 place-items-center rounded-full text-[#1a1a1a] transition-colors hover:bg-black/5 disabled:cursor-default disabled:opacity-35 motion-reduce:transition-none"
          aria-label="Next product image"
          disabled={activeIndex === images.length - 1}
          onClick={() => swiperRef.current?.slideNext()}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        ><ArrowRight size={18} aria-hidden="true" /></motion.button>
      </div>
    </div>

    <div className="mt-4 flex gap-3 overflow-x-auto pb-1" role="group" aria-label={`${name} image selection`}>
      {images.map((image, index) => <motion.button
        type="button"
        className={`relative aspect-square w-[4.5rem] flex-none overflow-hidden border bg-[#f6f3ed] transition-[border-color,opacity] ${activeIndex === index ? 'border-[#b87333] opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
        aria-label={`Show ${name} image ${index + 1}`}
        aria-pressed={activeIndex === index}
        key={image}
        onClick={() => swiperRef.current?.slideTo(index)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      ><Image className="object-contain mix-blend-multiply" src={image} alt="" fill sizes="90px" /></motion.button>)}
    </div>
  </div>;
}
