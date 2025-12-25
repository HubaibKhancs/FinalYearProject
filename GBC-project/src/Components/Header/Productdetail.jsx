import React from 'react'
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';
import Productzoom from './Productzoom';
import Rating from '@mui/material/Rating';
import { Button } from '@mui/material';
import Qunatity from './Qunatity';
import TextField from '@mui/material/TextField';
import Productslider from './Productslider';
import ElectronicsProductDetail from './Electronics/ElectronicsProductDetail';
import HomeLivingProductDetail from './HomeLiving/HomeLivingProductDetail';
import BeautyCareProductDetail from './BeautyCare/BeautyCareProductDetail';
import SportsOutdoorsProductDetail from './SportsOutdoors/SportsOutdoorsProductDetail';
import GroceriesProductDetail from './Groceries/GroceriesProductDetail';
import FashionProductDetail from './Fashion/FashionProductDetail';
import { electronicsProducts } from '../../data/electronics';
import { homeLivingProducts } from '../../data/homeLiving';
import { beautyCareProducts } from '../../data/beautyCare';
import { sportsOutdoorsProducts } from '../../data/sportsOutdoors';
import { groceriesProducts } from '../../data/groceries';
import { fashionProducts } from '../../data/fashion';
import { FaShoppingCart, FaBolt, FaGavel, FaComment } from 'react-icons/fa';
import { useCart } from '../../Context/CartContext';
import BidModal from './BidModal';

