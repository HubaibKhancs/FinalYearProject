import React, { useState } from 'react';
import { useCart } from '../../Context/CartContext';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

function CartItemImage({ src, alt }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <img 
      src={imageError ? FALLBACK_IMAGE : (src || FALLBACK_IMAGE)} 
      alt={alt} 
      className="w-24 h-24 rounded-lg object-cover" 
      onError={handleImageError}
    />
  );
}

function CartPage() {
  const { items, increment, decrement, remove, clear } = useCart();

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-[#333333] mb-2">Your cart is empty</h1>
        <p className="text-[#6B7280]">Browse products and add items to your cart.</p>
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#333333]">Cart</h1>
          <button
            onClick={clear}
            className="px-4 py-2 rounded-full bg-[#F3F4F6] text-[#333333] border border-[#E5E7EB] hover:bg-white transition-colors"
          >
            Clear cart
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-4 bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm"
              >
                <CartItemImage src={item.image} alt={item.title} />
                <div className="flex-1 self-start space-y-1">
                  <h3 className="text-base font-semibold text-[#333333]">{item.title}</h3>
                  <p className="text-sm text-[#6B7280]">${item.price?.toFixed ? item.price.toFixed(2) : item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decrement(item.id)}
                      className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#333333] hover:bg-white border border-[#E5E7EB]"
                    >
                      –
                    </button>
                    <span className="text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#333333] hover:bg-white border border-[#E5E7EB]"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-lg font-bold text-[#333333]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => remove(item.id)}
                    className="text-sm text-[#E63946] font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#333333]">Order summary</h3>
            <div className="flex items-center justify-between text-sm text-[#6B7280]">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-[#6B7280]">
              <span>Shipping</span>
              <span className="text-[#3FA9F5]">Calculated at checkout</span>
            </div>
            <div className="border-t border-[#E5E7EB] pt-3 flex items-center justify-between text-base font-bold text-[#333333]">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="w-full mt-3 inline-flex items-center justify-center px-4 py-3 rounded-full bg-[#F39C12] text-[#232F3E] font-semibold hover:bg-[#d68910] transition-colors">
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;

