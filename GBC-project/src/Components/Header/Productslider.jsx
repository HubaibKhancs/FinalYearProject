import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import Productitem from './Productitem';

function Productslider({ item = 4, products = [] }) {
  const items = products.length
    ? products
    : Array.from({ length: 7 }).map((_, idx) => ({
        ...Productslider.demoProduct,
        id: `demo-${idx}`,
      }));

  return (
    <div className="productsiler py-3">
      <Swiper slidesPerView={item} spaceBetween={25} navigation modules={[Navigation]} className="mySwiper">
        {items.map((product) => (
          <SwiperSlide key={product.id}>
            <Productitem product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

Productslider.demoProduct = {
  id: 'demo',
  title: 'Everyday Shirt',
  description: 'Soft cotton, regular fit, breathable.',
  price: 48,
  compareAt: 64,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=60',
  rating: 4,
};

export default Productslider;