// import Rating from '@mui/material/Rating';
function Productdetail() {
    const { id } = useParams();
    
    // Check product ID prefix to determine category
    if (id) {
        // Electronics products (ID starts with 'el-')
        if (id.startsWith('el-')) {
            const electronicsProduct = electronicsProducts.find(p => p.id === id);
            if (electronicsProduct) {
                return <ElectronicsProductDetail />;
            }
        }
        
        // Home & Living products (ID starts with 'hl-')
        if (id.startsWith('hl-')) {
            const homeLivingProduct = homeLivingProducts.find(p => p.id === id);
            if (homeLivingProduct) {
                return <HomeLivingProductDetail />;
            }
        }
        
        // Beauty & Care products (ID starts with 'bc-')
        if (id.startsWith('bc-')) {
            const beautyCareProduct = beautyCareProducts.find(p => p.id === id);
            if (beautyCareProduct) {
                return <BeautyCareProductDetail />;
            }
        }
        
        // Sports & Outdoors products (ID starts with 'so-')
        if (id.startsWith('so-')) {
            const sportsOutdoorsProduct = sportsOutdoorsProducts.find(p => p.id === id);
            if (sportsOutdoorsProduct) {
                return <SportsOutdoorsProductDetail />;
            }
        }
        
        // Groceries products (ID starts with 'gr-')
        if (id.startsWith('gr-')) {
            const groceriesProduct = groceriesProducts.find(p => p.id === id);
            if (groceriesProduct) {
                return <GroceriesProductDetail />;
            }
        }
        
        // Fashion products (ID starts with 'fa-')
        if (id.startsWith('fa-')) {
            const fashionProduct = fashionProducts.find(p => p.id === id);
            if (fashionProduct) {
                return <FashionProductDetail />;
            }
        }
    }
    
    // Otherwise, render the regular Fashion product detail page
    const [productaction, setproductaction] = useState(null);
    const [active, setActive] = useState(0);
    const [showAddedMessage, setShowAddedMessage] = useState(false);
    const [showBidModal, setShowBidModal] = useState(false);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    // Create product object from the page data for cart functionality
    const product = {
      id: id || 'demo-product',
      title: 'Solyent Gray Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit.',
      price: 960, // Current price in dollars (will be converted if needed)
      oldPrice: 1177,
      image: 'https://5.imimg.com/data5/SELLER/Default/2022/9/NT/RY/VA/142262681/photoshoot-with-indian-model-500x500.jpg',
      rating: 4,
      reviews: 4,
      category: 'fashion',
      topCategory: 'Fashion',
    };

    // Handler functions for product actions
    const handleBuyNow = () => {
      // Buy Now functionality - placeholder for future implementation
      console.log('Buy Now clicked for product:', id);
      // TODO: Implement buy now logic
    };

    const handleAddToCart = () => {
      addToCart(product);
      setShowAddedMessage(true);
      setTimeout(() => {
        setShowAddedMessage(false);
      }, 2000);
    };

    const handleSubmitBid = () => {
      setShowBidModal(true);
    };

    const handleChat = () => {
      // Navigate to messaging page
      navigate(`/messaging?product=${id}`);
    };
  return (
    
    <>
     <div>
         <div className='container mx-auto px-2 sm:px-4 md:px-6 bg-white py-2 sm:py-3 mt-3 sm:mt-4 md:mt-5 mb-3 sm:mb-4'>
        <Breadcrumbs aria-label="breadcrumb" className="flex-wrap">
          <Link underline="hover" color="inherit" to="/" className='hover:text-[#ff5252] text-xs sm:text-sm'>
            Home
          </Link>
          <Link underline="hover" color="inherit" to="/fashion" className='hover:text-[#ff5252] text-xs sm:text-sm'>
            Fashion
          </Link>
          <Link underline="hover" color="inherit" className='hover:text-[#ff5252] text-xs sm:text-sm line-clamp-1'>
             Suite with Blouse piece
          </Link>
        </Breadcrumbs>
      </div>

     </div>
     <section className='bg-gradient-to-b from-gray-50 to-gray-100 py-4 sm:py-6 md:py-8'>
         <div className="container mx-auto px-2 sm:px-4 md:px-6">
           <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-10 items-start">
      <div className="productzom w-full lg:w-[40%] xl:w-[35%]">
        <div className="bg-white rounded-xl shadow-lg p-3 sm:p-4 sticky top-4">
          <Productzoom/>
        </div>
      </div>
      <div className="productcontent w-full lg:w-[60%] xl:w-[65%]">
        <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6 md:p-8">
        <h1 className='text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-gray-900 leading-tight'>Solyent Gray Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit.</h1>
        <div className='flex flex-wrap items-center gap-3 sm:gap-4 mb-4 pb-4 border-b border-gray-200'>
            <span className='text-gray-600 text-sm sm:text-base font-medium'>Brand: <span className='font-semibold text-gray-900'>Siril Goegraette</span>
            </span>
            <div className="flex items-center gap-2">
              <Rating name="size-small" defaultValue={4} size="small" readOnly />
              <span className='text-sm sm:text-base cursor-pointer text-gray-600 hover:text-[#ff5252] transition-colors font-medium'>(4 Reviews)</span>
            </div>
        </div>
         <div className='flex items-center gap-3 sm:gap-4 mb-4'>
          <span className='line-through text-gray-400 text-base sm:text-lg md:text-xl font-medium'>$1,177.00</span>
          <span className='text-[#ff5252] text-2xl sm:text-3xl md:text-4xl font-bold'>$960.00</span>
          <span className='px-2.5 py-1 bg-green-100 text-green-700 text-xs sm:text-sm font-semibold rounded-full'>18% OFF</span>
        </div>
        <p className='text-sm sm:text-base leading-relaxed text-gray-700 mb-5 sm:mb-6'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Culpa sed corrupti officiis neque, natus totam cupiditate quasi corporis id minima eius voluptas deserunt exercitationem suscipit Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus voluptates repellat placeat nobis provident consequuntur obcaecati corrupti. Expedita, corrupti rerum?.</p>
  <div className='flex flex-wrap items-center gap-3 sm:gap-4 mb-5 pb-5 border-b border-gray-200'>
    <span className='text-base sm:text-lg font-semibold text-gray-900'>Size:</span>
    <div className='flex items-center gap-2 sm:gap-3'>
        <Button onClick={()=>{setproductaction(0)}} size="small" className= {`!min-w-[45px] sm:!min-w-[50px] !text-gray-700 !border-2 !font-semibold !border-gray-300 !h-[45px] sm:!h-[50px] transition-all hover:!scale-105 ${productaction === 0 ? '!bg-[#ff5252] !text-white !border-[#ff5252] !shadow-md' : 'hover:!border-[#ff5252]' }`}>S</Button>
        <Button onClick={()=>{setproductaction(1)}} size="small" className={`!min-w-[45px] sm:!min-w-[50px] !border-2 !font-semibold !text-gray-700 !border-gray-300 !h-[45px] sm:!h-[50px] transition-all hover:!scale-105 ${productaction === 1 ? '!bg-[#ff5252] !text-white !border-[#ff5252] !shadow-md' : 'hover:!border-[#ff5252]' }`}>M</Button>
        <Button onClick={()=>{setproductaction(2)}} size="small" className={`!min-w-[45px] sm:!min-w-[50px] !border-2 !font-semibold !text-gray-700 !border-gray-300 !h-[45px] sm:!h-[50px] transition-all hover:!scale-105 ${productaction === 2 ? '!bg-[#ff5252] !text-white !border-[#ff5252] !shadow-md' : 'hover:!border-[#ff5252]' }`}>L</Button>
        <Button onClick={()=>{setproductaction(3)}} size="small" className={`!min-w-[45px] sm:!min-w-[50px] !border-2 !font-semibold !text-gray-700 !border-gray-300 !h-[45px] sm:!h-[50px] transition-all hover:!scale-105 ${productaction === 3 ? '!bg-[#ff5252] !text-white !border-[#ff5252] !shadow-md' : 'hover:!border-[#ff5252]' }`}>XL</Button>
    </div>
  </div>
   <div className='space-y-3 sm:space-y-4'>
    <div className='w-full sm:w-auto'>
    <Qunatity/>
    </div>
    {showAddedMessage && (
      <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium text-center">
        ✓ Added to cart successfully!
      </div>
    )}
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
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
        </div>
      </div>
      </div>
        </div>
        
        <div className='container mx-auto px-2 sm:px-4 md:px-6 pt-6 sm:pt-8'>
          <div className='bg-white rounded-xl shadow-lg p-1 mb-6'>
            <div className='flex flex-wrap items-center gap-2 sm:gap-4'>
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base md:text-lg font-semibold rounded-lg transition-all duration-200 ${
                  active === 0 
                    ? 'bg-[#ff5252] text-white shadow-md' 
                    : 'text-gray-600 hover:text-[#ff5252] hover:bg-gray-50'
                }`}
                onClick={()=>setActive(0)}
              >
                Description
              </button>
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base md:text-lg font-semibold rounded-lg transition-all duration-200 ${
                  active === 1 
                    ? 'bg-[#ff5252] text-white shadow-md' 
                    : 'text-gray-600 hover:text-[#ff5252] hover:bg-gray-50'
                }`}
                onClick={()=>setActive(1)}
              >
                Product Details
              </button>
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base md:text-lg font-semibold rounded-lg transition-all duration-200 ${
                  active === 2 
                    ? 'bg-[#ff5252] text-white shadow-md' 
                    : 'text-gray-600 hover:text-[#ff5252] hover:bg-gray-50'
                }`}
                onClick={()=>setActive(2)}
              >
                Reviews (4)
              </button>
            </div>
          </div>
          
          {active === 0 && (
            <div className='bg-white shadow-lg w-full py-6 sm:py-8 md:py-10 px-5 sm:px-8 md:px-10 rounded-xl'>
              <p className='text-sm sm:text-base leading-7 sm:leading-8 text-gray-700 mb-6 sm:mb-8'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus natus nobis corporis, quasi sunt laborum magnam illum error laboriosam placeat quis perspiciatis eaque? Explicabo cumque vitae quos est molestias dolore?</p>

              <div className="space-y-6 sm:space-y-8">
                <div className="border-l-4 border-[#ff5252] pl-4 sm:pl-6">
                  <h4 className='font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-3'>LightWeight Design</h4>
                  <p className='text-sm sm:text-base leading-7 sm:leading-8 text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, illum quo hic doloremque repellat similique porro quos quidem accusamus vel earum odit? Quo distinctio pariatur reprehenderit, eius quos modi fugiat. Vel accusantium commodi modi sint quos laboriosam eius distinctio error.</p>
                </div>
                <div className="border-l-4 border-[#ff5252] pl-4 sm:pl-6">
                  <h4 className='font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-3'>Free Shipping & Return</h4>
                  <p className='text-sm sm:text-base leading-7 sm:leading-8 text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, illum quo hic doloremque repellat similique porro quos quidem accusamus vel earum odit? Quo distinctio pariatur reprehenderit, eius quos modi fugiat. Vel accusantium commodi modi sint quos laboriosam eius distinctio error.</p>
                </div>
                <div className="border-l-4 border-[#ff5252] pl-4 sm:pl-6">
                  <h4 className='font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-3'>Money Back Guarantee</h4>
                  <p className='text-sm sm:text-base leading-7 sm:leading-8 text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, illum quo hic doloremque repellat similique porro quos quidem accusamus vel earum odit? Quo distinctio pariatur reprehenderit, eius quos modi fugiat. Vel accusantium commodi modi sint quos laboriosam eius distinctio error.</p>
                </div>
              </div>
            </div>
          )}
          
          {active === 1 && (
            <div className='bg-white shadow-lg w-full py-6 sm:py-8 px-4 sm:px-6 md:px-10 rounded-xl mb-6 sm:mb-9'>
              <h3 className='text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-5 sm:mb-6'>Product Specifications</h3>
              <div className="relative overflow-x-auto">
                <table className="w-full text-sm sm:text-base">
                  <tbody>
                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <th className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-700 font-semibold w-1/3 sm:w-1/4 bg-gray-50">Product name</th>
                      <td className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-900 font-medium">Siril Goegraette gray color Suite with Blouse piece</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <th className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-700 font-semibold bg-gray-50">Category</th>
                      <td className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-900 font-medium">Fashion</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <th className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-700 font-semibold bg-gray-50">Price</th>
                      <td className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-900 font-medium">$999</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <th className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-700 font-semibold bg-gray-50">Size</th>
                      <td className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-900 font-medium">Small</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <th className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-700 font-semibold bg-gray-50">Color</th>
                      <td className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-gray-900 font-medium">Silver</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {active === 2 && (
            <div className='bg-white shadow-lg w-full py-6 sm:py-8 px-5 sm:px-8 md:px-10 rounded-xl'>
              <div className='w-full review'>
                <h2 className='text-xl sm:text-2xl md:text-3xl text-gray-900 font-bold mb-5 sm:mb-6'>Customer Reviews</h2>
                <div className="reviewscroll w-full max-h-[400px] overflow-y-auto overflow-x-hidden mt-3 sm:mt-5 pr-2 sm:pr-4 md:pr-7">
                  <div className='reviews pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-gray-200 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 hover:bg-gray-50 transition-colors rounded-lg p-3 sm:p-4'> 
                    <div className="info w-full sm:w-[75%] md:w-[70%] flex items-start gap-3 sm:gap-4">
                      <div className='img w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 overflow-hidden rounded-full flex-shrink-0 ring-2 ring-gray-200'>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLe5PABjXc17cjIMOibECLM7ppDwMmiDg6Dw&s" className='w-full h-full object-cover' alt="Reviewer" />
                      </div>
                      <div className='w-full sm:w-auto flex-1'>
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className='text-sm sm:text-base md:text-lg text-gray-900 font-bold'>Michal hudllestan</h4>
                          <Rating name="size-small" defaultValue={4} size="small" readOnly />
                        </div>
                        <h5 className='text-xs sm:text-sm text-gray-500 mb-2 font-medium'>6-15-2025</h5>
                        <p className='text-sm sm:text-base text-gray-700 leading-relaxed'>"I recently bought this suit set for my cousin's birthday, and I must say, it's really pretty! and it fits perfectly but overall I'm happy with the purchase. Definitely worth the price!"</p>
                      </div>
                    </div>
                  </div>
                  <div className='reviews pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-gray-200 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 hover:bg-gray-50 transition-colors rounded-lg p-3 sm:p-4'> 
                    <div className="info w-full sm:w-[75%] md:w-[70%] flex items-start gap-3 sm:gap-4">
                      <div className='img w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 overflow-hidden rounded-full flex-shrink-0 ring-2 ring-gray-200'>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLe5PABjXc17cjIMOibECLM7ppDwMmiDg6Dw&s" className='w-full h-full object-cover' alt="Reviewer" />
                      </div>
                      <div className='w-full sm:w-auto flex-1'>
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className='text-sm sm:text-base md:text-lg text-gray-900 font-bold'>Michal hudllestan</h4>
                          <Rating name="size-small" defaultValue={4} size="small" readOnly />
                        </div>
                        <h5 className='text-xs sm:text-sm text-gray-500 mb-2 font-medium'>6-15-2025</h5>
                        <p className='text-sm sm:text-base text-gray-700 leading-relaxed'>"I recently bought this suit set for my cousin's birthday, and I must say, it's really pretty! and it fits perfectly but overall I'm happy with the purchase. Definitely worth the price!"</p>
                      </div>
                    </div>
                  </div>
                  <div className='reviews pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-gray-200 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 hover:bg-gray-50 transition-colors rounded-lg p-3 sm:p-4'> 
                    <div className="info w-full sm:w-[75%] md:w-[70%] flex items-start gap-3 sm:gap-4">
                      <div className='img w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 overflow-hidden rounded-full flex-shrink-0 ring-2 ring-gray-200'>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLe5PABjXc17cjIMOibECLM7ppDwMmiDg6Dw&s" className='w-full h-full object-cover' alt="Reviewer" />
                      </div>
                      <div className='w-full sm:w-auto flex-1'>
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className='text-sm sm:text-base md:text-lg text-gray-900 font-bold'>Michal hudllestan</h4>
                          <Rating name="size-small" defaultValue={4} size="small" readOnly />
                        </div>
                        <h5 className='text-xs sm:text-sm text-gray-500 mb-2 font-medium'>6-15-2025</h5>
                        <p className='text-sm sm:text-base text-gray-700 leading-relaxed'>"I recently bought this suit set for my cousin's birthday, and I must say, it's really pretty! and it fits perfectly but overall I'm happy with the purchase. Definitely worth the price!"</p>
                      </div>
                    </div>
                  </div>
                </div>
                <br className="hidden sm:block" />

                <div className="revireform bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 p-5 sm:p-6 md:p-8 rounded-xl mt-6 sm:mt-8 shadow-sm">
                  <h2 className='text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-4 sm:mb-5'>Add a review</h2>
                  <form className='w-full mt-4 sm:mt-5' >
                    <TextField
                      id="outlined-multiline-static"
                      label="Write a review"
                      multiline
                      rows={4}
                      className='w-full !mb-4'
                      size="medium"
                      variant="outlined"
                    />
                  </form>
                  <div className="mt-4 sm:mt-5 mb-4 sm:mb-5">
                    <span className="text-sm sm:text-base text-gray-700 font-medium mr-3">Your Rating:</span>
                    <Rating name="size-medium" defaultValue={3} size="medium" />
                  </div>
                  <div className='flex items-center mt-5 sm:mt-6'>
                    <Button className='!text-white !bg-gradient-to-r !from-[#ff5252] !to-[#e63946] !rounded-lg hover:!from-[#e63946] hover:!to-[#d62839] !text-sm sm:!text-base !px-6 sm:!px-8 !py-2.5 sm:!py-3 !font-semibold !shadow-lg hover:!shadow-xl !transition-all !transform hover:!scale-105 active:!scale-95' size="medium">Submit Review</Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className='container mx-auto px-2 sm:px-4 md:px-6 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-6'>
          <h2 className="text-lg sm:text-xl md:text-[20px] font-[600] text-gray-600 mb-3 sm:mb-4 cursor-pointer hover:text-gray-400 transition-all"> Related Products</h2>
          <Productslider item={5} />
        </div>
      </section>
      {showBidModal && (
        <BidModal
          product={product}
          seller={{ id: 'seller-demo' }}
          onClose={() => setShowBidModal(false)}
        />
      )}
    </>
  )
}

export default Productdetail
