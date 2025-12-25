import React, { useState } from 'react';
import Rating from '@mui/material/Rating';
import { Link } from 'react-router-dom';
import { useCart } from '../../Context/CartContext';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

const fallbackProduct = {
  id: 'demo-product',
  title: 'Minimalist Cotton Shirt',
  description: 'Soft-touch cotton with modern fit.',
  price: 60,
  compareAt: 77,
  image: 'https://5.imimg.com/data5/SELLER/Default/2022/9/NT/RY/VA/142262681/photoshoot-with-indian-model-500x500.jpg',
  rating: 4,
};

function Productitem({ product = fallbackProduct }) {
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const price = product.price;
  const compareAt = product.compareAt;

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="productitem rounded-xl overflow-hidden bg-white border border-[#E5E7EB] shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <Link to={`/productdetail/${product.id || '1'}`} className="group">
        <div className="imgWrapper w-full h-[180px] sm:h-[200px] md:h-[220px] lg:h-[240px] overflow-hidden bg-[#F3F4F6]">
          <img
            src={imageError ? FALLBACK_IMAGE : (product.image || FALLBACK_IMAGE)}
            className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
            alt={product.title}
            onError={handleImageError}
          />
        </div>
      </Link>

      <div className="info p-4 bg-white flex-1 flex flex-col gap-2">
        <h6 className="text-xs sm:text-sm font-semibold text-[#333333] line-clamp-1">{product.title}</h6>
        <p className="text-xs text-[#6B7280] line-clamp-2">{product.description || 'Premium quality product'}</p>

        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-base font-semibold text-[#E63946]">
            ${price?.toFixed ? price.toFixed(2) : price}
          </span>
          {compareAt && (
            <span className="text-xs text-[#6B7280] line-through">
              ${compareAt?.toFixed ? compareAt.toFixed(2) : compareAt}
            </span>
          )}
        </div>

        {product.rating && <Rating name="size-small" defaultValue={product.rating} value={product.rating} precision={0.5} size="small" readOnly />}

        <div className="mt-auto flex items-center justify-between">
          <Link
            to={`/productdetail/${product.id || '1'}`}
            className="text-xs font-semibold text-[#3FA9F5] hover:underline"
          >
            View details
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="px-3 py-2 rounded-full bg-[#F39C12] text-[#232F3E] text-xs font-semibold hover:bg-[#d68910] transition-colors"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Productitem;
