// Myorderbuyer.jsx
import React from 'react';

const Myorderbuyer = () => {
  const orders = [
    {
      id: 'ORD1234',
      product: 'Wireless Mouse',
      status: 'Delivered',
      date: '2024-12-10',
      amount: '$25.00',
    },
    {
      id: 'ORD5678',
      product: 'Bluetooth Speaker',
      status: 'Pending',
      date: '2024-12-14',
      amount: '$45.00',
    },
    {
      id: 'ORD9101',
      product: 'Gaming Keyboard',
      status: 'Cancelled',
      date: '2024-11-25',
      amount: '$70.00',
    },
  ];

  return (
    <div className="flex-1 min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">My Orders</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs sm:text-sm">Order ID</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs sm:text-sm">Product</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs sm:text-sm">Status</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs sm:text-sm">Date</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs sm:text-sm">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">{order.id}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">{order.product}</td>
                  <td className={`px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap font-semibold text-xs sm:text-sm ${
                    order.status === 'Delivered'
                      ? 'text-green-600'
                      : order.status === 'Pending'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}>
                    {order.status}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">{order.date}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Myorderbuyer;