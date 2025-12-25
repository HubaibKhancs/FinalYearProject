import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

/**
 * SidebarLayout - Responsive wrapper component for sidebar navigation
 * Handles desktop (fixed), tablet (collapsible), and mobile (drawer) layouts
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Navigation items to render in sidebar
 * @param {string} props.title - Panel title (e.g., "Seller Panel", "Buyer Central")
 * @param {string} props.bgColor - Background color for main content area
 */
const SidebarLayout = ({ children, title, bgColor = '#F3F4F6' }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeSidebar = () => setSidebarOpen(false);
    const openSidebar = () => setSidebarOpen(true);

    return (
        <div className="flex relative">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={closeSidebar}
                    aria-label="Close sidebar overlay"
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed lg:static inset-y-0 left-0 z-50 lg:z-auto w-64 h-screen bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                    }`}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#3FA9F5' }}>
                        {title}
                    </h2>
                    <button
                        onClick={closeSidebar}
                        className="lg:hidden text-gray-600 hover:text-gray-800 p-1 transition-colors"
                        aria-label="Close sidebar"
                    >
                        <FaTimes size={20} />
                    </button>
                </div>

                {/* Sidebar Content - Scrollable */}
                <div className="overflow-y-auto h-[calc(100vh-80px)] p-4 sm:p-5">
                    {React.Children.map(children, child =>
                        React.cloneElement(child, { closeSidebar })
                    )}
                </div>
            </div>

            {/* Page Content */}
            <div
                className="flex-1 lg:ml-0 w-full min-h-screen"
                style={{ backgroundColor: bgColor }}
            >
                {/* Mobile Menu Button */}
                <div className="lg:hidden p-3 sm:p-4">
                    <button
                        onClick={openSidebar}
                        className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                        aria-label="Open sidebar"
                    >
                        <FaBars size={20} className="text-gray-600" />
                    </button>
                </div>

                {/* Page Content */}
                <div className="p-3 sm:p-4 md:p-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default SidebarLayout;
