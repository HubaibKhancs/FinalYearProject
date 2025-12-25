import React, { useState } from 'react';
import { FaGavel, FaCheck, FaTimes, FaClock, FaUser, FaBox } from 'react-icons/fa';

/**
 * IncomingBids - Manage incoming bids from buyers
 * Core bidding feature for sellers
 */
const IncomingBids = () => {
    const [filter, setFilter] = useState('all'); // all, pending, accepted, rejected

    // Mock data - replace with real data from API/context
    const bids = [
        {
            id: 1,
            productName: 'Premium Laptop Stand',
            productImage: '/placeholder-product.jpg',
            buyerName: 'John Doe',
            buyerEmail: 'john@example.com',
            bidAmount: 150,
            originalPrice: 200,
            message: 'Interested in bulk order. Can you offer a better price?',
            status: 'pending',
            timestamp: '2 hours ago'
        },
        {
            id: 2,
            productName: 'Wireless Headphones',
            productImage: '/placeholder-product.jpg',
            buyerName: 'Jane Smith',
            buyerEmail: 'jane@example.com',
            bidAmount: 280,
            originalPrice: 350,
            message: 'Looking for immediate delivery.',
            status: 'pending',
            timestamp: '5 hours ago'
        },
        {
            id: 3,
            productName: 'Smart Watch',
            productImage: '/placeholder-product.jpg',
            buyerName: 'Mike Johnson',
            buyerEmail: 'mike@example.com',
            bidAmount: 95,
            originalPrice: 120,
            message: '',
            status: 'accepted',
            timestamp: '1 day ago'
        },
        {
            id: 4,
            productName: 'Bluetooth Speaker',
            productImage: '/placeholder-product.jpg',
            buyerName: 'Sarah Williams',
            buyerEmail: 'sarah@example.com',
            bidAmount: 45,
            originalPrice: 80,
            message: 'Price too low for this product.',
            status: 'rejected',
            timestamp: '2 days ago'
        },
    ];

    const filteredBids = filter === 'all'
        ? bids
        : bids.filter(bid => bid.status === filter);

    const getStatusBadge = (status) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            accepted: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                        Incoming Bids
                    </h1>
                    <p className="text-gray-600 mt-1">Review and manage bids from buyers</p>
                </div>
                <div className="flex items-center gap-2">
                    <FaGavel className="text-2xl" style={{ color: '#F39C12' }} />
                    <span className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                        {bids.filter(b => b.status === 'pending').length}
                    </span>
                    <span className="text-gray-600">Pending</span>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
                {['all', 'pending', 'accepted', 'rejected'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`px-4 py-2 font-semibold transition-colors whitespace-nowrap ${filter === tab
                            ? 'border-b-2 text-[#F39C12]'
                            : 'text-gray-600 hover:text-gray-800'
                            }`}
                        style={filter === tab ? { borderColor: '#F39C12' } : {}}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        {tab !== 'all' && (
                            <span className="ml-2 text-sm">
                                ({bids.filter(b => b.status === tab).length})
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Bids List */}
            <div className="space-y-4">
                {filteredBids.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
                        <FaGavel className="text-5xl mx-auto mb-4 text-gray-300" />
                        <p className="text-gray-600">No {filter !== 'all' ? filter : ''} bids found</p>
                    </div>
                ) : (
                    filteredBids.map((bid) => (
                        <div
                            key={bid.id}
                            className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div className="flex flex-col lg:flex-row gap-4">
                                {/* Product Info */}
                                <div className="flex gap-4 flex-1">
                                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaBox className="text-3xl text-gray-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg" style={{ color: '#333333' }}>
                                            {bid.productName}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                                            <FaUser size={12} />
                                            <span>{bid.buyerName}</span>
                                            <span className="text-gray-400">•</span>
                                            <FaClock size={12} />
                                            <span>{bid.timestamp}</span>
                                        </div>
                                        {bid.message && (
                                            <p className="mt-2 text-sm text-gray-700 italic">"{bid.message}"</p>
                                        )}
                                    </div>
                                </div>

                                {/* Bid Amount & Actions */}
                                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 lg:min-w-[200px]">
                                    <div className="text-left sm:text-right lg:text-right w-full">
                                        <p className="text-sm text-gray-600">Original Price</p>
                                        <p className="text-lg font-semibold line-through text-gray-400">
                                            ${bid.originalPrice}
                                        </p>
                                        <p className="text-sm text-gray-600 mt-2">Bid Amount</p>
                                        <p className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                                            ${bid.bidAmount}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            ({Math.round((1 - bid.bidAmount / bid.originalPrice) * 100)}% off)
                                        </p>
                                    </div>

                                    {/* Status & Actions */}
                                    <div className="flex flex-col gap-2 w-full sm:w-auto">
                                        {bid.status === 'pending' ? (
                                            <>
                                                <button
                                                    className="px-4 py-2 rounded-lg font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <FaCheck /> Accept
                                                </button>
                                                <button
                                                    className="px-4 py-2 rounded-lg font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <FaTimes /> Reject
                                                </button>
                                            </>
                                        ) : (
                                            <div className="flex justify-end">
                                                {getStatusBadge(bid.status)}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default IncomingBids;
