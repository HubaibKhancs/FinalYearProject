import React, { useState } from 'react';
import { FaHeart, FaBox, FaStore, FaTrash, FaGavel } from 'react-icons/fa';

/**
 * SavedItems - Saved products and sellers for quick access
 */
const SavedItems = () => {
    const [activeTab, setActiveTab] = useState('products'); // products, sellers

    // Mock data - replace with real data from API/context
    const savedProducts = [
        {
            id: 1,
            name: 'Premium Laptop Stand',
            seller: 'Tech Solutions Inc.',
            price: 200,
            image: '/placeholder-product.jpg',
            inStock: true
        },
        {
            id: 2,
            name: 'Wireless Headphones',
            seller: 'Audio World',
            price: 350,
            image: '/placeholder-product.jpg',
            inStock: true
        },
        {
            id: 3,
            name: 'Smart Watch',
            seller: 'Gadget Hub',
            price: 120,
            image: '/placeholder-product.jpg',
            inStock: false
        },
    ];

    const savedSellers = [
        {
            id: 1,
            name: 'Tech Solutions Inc.',
            products: 24,
            rating: 4.8,
            verified: true
        },
        {
            id: 2,
            name: 'Audio World',
            products: 18,
            rating: 4.6,
            verified: true
        },
        {
            id: 3,
            name: 'Gadget Hub',
            products: 32,
            rating: 4.9,
            verified: false
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                    Saved Items
                </h1>
                <p className="text-gray-600 mt-1">Your favorite products and sellers</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('products')}
                    className={`px-4 py-2 font-semibold transition-colors flex items-center gap-2 ${activeTab === 'products'
                        ? 'border-b-2 text-[#F39C12]'
                        : 'text-gray-600 hover:text-gray-800'
                        }`}
                    style={activeTab === 'products' ? { borderColor: '#F39C12' } : {}}
                >
                    <FaBox /> Products ({savedProducts.length})
                </button>
                <button
                    onClick={() => setActiveTab('sellers')}
                    className={`px-4 py-2 font-semibold transition-colors flex items-center gap-2 ${activeTab === 'sellers'
                        ? 'border-b-2 text-[#F39C12]'
                        : 'text-gray-600 hover:text-gray-800'
                        }`}
                    style={activeTab === 'sellers' ? { borderColor: '#F39C12' } : {}}
                >
                    <FaStore /> Sellers ({savedSellers.length})
                </button>
            </div>

            {/* Products Tab */}
            {activeTab === 'products' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {savedProducts.length === 0 ? (
                        <div className="col-span-full bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
                            <FaHeart className="text-5xl mx-auto mb-4 text-gray-300" />
                            <p className="text-gray-600">No saved products yet</p>
                        </div>
                    ) : (
                        savedProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
                            >
                                {/* Product Image */}
                                <div className="h-48 bg-gray-200 flex items-center justify-center relative">
                                    <FaBox className="text-5xl text-gray-400" />
                                    {!product.inStock && (
                                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                                Out of Stock
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="p-4">
                                    <h3 className="font-bold text-lg mb-1" style={{ color: '#333333' }}>
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-2">{product.seller}</p>
                                    <p className="text-xl font-bold mb-3" style={{ color: '#F39C12' }}>
                                        ${product.price}
                                    </p>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button
                                            className="flex-1 px-3 py-2 rounded-lg font-semibold text-white transition-colors flex items-center justify-center gap-2 text-sm"
                                            style={{ backgroundColor: '#F39C12' }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                                            disabled={!product.inStock}
                                        >
                                            <FaGavel /> Place Bid
                                        </button>
                                        <button
                                            className="px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-red-400 hover:text-red-600 transition-colors"
                                            title="Remove from saved"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Sellers Tab */}
            {activeTab === 'sellers' && (
                <div className="space-y-4">
                    {savedSellers.length === 0 ? (
                        <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
                            <FaStore className="text-5xl mx-auto mb-4 text-gray-300" />
                            <p className="text-gray-600">No saved sellers yet</p>
                        </div>
                    ) : (
                        savedSellers.map((seller) => (
                            <div
                                key={seller.id}
                                className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    {/* Seller Info */}
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white font-bold flex-shrink-0"
                                            style={{ backgroundColor: '#3FA9F5' }}
                                        >
                                            {seller.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-bold text-lg" style={{ color: '#333333' }}>
                                                    {seller.name}
                                                </h3>
                                                {seller.verified && (
                                                    <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                                                        ✓ Verified
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                                                <span>{seller.products} Products</span>
                                                <span>⭐ {seller.rating}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button
                                            className="px-4 py-2 rounded-lg font-semibold text-white transition-colors"
                                            style={{ backgroundColor: '#3FA9F5' }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#2E8BC0'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#3FA9F5'}
                                        >
                                            View Store
                                        </button>
                                        <button
                                            className="px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-red-400 hover:text-red-600 transition-colors"
                                            title="Remove from saved"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default SavedItems;
