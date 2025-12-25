import React from 'react';
import {
    FaTachometerAlt,
    FaShoppingBag,
    FaGavel,
    FaChartLine,
    FaHeart,
    FaUser
} from 'react-icons/fa';

/**
 * BuyerDashboard - Overview page for buyers
 * Shows active bids, recent activity, and quick actions
 */
const BuyerDashboard = () => {
    // Mock data - replace with real data from API/context
    const stats = [
        {
            label: 'Active Bids',
            value: '5',
            icon: <FaGavel />,
            color: '#F39C12'
        },
        {
            label: 'Total Orders',
            value: '12',
            icon: <FaShoppingBag />,
            color: '#3FA9F5'
        },
        {
            label: 'Saved Items',
            value: '18',
            icon: <FaHeart />,
            color: '#E63946'
        },
        {
            label: 'Bid Success Rate',
            value: '68%',
            icon: <FaChartLine />,
            color: '#10B981'
        },
    ];

    const recentActivity = [
        { id: 1, type: 'bid_accepted', product: 'Wireless Headphones', amount: '$280', time: '2 hours ago' },
        { id: 2, type: 'bid_placed', product: 'Smart Watch', amount: '$95', time: '5 hours ago' },
        { id: 3, type: 'order_delivered', product: 'Laptop Stand', amount: '$150', time: '1 day ago' },
    ];

    const getActivityIcon = (type) => {
        switch (type) {
            case 'bid_accepted': return '✓';
            case 'bid_placed': return '📝';
            case 'order_delivered': return '📦';
            default: return '•';
        }
    };

    const getActivityColor = (type) => {
        switch (type) {
            case 'bid_accepted': return '#10B981';
            case 'bid_placed': return '#F39C12';
            case 'order_delivered': return '#3FA9F5';
            default: return '#6B7280';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                    Buyer Dashboard
                </h1>
                <p className="text-gray-600 mt-1">Track your bids, orders, and discover great deals</p>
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
                                style={{ backgroundColor: '#F3F4F6', color: stat.color }}
                            >
                                {stat.icon}
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold" style={{ color: '#333333' }}>
                            {stat.value}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#232F3E' }}>
                    Recent Activity
                </h2>

                <div className="space-y-3">
                    {recentActivity.map((activity) => (
                        <div
                            key={activity.id}
                            className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                                    style={{
                                        backgroundColor: getActivityColor(activity.type) + '20',
                                        color: getActivityColor(activity.type)
                                    }}
                                >
                                    {getActivityIcon(activity.type)}
                                </div>
                                <div>
                                    <p className="font-semibold" style={{ color: '#333333' }}>
                                        {activity.product}
                                    </p>
                                    <p className="text-sm text-gray-600">{activity.time}</p>
                                </div>
                            </div>
                            <p className="font-bold" style={{ color: '#F39C12' }}>
                                {activity.amount}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#232F3E' }}>
                    Quick Actions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaGavel className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">Browse Products</p>
                    </button>
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaShoppingBag className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">View My Bids</p>
                    </button>
                    <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#F39C12] transition-colors text-left">
                        <FaHeart className="text-2xl mb-2" style={{ color: '#3FA9F5' }} />
                        <p className="font-semibold">Saved Items</p>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BuyerDashboard;
