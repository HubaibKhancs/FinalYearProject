import React from 'react';
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { FALLBACK_IMAGE } from '../../../../data/sportsOutdoors';

function ProductInfo({ product, categoryName }) {
  const formatPrice = (price) => {
    if (!price) return '';
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="w-full">
      {/* Category Badge */}
      <div className="mb-3">
        <span className="inline-block px-3 py-1.5 bg-gradient-to-r from-[#3FA9F5]/15 to-[#3FA9F5]/10 text-[#3FA9F5] text-sm font-bold rounded-full border border-[#3FA9F5]/20">
          {categoryName}
        </span>
      </div>

      {/* Product Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-4 leading-tight">
        {product.title}
      </h1>

      {/* Rating and Reviews */}
      <div className="flex items-center flex-wrap gap-2 mb-3">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(product.rating || 0)
                  ? 'text-[#F39C12] fill-current'
                  : 'text-[#E5E7EB]'
              }`}
            />
          ))}
        </div>
        <span className="text-[#6B7280] text-xs sm:text-sm">
          {product.rating?.toFixed(1) || '0.0'} ({product.reviews || 0})
        </span>
        {product.featured && (
          <span className="px-1.5 py-0.5 bg-[#F39C12] text-white text-xs font-semibold rounded">
            Featured
          </span>
        )}
      </div>

      {/* Price */}
      <div className="mb-5 pb-5 border-b-2 border-[#E5E7EB]">
        <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#E63946] mb-3">
          {formatPrice(product.price)}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700">
            {product.condition}
          </span>
          <span className="text-sm text-[#6B7280] font-medium">Posted {formatDate(product.postedDate)}</span>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-3 mb-5 p-4 bg-gradient-to-r from-[#F39C12]/10 to-[#F39C12]/5 border border-[#F39C12]/20 rounded-xl">
        <div className="p-2 bg-[#F39C12]/20 rounded-lg">
          <FaMapMarkerAlt className="w-5 h-5 text-[#F39C12] flex-shrink-0" />
        </div>
        <div>
          <p className="text-[#1a1a1a] font-bold text-base">{product.city || 'N/A'}</p>
          <p className="text-[#6B7280] text-sm font-medium">{product.province || product.location}</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#1a1a1a] mb-3">Description</h2>
        <div className="prose max-w-none">
          <p className="text-[#4B5563] text-base leading-7 whitespace-pre-line line-clamp-6">
            {product.fullDescription || product.description}
          </p>
        </div>
      </div>

      {/* Key Details */}
      <div className="border-t-2 border-[#E5E7EB] pt-5">
        <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Key Details</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex justify-between py-2.5 px-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
            <span className="text-[#6B7280] text-sm font-medium">Condition</span>
            <span className="text-[#1a1a1a] font-bold text-sm">{product.condition}</span>
          </div>
          <div className="flex justify-between py-2.5 px-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
            <span className="text-[#6B7280] text-sm font-medium">Category</span>
            <span className="text-[#1a1a1a] font-bold text-sm">{categoryName}</span>
          </div>
          <div className="flex justify-between py-2.5 px-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
            <span className="text-[#6B7280] text-sm font-medium">Location</span>
            <span className="text-[#1a1a1a] font-bold text-sm truncate ml-2">{product.location}</span>
          </div>
          <div className="flex justify-between py-2.5 px-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
            <span className="text-[#6B7280] text-sm font-medium">Rating</span>
            <span className="text-[#1a1a1a] font-bold text-sm">{product.rating?.toFixed(1) || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductInfo;

