import React from 'react'
import { FaTachometerAlt, FaBox, FaChartLine, FaUser, FaSignOutAlt, FaArrowLeft } from 'react-icons/fa';
function Addproduct() {
  return (
    <div>
      <div className="flex-1 min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
        <div className="flex items-center mb-4 sm:mb-6">
          <button className="mr-3 sm:mr-4 text-blue-600 hover:text-blue-800 transition-colors">
            <FaArrowLeft size={18} className="sm:w-5 sm:h-5" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold">Add New Product</h1>
        </div>

        {/* Product Form */}
        <div className="bg-white rounded-lg shadow p-4 sm:p-5 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Left Column */}
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Product Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter product name"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Description</label>
                <textarea 
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="4"
                  placeholder="Enter product description"
                ></textarea>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Price ($)</label>
                <input 
                  type="number" 
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Category</label>
                <select className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select category</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Home & Kitchen</option>
                  <option>Beauty</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Stock Quantity</label>
                <input 
                  type="number" 
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm sm:text-base mb-2">Product Images</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 sm:p-4 text-center">
                  <p className="text-xs sm:text-sm text-gray-500 mb-2">Drag & drop images here or click to browse</p>
                  <button className="bg-blue-600 text-white px-3 sm:px-4 py-2 text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors">
                    Upload Images
                  </button>
                </div>
                <div className="flex gap-2 mt-2">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded flex-shrink-0"></div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded flex-shrink-0"></div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded flex-shrink-0"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 mt-4 sm:mt-6">
            <button className="px-4 sm:px-6 py-2 text-sm sm:text-base border rounded-lg hover:bg-gray-50 transition-colors w-full sm:w-auto">Cancel</button>
            <button className="px-4 sm:px-6 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto">Save Product</button>
          </div>
        </div>

        {/* Product Preview */}
        <div className="bg-white rounded-lg shadow p-4 sm:p-5 md:p-6 mt-4 sm:mt-6">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Product Preview</h2>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <div className="w-full sm:w-48 h-48 bg-gray-200 rounded-lg flex-shrink-0"></div>
            <div className="flex-1">
              <h3 className="text-base sm:text-lg font-medium">Product Name</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-2">$0.00</p>
              <p className="text-xs sm:text-sm text-gray-500">Category: Not selected</p>
              <p className="text-xs sm:text-sm text-gray-500">Stock: 0 available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Addproduct
