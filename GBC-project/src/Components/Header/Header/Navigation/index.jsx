import React, { useState } from 'react';
import { CgMenuLeftAlt } from "react-icons/cg";
import { RiArrowDownWideFill } from "react-icons/ri";
import { FaBars } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import Category from '../../Category';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import { IoCloseSharp } from "react-icons/io5";

function Navigation() {
  const [isOpen, setOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const openPanel = () => setOpen(true);
  const closePanel = () => setOpen(false);
  const toggleMenu = () => setMenuOpen(!isMenuOpen);
  const closeMenu = () => setMenuOpen(false);

  const menuItems = [
    { label: 'Home', path: '/', action: () => navigate('/') },
    { label: 'Bid Submitting', path: '/bidsubmitting' },
    { label: 'Seller Central', path: '/selleradmin' },
    { label: 'Buyer Central', path: '/buyeradmin' },
  ];

  const MenuDrawer = (
    <Box sx={{ width: 280 }} role="presentation">
      <div className="flex items-center justify-between p-4 border-b-2 border-gray-200 bg-white">
        <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
        <IoCloseSharp
          onClick={closeMenu}
          className="cursor-pointer text-xl hover:text-red-600 transition-all"
        />
      </div>
      <div className="w-full">
        <ul>
          {menuItems.map((item, index) => (
            <li key={index} className="list-none">
              <button
                onClick={() => {
                  if (item.action) {
                    item.action();
                  } else {
                    navigate(item.path);
                  }
                  closeMenu();
                }}
                className="flex items-center w-full p-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-all border-b border-gray-200"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Box>
  );

  return (
    <>
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto flex flex-row items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 gap-3 sm:gap-4">

          {/* LEFT – Shop By Categories */}
          <div className="flex-shrink-0">
            <button
              onClick={openPanel}
              className="flex items-center gap-1 sm:gap-2 text-gray-800 font-semibold text-sm sm:text-base"
            >
              <CgMenuLeftAlt className="text-lg sm:text-xl" />
              <span>Shop By Categories</span>
              <RiArrowDownWideFill className="text-sm sm:text-base" />
            </button>
          </div>

          {/* RIGHT – Menu List (Desktop) / Hamburger Menu (Mobile) */}
          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-4 md:gap-6 lg:gap-8">
            <li
              onClick={() => navigate('/')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer transition duration-200"
            >
              Home
            </li>
            <li className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer transition duration-200">
              <Link to="/bidsubmitting" className="whitespace-nowrap">Bid Submitting</Link>
            </li>
            <li className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer transition duration-200">
              <Link to={"/selleradmin"} className="whitespace-nowrap">Seller Central</Link>
            </li>
            <li className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer transition duration-200">
              <Link to={"/buyeradmin"} className="whitespace-nowrap">Buyer Central</Link>
            </li>
          </ul>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={toggleMenu}
            className="lg:hidden flex items-center justify-center p-2 text-gray-700 hover:text-blue-600 transition duration-200"
            aria-label="Menu"
          >
            <FaBars className="text-xl" />
          </button>
        </div>
      </nav>

      <Category openpnal={closePanel} isopen={isOpen} />
      <Drawer anchor="right" open={isMenuOpen} onClose={closeMenu}>
        {MenuDrawer}
      </Drawer>
    </>
  );
}

export default Navigation;