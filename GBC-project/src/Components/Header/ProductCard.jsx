import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import { useCart } from '../../Context/CartContext';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

function ProductCard({ product, disableNavigation = false }) {
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  // Render image with or without link based on disableNavigation prop
  const ImageWrapper = ({ children }) => {
    if (disableNavigation) {
      return <div className="block">{children}</div>;
    }
    return <Link to={`/productdetail/${product.id || '1'}`} className="block">{children}</Link>;
  };

  // Render title with or without link based on disableNavigation prop
  const TitleWrapper = ({ children }) => {
    if (disableNavigation) {
      return <div className="block">{children}</div>;
    }
    return <Link to={`/productdetail/${product.id || '1'}`} className="block">{children}</Link>;
  };

  return (
    <div className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
      <ImageWrapper>
        <div className="relative h-48 sm:h-56 bg-[#F3F4F6] overflow-hidden">
          <img
            src={imageError ? FALLBACK_IMAGE : (product.image || product.images?.[0] || FALLBACK_IMAGE)}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={handleImageError}
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#E63946] text-white text-xs font-semibold px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
        </div>
      </ImageWrapper>
      <div className="p-3 sm:p-4 flex flex-col gap-2">
        <TitleWrapper>
          <h3 className={`text-sm sm:text-base font-semibold text-[#333333] line-clamp-2 ${disableNavigation ? '' : 'hover:text-blue-600 transition-colors'}`}>{product.title}</h3>
        </TitleWrapper>
        <div className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-bold text-[#E63946]">
            ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
          </span>
          {product.compareAt && (
            <span className="text-xs text-[#6B7280] line-through">
              ${product.compareAt?.toFixed ? product.compareAt.toFixed(2) : product.compareAt}
            </span>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-0">
          {product.rating && (
            <div className="flex-shrink-0 order-2 sm:order-1">
              <Rating name="product-rating" value={product.rating} precision={0.5} size="small" readOnly />
            </div>
          )}
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#F39C12] text-white hover:bg-[#d68910] active:bg-[#c77a0e] transition-colors min-h-[40px] sm:min-h-0 touch-manipulation order-1 sm:order-2"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

