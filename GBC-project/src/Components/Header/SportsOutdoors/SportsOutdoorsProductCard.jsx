import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { useCart } from '../../../Context/CartContext';
import { FALLBACK_IMAGE } from '../../../data/sportsOutdoors';

function SportsOutdoorsProductCard({ product, view = 'grid' }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    navigate('/cart');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (view === 'list') {
    return (
      <Link
        to={`/productdetail/${product.id}`}
        className="flex flex-col sm:flex-row gap-4 bg-white border border-[#E5E7EB] rounded-xl p-4 hover:shadow-lg transition-all duration-200"
      >
        <div className="relative w-full sm:w-64 h-48 sm:h-48 rounded-lg overflow-hidden bg-[#F3F4F6] flex-shrink-0">
          <img
            src={imageError ? FALLBACK_IMAGE : (product.image || FALLBACK_IMAGE)}
            alt={product.title}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-[#F39C12] text-white text-xs font-semibold px-2 py-1 rounded">
              Featured
            </span>
          )}
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-[#F3F4F6] transition-colors"
          >
            {isWishlisted ? (
              <FaHeart className="w-5 h-5 text-[#E63946]" />
            ) : (
              <FaRegHeart className="w-5 h-5 text-[#6B7280]" />
            )}
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-2 line-clamp-2">{product.title}</h3>
            <p className="text-sm text-[#6B7280] mb-3 line-clamp-2">{product.description}</p>
            <div className="flex items-center gap-2 mb-2">
              <FaMapMarkerAlt className="w-4 h-4 text-[#6B7280]" />
              <span className="text-sm text-[#6B7280]">{product.location}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'text-[#F39C12] fill-current' : 'text-[#E5E7EB]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-[#6B7280]">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-[#E63946]">{formatPrice(product.price)}</p>
              <span className="text-xs text-[#6B7280]">{product.condition}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="px-4 py-2 bg-[#F39C12] text-white rounded-lg font-semibold hover:bg-[#d68910] transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="px-4 py-2 bg-[#3FA9F5] text-white rounded-lg font-semibold hover:bg-[#2d8dd8] transition-colors"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/productdetail/${product.id}`}
      className="group relative flex flex-col bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200"
    >
      <div className="relative w-full h-48 bg-[#F3F4F6] overflow-hidden">
        <img
          src={imageError ? FALLBACK_IMAGE : (product.image || FALLBACK_IMAGE)}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={handleImageError}
        />
        {product.featured && (
          <span className="absolute top-2 left-2 bg-[#F39C12] text-white text-xs font-semibold px-2 py-1 rounded">
            Featured
          </span>
        )}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-[#F3F4F6] transition-colors z-10"
        >
          {isWishlisted ? (
            <FaHeart className="w-5 h-5 text-[#E63946]" />
          ) : (
            <FaRegHeart className="w-5 h-5 text-[#6B7280]" />
          )}
        </button>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-[#333333] line-clamp-2 min-h-[2.5rem]">{product.title}</h3>
        <p className="text-lg font-bold text-[#E63946]">{formatPrice(product.price)}</p>
        <p className="text-xs text-[#6B7280] line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-1 text-xs text-[#6B7280]">
          <FaMapMarkerAlt className="w-3 h-3" />
          <span className="line-clamp-1">{product.location}</span>
        </div>
        <div className="flex items-center gap-2 mt-auto">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? 'text-[#F39C12] fill-current' : 'text-[#E5E7EB]'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#6B7280]">
            {product.rating} ({product.reviews})
          </span>
        </div>
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 px-3 py-2 bg-[#F39C12] text-white text-sm font-semibold rounded-lg hover:bg-[#d68910] transition-colors"
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 px-3 py-2 bg-[#3FA9F5] text-white text-sm font-semibold rounded-lg hover:bg-[#2d8dd8] transition-colors"
          >
            Buy Now
          </button>
        </div>
      </div>
    </Link>
  );
}

export default SportsOutdoorsProductCard;

