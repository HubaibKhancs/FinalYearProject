import React from 'react';
import ProductCard from './ProductCard';

function ProductGridSection({ title, subtitle, products, disableNavigation = false }) {
  return (
    <section className="py-6 sm:py-8 md:py-10 bg-[#F3F4F6]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <p className="text-xs uppercase font-semibold tracking-wide text-[#6B7280]">{subtitle}</p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#333333]">{title}</h2>
          </div>
          <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#3FA9F5] border border-[#E5E7EB] font-semibold hover:shadow-md transition-all">
            View All
            <span aria-hidden>→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} disableNavigation={disableNavigation} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGridSection;

