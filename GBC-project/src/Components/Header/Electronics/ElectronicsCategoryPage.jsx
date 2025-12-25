import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaTh, FaList, FaFilter, FaArrowLeft } from 'react-icons/fa';
import ElectronicsCategoryTile from './ElectronicsCategoryTile';
import ElectronicsProductCard from './ElectronicsProductCard';
import ElectronicsSidebar from './ElectronicsSidebar';
import {
  electronicsCategories,
  electronicsProducts,
  sortOptions,
} from '../../../data/electronics';

function ElectronicsCategoryPage() {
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

  // Update category filter when slug changes
  useEffect(() => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      category: slug || null,
    }));
  }, [slug]);

  // Find the category
  const category = electronicsCategories.find((cat) => cat.slug === slug);

  // Filter products based on current filters and category
  const filteredProducts = useMemo(() => {
    let filtered = [...electronicsProducts];

    // Category filter - always filter by the selected category
    if (slug) {
      filtered = filtered.filter((p) => p.category === slug);
    }

    // Location filter
    if (filters.city) {
      filtered = filtered.filter((p) => p.location.includes(filters.city));
    } else if (filters.province) {
      const provinceName = filters.province
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      filtered = filtered.filter((p) => p.location.includes(provinceName));
    }

    // Price range filter
    if (filters.priceRange.min !== null) {
      filtered = filtered.filter((p) => p.price >= filters.priceRange.min);
    }
    if (filters.priceRange.max !== null) {
      filtered = filtered.filter((p) => p.price <= filters.priceRange.max);
    }

    // Condition filter
    if (filters.condition) {
      filtered = filtered.filter((p) => p.condition === filters.condition);
    }

    // Sort products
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
        // Most relevant (featured first, then by rating)
        filtered.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
    }

    return filtered;
  }, [filters, sortBy, slug]);

  // If category not found
  if (!category) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center py-12">
        <div className="text-center max-w-md mx-auto px-4">
          <h2 className="text-2xl font-semibold text-[#333333] mb-4">Category Not Found</h2>
          <p className="text-[#6B7280] mb-6">The category you're looking for doesn't exist.</p>
          <Link
            to="/electronics"
            className="inline-block bg-[#F39C12] hover:bg-[#d68910] text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Back to Electronics
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      {/* Category Navigation Tiles */}
      <section className="bg-white border-b border-[#E5E7EB] py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link
              to="/electronics"
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#3FA9F5] transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Electronics</span>
            </Link>
          </div>
          <h2 className="text-xl font-bold text-[#333333] mb-4">Browse Electronics</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {electronicsCategories.map((cat) => (
              <ElectronicsCategoryTile key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Header */}
      <div className="bg-white border-b border-[#E5E7EB] py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-[#333333]">{category.name}</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Showing {filteredProducts.length} products in {category.name}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Hidden on mobile, shown via drawer */}
          <div className="hidden lg:block lg:w-1/4">
            <ElectronicsSidebar
              filters={filters}
              onFilterChange={setFilters}
              isMobile={false}
            />
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden fixed bottom-6 right-6 z-40 bg-[#F39C12] text-white p-4 rounded-full shadow-lg hover:bg-[#d68910] transition-colors"
          >
            <FaFilter className="w-6 h-6" />
          </button>

          {/* Mobile Sidebar Drawer */}
          {showMobileFilters && (
            <ElectronicsSidebar
              filters={filters}
              onFilterChange={setFilters}
              onClose={() => setShowMobileFilters(false)}
              isMobile={true}
            />
          )}

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-4 mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4">
                {/* Right Side */}
                <div className="flex items-center gap-3 flex-wrap">
                  {/* Sort Dropdown */}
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

                  {/* View Switcher */}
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

            {/* Products Grid/List */}
            <div className="mb-4">
              <p className="text-sm text-[#6B7280] mb-4">
                Showing {filteredProducts.length} products
              </p>
              {view === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                    <ElectronicsProductCard key={product.id} product={product} view="grid" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <ElectronicsProductCard key={product.id} product={product} view="list" />
                  ))}
                </div>
              )}
            </div>

            {/* Empty State */}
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

export default ElectronicsCategoryPage;

