import React from 'react';
import CategoryTile from './CategoryTile';
import { categories } from '../../data/taxonomy';

function CategorySection() {
  return (
    <section className="py-6 sm:py-8 md:py-10 bg-[#F3F4F6]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <p className="text-xs uppercase font-semibold tracking-wide text-[#6B7280]">Shop by category</p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#333333]">Discover your next favorite</h2>
          </div>
          <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#232F3E] text-white text-sm font-semibold hover:bg-black transition-colors">
            View All
            <span aria-hidden>→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((category) => (
            <CategoryTile key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;

