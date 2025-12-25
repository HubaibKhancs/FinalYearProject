import React from 'react'
import { LiaShippingFastSolid } from "react-icons/lia";
import { GiCardExchange } from "react-icons/gi";
import { LiaWalletSolid } from "react-icons/lia";
import { ImGift } from "react-icons/im";
import { RiCustomerServiceLine } from "react-icons/ri";
import { IoChatboxOutline } from "react-icons/io5";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaFacebookF } from "react-icons/fa";
import { RiYoutubeLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <>
  
    <footer className='py-4 sm:py-6 md:py-8 bg-[#fafafa] border-t border-gray-200'>
      <div className="container mx-auto px-2 sm:px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-center justify-center gap-4 sm:gap-6 md:gap-8 border-b border-gray-200 pb-6 sm:pb-8 md:pb-10 lg:pb-12">
          <div className="col1 flex items-center justify-center flex-col group cursor-pointer px-2">
            <LiaShippingFastSolid className='text-3xl sm:text-4xl md:text-[40px] transition-all duration-300 group-hover:text-red-500 group-hover:-translate-y-1' />
            <h2 className='text-sm sm:text-base md:text-[18px] font-[600] mt-2 sm:mt-3 text-center'>Free Shipping</h2>
            <p className='text-xs sm:text-sm md:text-[13px] font-[500] text-center'>For all Orders Over 100$</p>
          </div>
          <div className="col1 flex items-center justify-center flex-col group cursor-pointer px-2">
            <GiCardExchange className='text-3xl sm:text-4xl md:text-[40px] transition-all duration-300 group-hover:text-red-500 group-hover:-translate-y-1' />
            <h2 className='text-sm sm:text-base md:text-[18px] font-[600] mt-2 sm:mt-3 text-center'>30 Days Returns</h2>
            <p className='text-xs sm:text-sm md:text-[13px] font-[500] text-center'>For an Exchange Products</p>
          </div>
          <div className="col1 flex items-center justify-center flex-col group cursor-pointer px-2">
            <LiaWalletSolid className='text-3xl sm:text-4xl md:text-[40px] transition-all duration-300 group-hover:text-red-500 group-hover:-translate-y-1' />
            <h2 className='text-sm sm:text-base md:text-[18px] font-[600] mt-2 sm:mt-3 text-center'>Secured Payment</h2>
            <p className='text-xs sm:text-sm md:text-[13px] font-[500] text-center'>Payment Cards Accepted</p>
          </div>
          <div className="col1 flex items-center justify-center flex-col group cursor-pointer px-2">
            <ImGift className='text-3xl sm:text-4xl md:text-[40px] transition-all duration-300 group-hover:text-red-500 group-hover:-translate-y-1' />
            <h2 className='text-sm sm:text-base md:text-[18px] font-[600] mt-2 sm:mt-3 text-center'>Special Gifts</h2>
            <p className='text-xs sm:text-sm md:text-[13px] font-[500] text-center'>Our First Product Order</p>
          </div>
          <div className="col1 flex items-center justify-center flex-col group cursor-pointer px-2">
            <RiCustomerServiceLine className='text-3xl sm:text-4xl md:text-[40px] transition-all duration-300 group-hover:text-red-500 group-hover:-translate-y-1' />
            <h2 className='text-sm sm:text-base md:text-[18px] font-[600] mt-2 sm:mt-3 text-center'>Support 24/7</h2>
            <p className='text-xs sm:text-sm md:text-[13px] font-[500] text-center'>Contact us Anytime</p>
          </div>
        </div>


{/* here start footer */}
        <div className="container mx-auto px-2 sm:px-4 md:px-6 flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-10 py-6 sm:py-8">
         <div className="part1 w-full lg:w-[25%] xl:w-[30%] border-r-0 lg:border-r border-gray-400 pr-0 lg:pr-4 xl:pr-6">
            <h1 className='text-base sm:text-lg md:text-[18px] font-[600] mb-3 sm:mb-4'>Contact Us</h1>
            <p className='text-xs sm:text-sm md:text-[13px] font-[400] pb-3 sm:pb-4'>Connecting Global Markets Through Blockchain <br /> Pakistan</p>
            <a href="https//: GlobleBidChain" className='text-xs sm:text-sm md:text-[13px] break-all'>GlobleBidChain@gmail.com</a>
            <span className='text-base sm:text-lg md:text-[18px] font-[600] block mb-4 sm:mb-5 text-red-600'> +92 317 8957978</span>

            <div className="flex items-center gap-2 sm:gap-3">
          <IoChatboxOutline className='text-3xl sm:text-4xl md:text-[40px] text-red-600 flex-shrink-0' />
          <span className='text-sm sm:text-base md:text-[16px] font-[600] text-red-600'> Online Chat <br />
            Get Expert Help</span>
            </div>
         </div>
  <div className="part2 w-full lg:w-[40%] flex flex-col sm:flex-row gap-6 sm:gap-8">
   <div className="col1 w-full sm:w-[50%] pl-0 sm:pl-4 md:pl-6 lg:pl-8">
      <h1 className='text-base sm:text-lg md:text-[18px] font-[600] mb-3 sm:mb-4'>Products</h1>
      <ul className="space-y-1 sm:space-y-2">
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Price Drope</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'>New Products</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Best Sales</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Contact us</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Sitemap</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Stores</li>
      </ul>
   </div>
   <div className="col2 w-full sm:w-[50%]">
      <h1 className='text-base sm:text-lg md:text-[18px] font-[600] mb-3 sm:mb-4'>Our Company</h1>
      <ul className="space-y-1 sm:space-y-2">
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> Delivery</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'>Legal Notice</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'>Term And Condition of Use</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'> About Us</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'>Secure Payment</li>
        <li className='list-none hover:text-red-400 cursor-pointer text-xs sm:text-sm md:text-[14px]'>Login</li>
      </ul>
   </div>
       
  
        </div>
          <div className='part3 w-full lg:w-[35%] xl:w-[30%] flex flex-col pl-0 lg:pl-6 xl:pl-8 pr-0 lg:pr-4 xl:pr-8'>
               <h1 className='text-base sm:text-lg md:text-[18px] font-[600] mb-3 sm:mb-4'>Stay Ahead with GBC Insights</h1>
               <p className='text-xs sm:text-sm md:text-[13px] mb-3 sm:mb-4'>Get the latest updates on global trade opportunities, platform enhancements, and exclusive market analysis directly from GlobalBidChain. </p>
                <form className='mt-2 sm:mt-3 md:mt-5'>
                    <input type="text" className='w-full h-[40px] sm:h-[45px] border border-gray-300 outline-none pl-3 sm:pl-4 pr-3 sm:pr-4 rounded-sm focus:border-black text-xs sm:text-sm' placeholder="Your Email Address" />
                    <button className='bg-[#ff5252] text-white p-2 sm:p-2.5 rounded-sm mt-3 sm:mt-4 cursor-pointer hover:bg-red-600 transition-all duration-300 px-4 sm:px-5 text-xs sm:text-sm w-full sm:w-auto'>SUBSCRIBE</button>
                        <FormControlLabel className='!text-xs sm:!text-sm md:!text-[14px] mt-2 sm:mt-3' control={<Checkbox defaultChecked className='!text-[#fa5252]'/>} label="I agree to the term and Conditions" />
                </form>
         </div>
  </div>
      </div>
      
    </footer>

   <div className="bottonstrip border-t border-gray-300 py-3 sm:py-4 bg-white">
      <div className="container mx-auto px-2 sm:px-4 md:px-6 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 sm:gap-6">
        
        {/* Social Icons */}
        <ul className="flex items-center gap-2 sm:gap-3 order-2 sm:order-1">
          <li className="list-none">
            <FaFacebookF className="border border-gray-300 rounded-full text-2xl sm:text-3xl p-1.5 sm:p-2 hover:bg-[#fa5252] hover:text-white transition-all duration-300 cursor-pointer" />
          </li>
          <li className="list-none">
            <RiYoutubeLine className="border border-gray-300 rounded-full text-2xl sm:text-3xl p-1.5 sm:p-2 hover:bg-[#fa5252] hover:text-white transition-all duration-300 cursor-pointer" />
          </li>
          <li className="list-none">
            <FaInstagram className="border border-gray-300 rounded-full text-2xl sm:text-3xl p-1.5 sm:p-2 hover:bg-[#fa5252] hover:text-white transition-all duration-300 cursor-pointer" />
          </li>
          <li className="list-none">
            <FaXTwitter className="border border-gray-300 rounded-full text-2xl sm:text-3xl p-1.5 sm:p-2 hover:bg-[#fa5252] hover:text-white transition-all duration-300 cursor-pointer" />
          </li>
        </ul>

        {/* Copyright Text */}
        <p className="text-xs sm:text-sm md:text-[14px] text-center order-1 sm:order-2">
          <span className="text-base sm:text-lg md:text-[18px] mr-1">©</span>
          2025 - Ecommerce Software
        </p>

        {/* Payment Images */}
        <div className="flex items-center gap-2 sm:gap-3 order-3 flex-wrap justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaQGS6x5seK8_ExJiaydr7NI-xpduZgR21yA&s"
            alt="Visa"
            className="h-6 sm:h-8 md:h-[35px] w-auto object-contain"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxKHSrSnFG2usm313s9R13oKQ0VyL8ttfZtA&s"
            alt="Mastercard"
            className="h-6 sm:h-8 md:h-[35px] w-auto object-contain"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCqNlM7RMHV_RmEj23fFLVBWnDKhf_UjMmZA&s"
            alt="Paypal"
            className="h-6 sm:h-8 md:h-[35px] w-auto object-contain"
          />
           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_ZVi1ONQU4G692Pcg5D_LbIuhEtguYPMrXg&s" alt="Payment"
               className="h-6 sm:h-8 md:h-[35px] w-auto object-contain" />
        </div>

      </div>
    </div>
     
     </> 
  )
}

export default Footer;
