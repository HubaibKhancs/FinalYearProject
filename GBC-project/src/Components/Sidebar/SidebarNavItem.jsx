import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * SidebarNavItem - Reusable navigation item component
 * 
 * @param {Object} props
 * @param {string} props.to - Route path
 * @param {React.ReactNode} props.icon - Icon component
 * @param {string} props.label - Display label
 * @param {number} props.badge - Optional badge count (e.g., for notifications)
 * @param {boolean} props.highlight - Whether to highlight this item (for priority features)
 * @param {Function} props.closeSidebar - Function to close sidebar on mobile
 * @param {boolean} props.isLogout - Special styling for logout button
 */
const SidebarNavItem = ({
    to,
    icon,
    label,
    badge,
    highlight = false,
    closeSidebar,
    isLogout = false
}) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    const baseClasses = "flex items-center justify-between gap-2 p-2.5 sm:p-3 rounded-lg cursor-pointer transition-all duration-200 text-sm sm:text-base font-medium";

    const activeClasses = isActive
        ? "text-white shadow-md"
        : "hover:bg-gray-50";

    const logoutClasses = isLogout
        ? "text-red-500 hover:bg-red-50 hover:text-red-600"
        : isActive
            ? ""
            : "text-gray-700";

    const highlightClasses = highlight && !isActive
        ? "border-l-4 pl-2"
        : "";

    const getBackgroundColor = () => {
        if (isLogout) return '';
        if (isActive) return '#F39C12'; // Primary color
        return '';
    };

    const getBorderColor = () => {
        if (highlight && !isActive) return '#F39C12'; // Primary color for highlight
        return 'transparent';
    };

    const handleClick = () => {
        if (closeSidebar) {
            closeSidebar();
        }
    };

    const content = (
        <>
            <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="text-lg sm:text-xl flex-shrink-0">
                    {icon}
                </span>
                <span className="truncate">{label}</span>
            </div>
            {badge !== undefined && badge > 0 && (
                <span
                    className="px-2 py-0.5 text-xs font-semibold rounded-full text-white min-w-[20px] text-center"
                    style={{ backgroundColor: '#E63946' }}
                >
                    {badge > 99 ? '99+' : badge}
                </span>
            )}
        </>
    );

    if (isLogout) {
        return (
            <li
                className={`${baseClasses} ${logoutClasses}`}
                onClick={handleClick}
            >
                {content}
            </li>
        );
    }

    return (
        <li
            className={`${baseClasses} ${activeClasses} ${logoutClasses} ${highlightClasses}`}
            style={{
                backgroundColor: getBackgroundColor(),
                borderLeftColor: getBorderColor()
            }}
            onClick={handleClick}
        >
            <Link to={to} className="flex items-center justify-between gap-2 w-full">
                {content}
            </Link>
        </li>
    );
};

export default SidebarNavItem;
