import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { electronicsSubcategories, pakistanLocations } from '../../../data/electronics';

function ElectronicsSidebar({ filters, onFilterChange, onClose, isMobile }) {
  const [openSections, setOpenSections] = useState({
    categories: true,
    location: true,
    price: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategoryChange = (categoryId) => {
    onFilterChange({
      ...filters,
      category: filters.category === categoryId ? null : categoryId,
    });
  };

  const handleProvinceChange = (provinceId) => {
    onFilterChange({
      ...filters,
      province: filters.province === provinceId ? null : provinceId,
      city: null,
    });
  };

  const handleCityChange = (city) => {
    onFilterChange({
      ...filters,
      city: filters.city === city ? null : city,
    });
  };

  const handlePriceChange = (type, value) => {
    onFilterChange({
      ...filters,
      priceRange: {
        ...filters.priceRange,
        [type]: value,
      },
    });
  };

  const selectedProvince = pakistanLocations.provinces.find((p) => p.id === filters.province);

  return (
    <div
      className={`${
        isMobile ? 'fixed inset-0 z-50 bg-black bg-opacity-50' : ''
      } ${isMobile ? '' : 'sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto'}`}
    >
      <div
        className={`bg-white rounded-xl shadow-sm border border-[#E5E7EB] ${
          isMobile ? 'h-full w-80 max-w-[90vw] ml-auto' : 'w-full'
        }`}
      >
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
            <h2 className="text-lg font-bold text-[#333333]">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors"
            >
              <FaTimes className="w-6 h-6 text-[#6B7280]" />
            </button>
          </div>
        )}

        <div className="p-4 space-y-4">
          {/* Categories */}
          <div className="border-b border-[#E5E7EB] pb-4">
            <button
              onClick={() => toggleSection('categories')}
              className="w-full flex items-center justify-between mb-3"
            >
              <h3 className="text-base font-semibold text-[#333333]">Categories</h3>
              {openSections.categories ? (
                <FaChevronUp className="w-5 h-5 text-[#6B7280]" />
              ) : (
                <FaChevronDown className="w-5 h-5 text-[#6B7280]" />
              )}
            </button>
            {openSections.categories && (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {electronicsSubcategories.map((subcat) => (
                  <div
                    key={subcat.id}
                    className="flex items-center justify-between p-2 hover:bg-[#F3F4F6] rounded-lg group"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="checkbox"
                        checked={filters.category === subcat.id}
                        onChange={() => handleCategoryChange(subcat.id)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4 text-[#F39C12] border-[#E5E7EB] rounded focus:ring-[#F39C12] cursor-pointer"
                      />
                      <Link
                        to={`/electronics/${subcat.id}`}
                        className="text-sm text-[#333333] hover:text-[#3FA9F5] transition-colors flex-1 cursor-pointer"
                        onClick={(e) => {
                          // Allow navigation even if checkbox is clicked
                          e.stopPropagation();
                        }}
                      >
                        {subcat.name}
                      </Link>
                    </div>
                    <Link
                      to={`/electronics/${subcat.id}`}
                      className="text-xs text-[#6B7280] hover:text-[#3FA9F5] transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ({subcat.count})
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Location */}
          <div className="border-b border-[#E5E7EB] pb-4">
            <button
              onClick={() => toggleSection('location')}
              className="w-full flex items-center justify-between mb-3"
            >
              <h3 className="text-base font-semibold text-[#333333]">Location</h3>
              {openSections.location ? (
                <FaChevronUp className="w-5 h-5 text-[#6B7280]" />
              ) : (
                <FaChevronDown className="w-5 h-5 text-[#6B7280]" />
              )}
            </button>
            {openSections.location && (
              <div className="space-y-3">
                <select
                  value={filters.province || ''}
                  onChange={(e) => handleProvinceChange(e.target.value || null)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#F39C12]"
                >
                  <option value="">Select Province</option>
                  {pakistanLocations.provinces.map((province) => (
                    <option key={province.id} value={province.id}>
                      {province.name}
                    </option>
                  ))}
                </select>
                {selectedProvince && (
                  <select
                    value={filters.city || ''}
                    onChange={(e) => handleCityChange(e.target.value || null)}
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#F39C12]"
                  >
                    <option value="">Select City</option>
                    {selectedProvince.cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="border-b border-[#E5E7EB] pb-4">
            <button
              onClick={() => toggleSection('price')}
              className="w-full flex items-center justify-between mb-3"
            >
              <h3 className="text-base font-semibold text-[#333333]">Price Range</h3>
              {openSections.price ? (
                <FaChevronUp className="w-5 h-5 text-[#6B7280]" />
              ) : (
                <FaChevronDown className="w-5 h-5 text-[#6B7280]" />
              )}
            </button>
            {openSections.price && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange.min || ''}
                    onChange={(e) => handlePriceChange('min', e.target.value ? parseInt(e.target.value) : null)}
                    className="flex-1 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#F39C12]"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange.max || ''}
                    onChange={(e) => handlePriceChange('max', e.target.value ? parseInt(e.target.value) : null)}
                    className="flex-1 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#F39C12]"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  value={filters.priceRange.max || 500000}
                  onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ElectronicsSidebar;

