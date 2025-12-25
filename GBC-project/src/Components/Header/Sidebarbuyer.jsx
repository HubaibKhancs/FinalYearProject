import React from 'react';
import {
  FaTachometerAlt,
  FaShoppingBag,
  FaGavel,
  FaChartLine,
  FaHeart,
  FaUser,
  FaSignOutAlt
} from 'react-icons/fa';
import SidebarLayout from '../Sidebar/SidebarLayout';
import SidebarNavItem from '../Sidebar/SidebarNavItem';
import SidebarSection from '../Sidebar/SidebarSection';

/**
 * Sidebarbuyer - Buyer Central Navigation
 * Restructured with reusable components and bid-tracking workflow
 */
const Sidebarbuyer = () => {
  return (
    <SidebarLayout title="Buyer Central">
      <SidebarSection>
        {/* Dashboard - Overview */}
        <SidebarNavItem
          to="/buyeradmin/dashboard"
          icon={<FaTachometerAlt />}
          label="Dashboard"
        />

        {/* My Orders - Order history */}
        <SidebarNavItem
          to="/buyeradmin/myordersbuyer"
          icon={<FaShoppingBag />}
          label="My Orders"
        />

        {/* My Bids - Core bidding feature (highlighted) */}
        <SidebarNavItem
          to="/buyeradmin/my-bids"
          icon={<FaGavel />}
          label="My Bids"
          highlight={true}
          badge={5} // Example badge - replace with real data
        />

        {/* Analytics - Bid success insights */}
        <SidebarNavItem
          to="/buyeradmin/analyticsbuyer"
          icon={<FaChartLine />}
          label="Analytics"
        />

        {/* Saved - Saved products and sellers */}
        <SidebarNavItem
          to="/buyeradmin/saved"
          icon={<FaHeart />}
          label="Saved"
        />

        {/* Profile - Account settings */}
        <SidebarNavItem
          to="/buyeradmin/profilebuyer"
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

export default Sidebarbuyer;
