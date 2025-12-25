import React from 'react';

/**
 * SidebarSection - Groups related navigation items with optional title
 * 
 * @param {Object} props
 * @param {string} props.title - Optional section title
 * @param {React.ReactNode} props.children - Navigation items
 * @param {boolean} props.divider - Show divider above section
 */
const SidebarSection = ({ title, children, divider = false }) => {
    return (
        <div className="mb-4">
            {divider && <hr className="my-4 border-gray-200" />}

            {title && (
                <h3
                    className="text-xs font-semibold uppercase tracking-wider mb-3 px-2"
                    style={{ color: '#6B7280' }}
                >
                    {title}
                </h3>
            )}

            <ul className="space-y-1.5">
                {children}
            </ul>
        </div>
    );
};

export default SidebarSection;
