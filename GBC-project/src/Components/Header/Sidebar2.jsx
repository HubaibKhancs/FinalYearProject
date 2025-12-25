import React from 'react';
import {
  FaTachometerAlt,
  FaBox,
  FaGavel,
  FaShoppingCart,
  FaUsers,
  FaChartLine,
  FaUser,
  FaSignOutAlt
} from 'react-icons/fa';
import SidebarLayout from '../Sidebar/SidebarLayout';
import SidebarNavItem from '../Sidebar/SidebarNavItem';
import SidebarSection from '../Sidebar/SidebarSection';

/**
 * Sidebar2 - Seller Panel Navigation
 * Restructured with reusable components and bid-driven workflow
 */
const Sidebar2 = () => {
  return (
    <SidebarLayout title="Seller Panel">
      <SidebarSection>
        {/* Dashboard - Overview */}
        <SidebarNavItem
          to="/selleradmin/dashboard"
          icon={<FaTachometerAlt />}
          label="Dashboard"
        />

        {/* Products - Manage listings */}
        <SidebarNavItem
          to="/selleradmin/products"
          icon={<FaBox />}
          label="Products"
        />

        {/* Incoming Bids - Core bidding feature (highlighted) */}
        <SidebarNavItem
          to="/selleradmin/incoming-bids"
          icon={<FaGavel />}
          label="Incoming Bids"
          highlight={true}
          badge={8} // Example badge - replace with real data
        />

        {/* Orders - Accepted bids converted to orders */}
        <SidebarNavItem
          to="/selleradmin/orders"
          icon={<FaShoppingCart />}
          label="Orders"
        />

        {/* Customers - Buyer relationships */}
        <SidebarNavItem
          to="/selleradmin/customers"
          icon={<FaUsers />}
          label="Customers"
        />

        {/* Analytics - Performance insights */}
        <SidebarNavItem
          to="/selleradmin/analytics"
          icon={<FaChartLine />}
          label="Analytics"
        />

        {/* Profile - Business details and settings */}
        <SidebarNavItem
          to="/selleradmin/profile"
          icon={<FaUser />}
          label="Profile"
        />
      </SidebarSection>

      {/* Logout Section */}
      <SidebarSection divider={true}>
        <SidebarNavItem
          to="/login"
          icon={<FaSignOutAlt />}
          label="Logout"
          isLogout={true}
        />
      </SidebarSection>
    </SidebarLayout>
  );
};

export default Sidebar2;
