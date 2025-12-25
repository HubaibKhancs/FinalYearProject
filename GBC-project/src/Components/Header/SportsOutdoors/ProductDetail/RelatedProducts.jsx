import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { FALLBACK_IMAGE } from '../../../../data/sportsOutdoors';

function RelatedProducts({ products }) {
  const formatPrice = (price) => {
    if (!price) return '';
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <h2 className="text-base sm:text-lg font-bold text-[#333333] mb-4">Related Products</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/productdetail/${product.id}`}
            className="group bg-white rounded-lg border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
          >
            {/* Product Image */}
            <div className="relative w-full h-36 sm:h-40 bg-[#F3F4F6] overflow-hidden">
              <img
                src={product.image || FALLBACK_IMAGE}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = FALLBACK_IMAGE;
                }}
              />
              {product.featured && (
                <span className="absolute top-1.5 left-1.5 bg-[#F39C12] text-white text-xs font-semibold px-1.5 py-0.5 rounded">
                  Featured
                </span>
              )}
            </div>

            {/* Product Info */}
            <div className="p-3 flex-1 flex flex-col">
              <h3 className="text-xs sm:text-sm font-semibold text-[#333333] mb-1.5 line-clamp-2 min-h-[2.5rem] group-hover:text-[#3FA9F5] transition-colors">
                {product.title}
              </h3>

              {/* Price */}
              <p className="text-base sm:text-lg font-bold text-[#E63946] mb-1.5">
                {formatPrice(product.price)}
              </p>

              {/* Location */}
              <div className="flex items-center gap-1 text-xs text-[#6B7280] mb-2">
                <FaMapMarkerAlt className="w-2.5 h-2.5 flex-shrink-0" />
                <span className="line-clamp-1 truncate">{product.location}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-auto">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-2.5 h-2.5 ${
                        i < Math.floor(product.rating || 0)
                          ? 'text-[#F39C12] fill-current'
                          : 'text-[#E5E7EB]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#6B7280]">
                  {product.rating?.toFixed(1) || '0.0'}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedProducts;

