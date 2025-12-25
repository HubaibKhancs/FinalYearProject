import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

const slides = [
  {
    id: 1,
    title: 'Scale your business with GBC',
    desc: 'Discover verified suppliers, smart logistics, and secure payments.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 2,
    title: 'Flash deals across categories',
    desc: 'Grab limited-time offers before the timer hits zero.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 3,
    title: 'Trusted buyers & sellers',
    desc: 'Built-in verification and dispute assistance keep trades safe.',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
  },
];

function SlideImage({ src, alt }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <img 
      src={imageError ? FALLBACK_IMAGE : (src || FALLBACK_IMAGE)} 
      alt={alt} 
      className="w-full h-full object-cover" 
      onError={handleImageError}
    />
  );
}

function Homeslider() {
  return (
    <section className="bg-[#F3F4F6]">
      <div className="container mx-auto px-4 pt-4 sm:pt-6">
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5E7EB] bg-white">
          <Swiper
            loop
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            modules={[Navigation, Pagination, Autoplay]}
            className="h-[280px] sm:h-[360px] lg:h-[420px]"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full h-full">
                  <SlideImage src={slide.image} alt={slide.title} />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#232F3E] via-[#232F3E]/70 to-transparent" />
                  <div className="absolute inset-0 flex items-center">
                    <div className="px-6 sm:px-10 lg:px-14 text-white max-w-xl space-y-3 sm:space-y-4">
                      <p className="text-xs sm:text-sm uppercase font-semibold tracking-widest text-[#F39C12]">
                        GBC Marketplace
                      </p>
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight drop-shadow">
                        {slide.title}
                      </h1>
                      <p className="text-sm sm:text-base text-gray-100 max-w-xl">{slide.desc}</p>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#F39C12] text-[#232F3E] font-semibold hover:bg-[#d68910] transition-colors cursor-default"
                        >
                          Shop now
                        </button>
                        <Link
                          to="/register"
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-[#232F3E] transition-colors"
                        >
                          Join as seller
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Homeslider;
