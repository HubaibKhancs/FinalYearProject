// Profilebuyer.jsx
import React from 'react';

const Profilebuyer = () => {
  return (
    <div className="flex-1 min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Buyer Profile</h1>

      <div className="bg-white rounded-lg shadow p-4 sm:p-5 md:p-6 max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-4 sm:mb-6">
          <img
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-[#F39C12] flex-shrink-0"
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80"
            alt="Profile"
          />
          <div className="text-center sm:text-left">
            <h2 className="text-lg sm:text-xl font-semibold">John Doe</h2>
            <p className="text-sm sm:text-base text-gray-500">Buyer</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-gray-600 text-xs sm:text-sm mb-1">Email</label>
            <p className="text-base sm:text-lg font-medium break-words">john.doe@example.com</p>
          </div>
          <div>
            <label className="block text-gray-600 text-xs sm:text-sm mb-1">Phone</label>
            <p className="text-base sm:text-lg font-medium">+92 300 1234567</p>
          </div>
          <div>
            <label className="block text-gray-600 text-xs sm:text-sm mb-1">Address</label>
            <p className="text-base sm:text-lg font-medium">123 Main Street, Karachi</p>
          </div>
          <div>
            <label className="block text-gray-600 text-xs sm:text-sm mb-1">Member Since</label>
            <p className="text-base sm:text-lg font-medium">Jan 2023</p>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 text-center sm:text-right">
          <button className="bg-[#F39C12] text-white px-4 sm:px-6 py-2 text-sm sm:text-base rounded hover:bg-[#d68910] transition-colors w-full sm:w-auto">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profilebuyer;