import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaTh, FaList, FaFilter, FaArrowLeft } from 'react-icons/fa';
import SportsOutdoorsCategoryTile from './SportsOutdoorsCategoryTile';
import SportsOutdoorsProductCard from './SportsOutdoorsProductCard';
import SportsOutdoorsSidebar from './SportsOutdoorsSidebar';
import {
  sportsOutdoorsCategories,
  sportsOutdoorsProducts,
  sortOptions,
} from '../../../data/sportsOutdoors';

function SportsOutdoorsCategoryPage() {
  const { slug } = useParams();
  const [view, setView] = useState('grid');
  const [sortBy, setSortBy] = useState('most-relevant');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: slug || null,
    province: null,
    city: null,
    priceRange: { min: null, max: null },
    condition: null,
  });

  useEffect(() => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      category: slug || null,
    }));
  }, [slug]);

  const category = sportsOutdoorsCategories.find((cat) => cat.slug === slug);

  const filteredProducts = useMemo(() => {
    let filtered = [...sportsOutdoorsProducts];

    if (slug) {
      filtered = filtered.filter((p) => p.category === slug);
    }

    if (filters.city) {
      filtered = filtered.filter((p) => p.location.includes(filters.city));
    } else if (filters.province) {
      const provinceName = filters.province
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      filtered = filtered.filter((p) => p.location.includes(provinceName));
    }

    if (filters.priceRange.min !== null) {
      filtered = filtered.filter((p) => p.price >= filters.priceRange.min);
    }
    if (filters.priceRange.max !== null) {
      filtered = filtered.filter((p) => p.price <= filters.priceRange.max);
    }

    if (filters.condition) {
      filtered = filtered.filter((p) => p.condition === filters.condition);
    }

    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'oldest':
        filtered.sort((a, b) => a.id.localeCompare(b.id));
        break;
      case 'lowest-price':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'highest-price':
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        filtered.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
    }

    return filtered;
  }, [filters, sortBy, slug]);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center py-12">
        <div className="text-center max-w-md mx-auto px-4">
          <h2 className="text-2xl font-semibold text-[#333333] mb-4">Category Not Found</h2>
          <p className="text-[#6B7280] mb-6">The category you're looking for doesn't exist.</p>
          <Link
            to="/sports-outdoors"
            className="inline-block bg-[#F39C12] hover:bg-[#d68910] text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Back to Sports & Outdoors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <section className="bg-white border-b border-[#E5E7EB] py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link
              to="/sports-outdoors"
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#3FA9F5] transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Sports & Outdoors</span>
            </Link>
          </div>
          <h2 className="text-xl font-bold text-[#333333] mb-4">Browse Sports & Outdoors</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {sportsOutdoorsCategories.map((cat) => (
              <SportsOutdoorsCategoryTile key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white border-b border-[#E5E7EB] py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-[#333333]">{category.name}</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Showing {filteredProducts.length} products in {category.name}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="hidden lg:block lg:w-1/4">
            <SportsOutdoorsSidebar
              filters={filters}
              onFilterChange={setFilters}
              isMobile={false}
            />
          </div>

          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden fixed bottom-6 right-6 z-40 bg-[#F39C12] text-white p-4 rounded-full shadow-lg hover:bg-[#d68910] transition-colors"
          >
            <FaFilter className="w-6 h-6" />
          </button>

          {showMobileFilters && (
            <SportsOutdoorsSidebar
              filters={filters}
              onFilterChange={setFilters}
              onClose={() => setShowMobileFilters(false)}
              isMobile={true}
            />
          )}

          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-4 mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#F39C12]"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-1 border border-[#E5E7EB] rounded-lg p-1">
                    <button
                      onClick={() => setView('grid')}
                      className={`p-2 rounded ${
                        view === 'grid'
                          ? 'bg-[#F39C12] text-white'
                          : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                      } transition-colors`}
                    >
                      <FaTh className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setView('list')}
                      className={`p-2 rounded ${
                        view === 'list'
                          ? 'bg-[#F39C12] text-white'
                          : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                      } transition-colors`}
                    >
                      <FaList className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-[#6B7280] mb-4">
                Showing {filteredProducts.length} products
              </p>
              {view === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                    <SportsOutdoorsProductCard key={product.id} product={product} view="grid" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <SportsOutdoorsProductCard key={product.id} product={product} view="list" />
                  ))}
                </div>
              )}
            </div>

            {filteredProducts.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-12 text-center">
                <p className="text-lg text-[#6B7280] mb-2">No products found</p>
                <p className="text-sm text-[#6B7280]">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SportsOutdoorsCategoryPage;

