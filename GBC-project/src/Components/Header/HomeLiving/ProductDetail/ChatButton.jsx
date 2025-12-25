import React, { useState } from 'react';
import { FaComment, FaShoppingCart, FaBolt, FaGavel } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../../Context/CartContext';
import BidModal from '../../BidModal';

function ChatButton({ sellerId, productId, product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);

  const topCategoryFromId = (id) => {
    if (!id) return '';
    if (id.startsWith('el-')) return 'Electronics';
    if (id.startsWith('hl-')) return 'Home & Living';
    if (id.startsWith('bc-')) return 'Beauty & Care';
    if (id.startsWith('so-')) return 'Sports & Outdoors';
    if (id.startsWith('gr-')) return 'Groceries';
    if (id.startsWith('fa-')) return 'Fashion';
    return '';
  };

  const handleChat = () => {
    // Navigate to messaging page with seller and product context
    navigate(`/messaging?seller=${sellerId}&product=${productId}`);
  };

  const handleBuyNow = () => {
    // Buy Now functionality - placeholder for future implementation
    console.log('Buy Now clicked for product:', productId);
    // TODO: Implement buy now logic
  };

  const handleAddToCart = () => {
    // Add to cart functionality
    if (product) {
      addToCart(product);
      setShowAddedMessage(true);
      setTimeout(() => {
        setShowAddedMessage(false);
      }, 2000);
    }
  };

  const handleSubmitBid = () => {
    setShowBidModal(true);
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-lg">
        {showAddedMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium text-center">
            ✓ Added to cart successfully!
          </div>
        )}
        <div className="space-y-3">
          {/* Buy Now Button */}
          <button
            onClick={handleBuyNow}
            className="w-full bg-gradient-to-r from-[#F39C12] to-[#d68910] hover:from-[#d68910] hover:to-[#c77a0f] text-white font-bold py-3.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2.5 text-base shadow-lg hover:shadow-xl active:scale-[0.97] transform"
          >
            <FaBolt className="w-5 h-5" />
            <span>Buy Now</span>
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-[#3FA9F5] to-[#2d8dd8] hover:from-[#2d8dd8] hover:to-[#257cc5] text-white font-bold py-3.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2.5 text-base shadow-lg hover:shadow-xl active:scale-[0.97] transform"
          >
            <FaShoppingCart className="w-5 h-5" />
            <span>Add to Cart</span>
          </button>

          {/* Submit Bid Button */}
          <button
            onClick={handleSubmitBid}
            className="w-full bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-bold py-3.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2.5 text-base shadow-lg hover:shadow-xl active:scale-[0.97] transform"
          >
            <FaGavel className="w-5 h-5" />
            <span>Submit Bid</span>
          </button>

          {/* Chat with Seller Button */}
          <button
            onClick={handleChat}
            className="w-full bg-white border-2 border-[#E5E7EB] hover:border-[#F39C12] text-[#333333] hover:text-[#F39C12] font-semibold py-3.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2.5 text-base hover:bg-[#FFFBF5] active:scale-[0.97] transform"
          >
            <FaComment className="w-5 h-5" />
            <span>Chat with Seller</span>
          </button>
        </div>
      </div>

      {showBidModal && (
        <BidModal
          product={{ ...product, topCategory: product?.topCategory || topCategoryFromId(productId) }}
          seller={{ id: sellerId }}
          onClose={() => setShowBidModal(false)}
        />
      )}
    </>
  );
}

export default ChatButton;

