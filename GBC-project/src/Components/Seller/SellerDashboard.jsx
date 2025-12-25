import React from 'react';
import {
    FaChartLine,
    FaArrowUp,
    FaArrowDown,
    FaGavel,
    FaBox,
    FaUsers,
    FaBell
} from 'react-icons/fa';

/**
 * SellerDashboard - Overview page for sellers
 * Shows revenue, bid alerts, pending actions, and key metrics
 */
const SellerDashboard = () => {
    // Mock data - replace with real data from API/context
    const stats = [
        {
            label: 'Total Revenue',
            value: '$12,450',
            change: '+12.5%',
            isPositive: true,
            icon: <FaChartLine />
        },
        {
            label: 'Active Products',
            value: '24',
            change: '+3',
            isPositive: true,
            icon: <FaBox />
        },
        {
            label: 'Pending Bids',
            value: '8',
            change: 'New',
            isPositive: true,
            icon: <FaGavel />
        },
        {
            label: 'Total Customers',
            value: '156',
            change: '+8',
            isPositive: true,
            icon: <FaUsers />
        },
    ];

    const recentBids = [
        { id: 1, product: 'Product A', buyer: 'John Doe', amount: '$150', status: 'pending' },
        { id: 2, product: 'Product B', buyer: 'Jane Smith', amount: '$280', status: 'pending' },
        { id: 3, product: 'Product C', buyer: 'Mike Johnson', amount: '$95', status: 'pending' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                    Seller Dashboard
                </h1>
                <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your store.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div
                                className="text-2xl p-3 rounded-lg"
                                style={{ backgroundColor: '#F3F4F6', color: '#F39C12' }}
                            >
                                {stat.icon}
                            </div>
                            <span
                                className={`text-sm font-semibold flex items-center gap-1 ${stat.isPositive ? 'text-green-600' : 'text-red-600'
                                    }`}
                            >
                                {stat.isPositive ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold" style={{ color: '#333333' }}>
                            {stat.value}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Bids Alert */}
            <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                    <FaBell className="text-xl" style={{ color: '#F39C12' }} />
                    <h2 className="text-xl font-bold" style={{ color: '#232F3E' }}>
                        Recent Bid Alerts
                    </h2>
                </div>

                <div className="space-y-3">
                    {recentBids.map((bid) => (
                        <div
                            key={bid.id}
                            className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                            <div>
                                <p className="font-semibold" style={{ color: '#333333' }}>{bid.product}</p>
                                <p className="text-sm text-gray-600">Bid by {bid.buyer}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold" style={{ color: '#F39C12' }}>{bid.amount}</p>
                                <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                                    {bid.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="mt-4 w-full py-2 rounded-lg font-semibold text-white transition-colors"
                    style={{ backgroundColor: '#F39C12' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                >
                    View All Bids
                </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#232F3E' }}>
                    Quick Actions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaBox className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">Add Product</p>
                    </button>
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaGavel className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">Review Bids</p>
                    </button>
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaChartLine className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">View Analytics</p>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SellerDashboard;
