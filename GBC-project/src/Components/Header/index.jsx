import React from 'react';
import Search from './Search';
import Button from '@mui/material/Button';
import { FaEnvelope } from 'react-icons/fa6';
import { IoNotifications } from 'react-icons/io5';
import Navigation from './Header/Navigation';
import { Link } from 'react-router-dom';
import GBClogo from '../../assets/images/gbc logo design.png';
import { LuShoppingCart } from 'react-icons/lu';
import { useCart } from '../../Context/CartContext';
import { useBidContext } from '../../Context/BidContext';

function Header() {
  const { itemCount } = useCart();
  const { notifications } = useBidContext();
  const unreadCount = notifications.filter(n => n.status === 'New' || n.status === 'Pending').length;

  return (
    <header className="bg-[#232F3E] text-white">
      {/* top-strip start here */}
      <div className="top-strip py-1 sm:py-2 border-b border-white/10">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="py-1">
            <p className="text-center text-xs sm:text-sm md:text-base font-[500] px-2 text-white">
              Get up to 50% off new season styles — limited time only
            </p>
          </div>
        </div>
      </div>
      {/* header start here */}
      <div className="header py-3 sm:py-3 lg:py-3 border-b border-white/10">
        <div className="container mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-4">
            {/* Logo - Centered on mobile, left-aligned on desktop */}
            <div className="col1 w-full lg:w-auto flex justify-center lg:justify-start">
              <img src={GBClogo} alt="GlobalBidChain Logo" className="w-auto h-8 sm:h-10 md:h-12 lg:h-14 object-contain" />
            </div>

            {/* Search - Full width on mobile (prominent), flexible on desktop */}
            <div className="col2 w-full lg:flex-1 lg:max-w-xl xl:max-w-2xl relative z-40">
              <Search />
            </div>

            {/* Actions - Properly aligned row on all sizes */}
            <div className="col3 w-full lg:w-auto flex items-center justify-center lg:justify-end gap-2 sm:gap-3">
              <div className="flex items-center gap-1 sm:gap-2">
                <Button
                  component={Link}
                  to="/login"
                  className="!font-[650] !text-[#F39C12] !text-xs sm:!text-sm !px-2 sm:!px-3 !py-1 sm:!py-2 !bg-white !rounded-full hover:!bg-[#F3F4F6]"
                  size="small"
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  className="!text-white !border !border-white/40 !font-[650] !text-xs sm:!text-sm !px-2 sm:!px-3 !py-1 sm:!py-2 !rounded-full hover:!bg-white hover:!text-[#232F3E]"
                  size="small"
                >
                  Register
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  component={Link}
                  to="/messaging"
                  className="!text-white !min-w-0 !p-2 hover:!bg-white/10 !rounded-full"
                  size="small"
                  aria-label="Messages"
                >
                  <FaEnvelope className="text-lg md:text-xl" />
                </Button>
                <Link
                  to="/notification"
                  className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors"
                  aria-label="Notifications"
                >
                  <IoNotifications className="text-lg md:text-xl" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#F39C12] text-white text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/cart"
                  className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#232F3E] hover:bg-[#F39C12] hover:text-[#232F3E] transition-colors"
                  aria-label="Cart"
                >
                  <LuShoppingCart className="text-xl" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#F39C12] text-[#232F3E] text-[11px] font-bold rounded-full px-2 py-0.5 shadow">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* navigation start here */}
      <Navigation />
    </header>
  );
}
export default Header;
