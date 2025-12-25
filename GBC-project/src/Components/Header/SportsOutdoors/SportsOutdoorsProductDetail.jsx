import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { 
  sportsOutdoorsProducts, 
  sportsOutdoorsCategories, 
  getSellerById,
  getRelatedProducts 
} from '../../../data/sportsOutdoors';
import ProductGallery from './ProductDetail/ProductGallery';
import ProductInfo from './ProductDetail/ProductInfo';
import SellerInfo from './ProductDetail/SellerInfo';
import RelatedProducts from './ProductDetail/RelatedProducts';
import ChatButton from './ProductDetail/ChatButton';

function SportsOutdoorsProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the product
  const product = sportsOutdoorsProducts.find(p => p.id === id);

  // If product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center py-12">
        <div className="text-center max-w-md mx-auto px-4">
          <h2 className="text-2xl font-semibold text-[#333333] mb-4">Product Not Found</h2>
          <p className="text-[#6B7280] mb-6">The product you're looking for doesn't exist or has been removed.</p>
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

  // Get category name
  const category = sportsOutdoorsCategories.find(
    c => c.id === product.category || c.slug === product.category
  ) || { name: 'Sports & Outdoors' };

  // Get seller info
  const seller = getSellerById(product.sellerId);

  // Get related products
  const relatedProducts = getRelatedProducts(product.id, product.category, 6);

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-[#E5E7EB] sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <Breadcrumbs aria-label="breadcrumb" className="flex-wrap" separator="›">
            <Link 
              to="/" 
              className="text-[#6B7280] hover:text-[#3FA9F5] text-xs sm:text-sm transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/sports-outdoors" 
              className="text-[#6B7280] hover:text-[#3FA9F5] text-xs sm:text-sm transition-colors"
            >
              Sports & Outdoors
            </Link>
            <Link 
              to={`/sports-outdoors/${product.category}`}
              className="text-[#6B7280] hover:text-[#3FA9F5] text-xs sm:text-sm transition-colors"
            >
              {category.name}
            </Link>
            <span className="text-[#333333] text-xs sm:text-sm font-medium line-clamp-1">
              {product.title}
            </span>
          </Breadcrumbs>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-6">
          {/* Left Column - Gallery with product summary below */}
          <div className="lg:col-span-7 space-y-4 lg:space-y-5">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-lg">
              <ProductGallery images={product.images || [product.image]} />
            </div>
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 sm:p-6 shadow-lg">
              <ProductInfo product={product} categoryName={category.name} />
            </div>
          </div>

          {/* Right Column - Seller Info, Chat Button */}
          <div className="lg:col-span-5 space-y-5">
            <SellerInfo seller={seller} />
            <ChatButton sellerId={product.sellerId} productId={product.id} product={product} />
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <RelatedProducts products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
}

export default SportsOutdoorsProductDetail;

