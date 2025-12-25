import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { IoCloseSharp } from "react-icons/io5";
import { FaTshirt, FaTv, FaCouch, FaPumpSoap, FaRunning, FaAppleAlt } from "react-icons/fa";
import { GiCampingTent } from "react-icons/gi";
import { useNavigate } from "react-router-dom";  // 🟢 Add this

function Category(props) {
  const toggleDrawer = (open) => () => {
    props.openpnal(open);
  };

  const navigate = useNavigate(); // 🟢 Use this to navigate

  // Keep Drawer categories in sync with homepage visual categories
  const categories = [
    { name: "Electronics", icon: <FaTv className="text-lg mr-3 cursor-pointer" />, path: "/electronics" },
    { name: "Home & Living", icon: <FaCouch className="text-lg mr-3 cursor-pointer" />, path: "/home-living" },
    { name: "Beauty & Care", icon: <FaPumpSoap className="text-lg mr-3 cursor-pointer" />, path: "/beauty-care" },
    { name: "Sports & Outdoors", icon: <GiCampingTent className="text-lg mr-3 cursor-pointer" />, path: "/sports-outdoors" },
    { name: "Groceries", icon: <FaAppleAlt className="text-lg mr-3 cursor-pointer" />, path: "/groceries" },
    { name: "Fashion", icon: <FaTshirt className="text-lg mr-3 cursor-pointer" />, path: "/fashion" },
  ];

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <div className="flex items-center justify-between p-3 border-b-2 border-gray-200 bg-white">
        <h3 className="text-[16px] font-semibold text-[#fa5252]">Shop By Categories</h3>
        <IoCloseSharp
          onClick={toggleDrawer(false)}
          className="cursor-pointer text-xl hover:text-red-600 transition-all"
        />
      </div>
      <div className="w-full">
        <ul>
          {categories.map((item, index) => (
            <li key={index} className="list-none">
              <button
                onClick={() => {
                  if (item.path) {
                    navigate(item.path); 
                    toggleDrawer(false)(); 
                  }
                }}
                className="flex items-center w-full p-3 text-left font-medium hover:bg-gray-100 transition-all border-b border-gray-200"
              >
                {item.icon}
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Box>
  );

  return (
    <Drawer open={props.isopen} onClose={toggleDrawer(false)}>
      {DrawerList}
    </Drawer>
  );
}

export default Category;
