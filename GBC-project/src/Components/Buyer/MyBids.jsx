import React, { useState } from 'react';
import { FaGavel, FaClock, FaCheckCircle, FaTimesCircle, FaBox } from 'react-icons/fa';

/**
 * MyBids - Track submitted, pending, accepted, and rejected bids
 * Core bidding feature for buyers
 */
const MyBids = () => {
    const [filter, setFilter] = useState('all'); // all, pending, accepted, rejected

    // Mock data - replace with real data from API/context
    const bids = [
        {
            id: 1,
            productName: 'Premium Laptop Stand',
            productImage: '/placeholder-product.jpg',
            seller: 'Tech Solutions Inc.',
            bidAmount: 150,
            originalPrice: 200,
            status: 'pending',
            timestamp: '2 hours ago',
            message: 'Interested in bulk order'
        },
        {
            id: 2,
            productName: 'Wireless Headphones',
            productImage: '/placeholder-product.jpg',
            seller: 'Audio World',
            bidAmount: 280,
            originalPrice: 350,
            status: 'accepted',
            timestamp: '5 hours ago',
            message: 'Looking for immediate delivery'
        },
        {
            id: 3,
            productName: 'Smart Watch',
            productImage: '/placeholder-product.jpg',
            seller: 'Gadget Hub',
            bidAmount: 95,
            originalPrice: 120,
            status: 'pending',
            timestamp: '1 day ago',
            message: ''
        },
        {
            id: 4,
            productName: 'Bluetooth Speaker',
            productImage: '/placeholder-product.jpg',
            seller: 'Sound Systems',
            bidAmount: 45,
            originalPrice: 80,
            status: 'rejected',
            timestamp: '2 days ago',
            message: 'Best price I can offer'
        },
    ];

    const filteredBids = filter === 'all'
        ? bids
        : bids.filter(bid => bid.status === filter);

    const getStatusInfo = (status) => {
        const statusConfig = {
            pending: {
                icon: <FaClock />,
                color: '#F39C12',
                bgColor: '#FEF3C7',
                label: 'Pending'
            },
            accepted: {
                icon: <FaCheckCircle />,
                color: '#10B981',
                bgColor: '#D1FAE5',
                label: 'Accepted'
            },
            rejected: {
                icon: <FaTimesCircle />,
                color: '#E63946',
                bgColor: '#FEE2E2',
                label: 'Rejected'
            }
        };
        return statusConfig[status];
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                        My Bids
                    </h1>
                    <p className="text-gray-600 mt-1">Track your submitted bids and their status</p>
                </div>
                <div className="flex items-center gap-2">
                    <FaGavel className="text-2xl" style={{ color: '#F39C12' }} />
                    <span className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                        {bids.filter(b => b.status === 'pending').length}
                    </span>
                    <span className="text-gray-600">Pending</span>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                        {bids.filter(b => b.status === 'pending').length}
                    </p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Accepted</p>
                    <p className="text-2xl font-bold text-green-600">
                        {bids.filter(b => b.status === 'accepted').length}
                    </p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Success Rate</p>
                    <p className="text-2xl font-bold" style={{ color: '#3FA9F5' }}>
                        {Math.round((bids.filter(b => b.status === 'accepted').length / bids.length) * 100)}%
                    </p>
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
                    filteredBids.map((bid) => {
                        const statusInfo = getStatusInfo(bid.status);
                        return (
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
                                            <p className="text-sm text-gray-600 mt-1">Seller: {bid.seller}</p>
                                            <p className="text-sm text-gray-600">Submitted {bid.timestamp}</p>
                                            {bid.message && (
                                                <p className="mt-2 text-sm text-gray-700 italic">"{bid.message}"</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Bid Amount & Status */}
                                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 lg:min-w-[200px]">
                                        <div className="text-left sm:text-right lg:text-right w-full">
                                            <p className="text-sm text-gray-600">Original Price</p>
                                            <p className="text-lg font-semibold line-through text-gray-400">
                                                ${bid.originalPrice}
                                            </p>
                                            <p className="text-sm text-gray-600 mt-2">Your Bid</p>
                                            <p className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                                                ${bid.bidAmount}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                ({Math.round((1 - bid.bidAmount / bid.originalPrice) * 100)}% off)
                                            </p>
                                        </div>

                                        {/* Status Badge */}
                                        <div className="flex justify-end w-full sm:w-auto">
                                            <span
                                                className="px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2"
                                                style={{
                                                    backgroundColor: statusInfo.bgColor,
                                                    color: statusInfo.color
                                                }}
                                            >
                                                {statusInfo.icon}
                                                {statusInfo.label}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons for Accepted Bids */}
                                {bid.status === 'accepted' && (
                                    <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                                        <button
                                            className="flex-1 px-4 py-2 rounded-lg font-semibold text-white transition-colors"
                                            style={{ backgroundColor: '#F39C12' }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                                        >
                                            Complete Purchase
                                        </button>
                                        <button className="px-4 py-2 rounded-lg font-semibold border-2 border-gray-300 text-gray-700 hover:border-gray-400 transition-colors">
                                            Contact Seller
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default MyBids;
