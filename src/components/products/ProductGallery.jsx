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
  return <div className="product-gallery" data-reveal>
    <div className="product-gallery-main">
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
          <div className="product-gallery-image">
            <Image
              src={image}
              alt={`${name} fragrance, view ${index + 1}`}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              priority={index === 0}
            />
          </div>
        </SwiperSlide>)}
      </Swiper>
      <div className="product-gallery-controls">
        <motion.button
          type="button"
          className="gallery-control"
          aria-label="Previous product image"
          disabled={activeIndex === 0}
          onClick={() => swiperRef.current?.slidePrev()}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        ><ArrowLeft size={18} aria-hidden="true" /></motion.button>
        <span className="gallery-count" aria-live="polite">{activeIndex + 1} / {images.length}</span>
        <motion.button
          type="button"
          className="gallery-control"
          aria-label="Next product image"
          disabled={activeIndex === images.length - 1}
          onClick={() => swiperRef.current?.slideNext()}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        ><ArrowRight size={18} aria-hidden="true" /></motion.button>
      </div>
    </div>

    <div className="product-gallery-thumbnails" role="group" aria-label={`${name} image selection`}>
      {images.map((image, index) => <motion.button
        type="button"
        className={`gallery-thumbnail${activeIndex === index ? ' is-active' : ''}`}
        aria-label={`Show ${name} image ${index + 1}`}
        aria-pressed={activeIndex === index}
        key={image}
        onClick={() => swiperRef.current?.slideTo(index)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      ><Image src={image} alt="" fill sizes="90px" /></motion.button>)}
    </div>
  </div>;
}
