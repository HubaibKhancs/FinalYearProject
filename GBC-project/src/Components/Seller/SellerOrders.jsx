import React, { useState } from 'react';
import { FaBox, FaShippingFast, FaCheckCircle, FaClock, FaSearch } from 'react-icons/fa';

/**
 * SellerOrders - Manage orders (accepted bids converted to orders)
 */
const SellerOrders = () => {
    const [filter, setFilter] = useState('all'); // all, pending, shipped, completed

    // Mock data - replace with real data from API/context
    const orders = [
        {
            id: 'ORD-001',
            productName: 'Smart Watch',
            buyer: 'Mike Johnson',
            amount: 95,
            quantity: 1,
            status: 'completed',
            orderDate: '2025-12-15',
            shippedDate: '2025-12-16',
            deliveredDate: '2025-12-18'
        },
        {
            id: 'ORD-002',
            productName: 'Premium Laptop Stand',
            buyer: 'John Doe',
            amount: 150,
            quantity: 2,
            status: 'shipped',
            orderDate: '2025-12-18',
            shippedDate: '2025-12-19',
            deliveredDate: null
        },
        {
            id: 'ORD-003',
            productName: 'Wireless Headphones',
            buyer: 'Jane Smith',
            amount: 280,
            quantity: 1,
            status: 'pending',
            orderDate: '2025-12-20',
            shippedDate: null,
            deliveredDate: null
        },
    ];

    const filteredOrders = filter === 'all'
        ? orders
        : orders.filter(order => order.status === filter);

    const getStatusInfo = (status) => {
        const statusConfig = {
            pending: {
                icon: <FaClock />,
                color: '#F39C12',
                bgColor: '#FEF3C7',
                label: 'Pending Shipment'
            },
            shipped: {
                icon: <FaShippingFast />,
                color: '#3FA9F5',
                bgColor: '#DBEAFE',
                label: 'Shipped'
            },
            completed: {
                icon: <FaCheckCircle />,
                color: '#10B981',
                bgColor: '#D1FAE5',
                label: 'Completed'
            }
        };
        return statusConfig[status];
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                    Orders
                </h1>
                <p className="text-gray-600 mt-1">Manage your accepted bids and orders</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                        {orders.filter(o => o.status === 'pending').length}
                    </p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Shipped</p>
                    <p className="text-2xl font-bold" style={{ color: '#3FA9F5' }}>
                        {orders.filter(o => o.status === 'shipped').length}
                    </p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm text-gray-600">Completed</p>
                    <p className="text-2xl font-bold text-green-600">
                        {orders.filter(o => o.status === 'completed').length}
                    </p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
                {['all', 'pending', 'shipped', 'completed'].map((tab) => (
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
                    </button>
                ))}
            </div>

            {/* Orders List */}
            <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
                        <FaBox className="text-5xl mx-auto mb-4 text-gray-300" />
                        <p className="text-gray-600">No {filter !== 'all' ? filter : ''} orders found</p>
                    </div>
                ) : (
                    filteredOrders.map((order) => {
                        const statusInfo = getStatusInfo(order.status);
                        return (
                            <div
                                key={order.id}
                                className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow"
                            >
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                    {/* Order Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-bold text-lg" style={{ color: '#333333' }}>
                                                {order.productName}
                                            </h3>
                                            <span
                                                className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                                                style={{
                                                    backgroundColor: statusInfo.bgColor,
                                                    color: statusInfo.color
                                                }}
                                            >
                                                {statusInfo.icon}
                                                {statusInfo.label}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                                            <div>
                                                <p className="text-gray-600">Order ID</p>
                                                <p className="font-semibold">{order.id}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-600">Buyer</p>
                                                <p className="font-semibold">{order.buyer}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-600">Quantity</p>
                                                <p className="font-semibold">{order.quantity}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-600">Order Date</p>
                                                <p className="font-semibold">{order.orderDate}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Amount & Action */}
                                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
                                        <div className="text-left sm:text-right">
                                            <p className="text-sm text-gray-600">Total Amount</p>
                                            <p className="text-2xl font-bold" style={{ color: '#F39C12' }}>
                                                ${order.amount * order.quantity}
                                            </p>
                                        </div>
                                        {order.status === 'pending' && (
                                            <button
                                                className="px-4 py-2 rounded-lg font-semibold text-white transition-colors"
                                                style={{ backgroundColor: '#3FA9F5' }}
                                                onMouseEnter={(e) => e.target.style.backgroundColor = '#2E8BC0'}
                                                onMouseLeave={(e) => e.target.style.backgroundColor = '#3FA9F5'}
                                            >
                                                Mark as Shipped
                                            </button>
                                        )}
                                        {order.status === 'shipped' && (
                                            <button className="px-4 py-2 rounded-lg font-semibold border-2 border-gray-300 text-gray-700 hover:border-gray-400 transition-colors">
                                                Track Shipment
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default SellerOrders;
