import React from 'react';
import CategorySection from './CategorySection';
import FlashSale from './FlashSale';
import ProductGridSection from './ProductGridSection';
import MiniBanners from './MiniBanners';
import Footer from './Footer';
import { featuredProducts, newArrivals, recommendedProducts } from '../../data/taxonomy';

function Slider() {
  return (
    <>
      <CategorySection />
      <FlashSale />
      <MiniBanners />
      <ProductGridSection title="Featured Picks" subtitle="Curated for you" products={featuredProducts} disableNavigation={true} />
      <ProductGridSection title="New Arrivals" subtitle="Fresh drops" products={newArrivals} disableNavigation={true} />
      <ProductGridSection title="Recommended" subtitle="You might like" products={recommendedProducts} />
      <Footer />
    </>
  );
}

export default Slider;