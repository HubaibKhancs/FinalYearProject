import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Analyticsbuyer = () => {
  return (
    <div className="flex">
      {/* Main Content */}
      <div className="flex-1 min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
        <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Buyer Analytics Dashboard</h1>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-lg p-3 sm:p-4 shadow text-center">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500">Total Purchases</h3>
            <p className="text-lg sm:text-xl font-bold mt-1">128</p>
          </div>
          <div className="bg-white rounded-lg p-3 sm:p-4 shadow text-center">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500">Total Spent</h3>
            <p className="text-lg sm:text-xl font-bold mt-1">$3,670</p>
          </div>
          <div className="bg-white rounded-lg p-3 sm:p-4 shadow text-center">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500">Favorite Category</h3>
            <p className="text-lg sm:text-xl font-bold mt-1">Electronics</p>
          </div>
          <div className="bg-white rounded-lg p-3 sm:p-4 shadow text-center">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500">Orders This Month</h3>
            <p className="text-lg sm:text-xl font-bold mt-1">17</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {/* Purchase Trend Chart */}
          <div className="bg-white rounded-lg shadow p-3 sm:p-4">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Purchases Over Last 6 Months</h2>
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[
                  { name: 'Jan', purchases: 12 },
                  { name: 'Feb', purchases: 18 },
                  { name: 'Mar', purchases: 22 },
                  { name: 'Apr', purchases: 19 },
                  { name: 'May', purchases: 25 },
                  { name: 'Jun', purchases: 32 }
                ]}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="purchases" stroke="#6366f1" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Spending by Category */}
          <div className="bg-white rounded-lg shadow p-3 sm:p-4">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Spending by Category</h2>
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Electronics', value: 1450 },
                  { name: 'Clothing', value: 820 },
                  { name: 'Books', value: 600 },
                  { name: 'Home', value: 800 }
                ]}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <h2 className="text-base sm:text-lg font-semibold p-3 sm:p-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">#8432</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">Wireless Mouse</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">2025-06-15</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">$29.99</td>
                </tr>
                <tr>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">#8427</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">Bluetooth Speaker</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">2025-06-12</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">$89.00</td>
                </tr>
                <tr>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">#8409</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">Cotton Hoodie</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">2025-06-10</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm whitespace-nowrap">$45.50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analyticsbuyer;