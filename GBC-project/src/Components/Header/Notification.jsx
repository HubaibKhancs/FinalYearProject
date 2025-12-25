import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBidContext } from '../../Context/BidContext';
import View from './View';

export default function Notification() {
  const navigate = useNavigate();
  const { notifications, markAsRead, updateNotificationStatus } = useBidContext();
  const [selectedBid, setSelectedBid] = useState(null);
  const [showView, setShowView] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  // Format time display
  const formatTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    try {
      const now = new Date();
      const time = new Date(timestamp);
      if (isNaN(time.getTime())) return 'Just now';
      const diffMs = now - time;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
      if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
      if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
      return time.toLocaleDateString();
    } catch (e) {
      return 'Just now';
    }
  };

  // Format category name
  const formatCategory = (category) => {
    if (!category) return 'Other';
    const categoryMap = {
      electronics: 'Electronics & IT Equipment',
      medical: 'Medical Supplies & Equipment',
      construction: 'Construction Materials',
      vehicle: 'Vehicles & Transportation',
      furniture: 'Office Furniture',
      it: 'IT Services & Software',
      office: 'Office Supplies',
      agriculture: 'Agricultural Products',
      textile: 'Textiles & Garments',
      chemical: 'Chemicals & Raw Materials',
      energy: 'Energy & Power Equipment',
      telecom: 'Telecommunications',
      education: 'Educational Materials',
      other: 'Other'
    };
    return categoryMap[category] || category;
  };

  const getScopeLabel = (notification) => {
    const scope = notification.targetScope || notification.bidData?.targetScope;
    const count = notification.eligibleSellerCount || notification.bidData?.eligibleSellerCount || 0;
    if (scope === 'relevant-sellers') {
      return `Relevant sellers (${count})`;
    }
    return 'This seller only';
  };

  // Get status badge color
  const getStatusBadgeStyle = (status) => {
    const styles = {
      New: { backgroundColor: '#3FA9F5', color: '#FFFFFF' },
      Pending: { backgroundColor: '#F39C12', color: '#FFFFFF' },
      Accept: { backgroundColor: '#10B981', color: '#FFFFFF' },
      Closed: { backgroundColor: '#6B7280', color: '#FFFFFF' },
    };
    return styles[status] || styles.New;
  };

  // Filter notifications
  const filteredNotifications = filterStatus === 'All' 
    ? notifications 
    : notifications.filter(n => n.status === filterStatus);

  // Handle view action
  const handleView = (notification) => {
    setSelectedBid(notification.bidData);
    setShowView(true);
    markAsRead(notification.id);
  };

  // Handle chat action
  const handleChat = (notification) => {
    markAsRead(notification.id);
    navigate('/messaging', { state: { notificationId: notification.id } });
  };

  // Handle accept/reject (future feature)
  const handleAccept = (notificationId) => {
    updateNotificationStatus(notificationId, 'Accept');
    // Future: Add accept logic
  };

  const handleReject = (notificationId) => {
    updateNotificationStatus(notificationId, 'Closed');
    // Future: Add reject logic
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2" style={{ color: '#333333' }}>
            Notifications
          </h1>
          <p className="text-sm sm:text-base" style={{ color: '#6B7280' }}>
            Manage your bid requests and responses
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b" style={{ borderColor: '#E5E7EB' }}>
          {['All', 'New', 'Pending', 'Accept', 'Closed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className="px-4 py-2 text-sm sm:text-base font-medium transition-colors relative"
              style={{
                color: filterStatus === status ? '#F39C12' : '#6B7280',
                borderBottom: filterStatus === status ? '2px solid #F39C12' : '2px solid transparent',
              }}
            >
              {status}
              {status !== 'All' && (
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: '#E5E7EB', color: '#333333' }}>
                  {notifications.filter(n => n.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className="bg-white rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md"
                style={{ borderColor: '#E5E7EB' }}
              >
                <div className="p-4 sm:p-6">
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold" style={{ color: '#333333' }}>
                          {notification.productName}
                        </h3>
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={getStatusBadgeStyle(notification.status)}
                        >
                          {notification.status}
                        </span>
                      </div>
                      
                      {/* Category Tags */}
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-medium" style={{ color: '#6B7280' }}>Product:</span>
                          <span style={{ color: '#333333' }}>{notification.productName}</span>
                        </div>
                        <span style={{ color: '#E5E7EB' }}>|</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium" style={{ color: '#6B7280' }}>Category:</span>
                          <span style={{ color: '#333333' }}>{formatCategory(notification.category)}</span>
                        </div>
                        <span style={{ color: '#E5E7EB' }}>|</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium" style={{ color: '#6B7280' }}>Scope:</span>
                        <span style={{ color: '#333333' }}>{getScopeLabel(notification)}</span>
                      </div>
                      <span style={{ color: '#E5E7EB' }}>|</span>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" style={{ color: '#6B7280' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span style={{ color: '#6B7280' }}>{formatTime(notification.timestamp)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleView(notification)}
                        className="p-2 sm:p-3 rounded-lg transition-colors hover:bg-gray-100"
                        style={{ color: '#3FA9F5' }}
                        title="View Form"
                      >
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleChat(notification)}
                        className="p-2 sm:p-3 rounded-lg transition-colors hover:bg-gray-100"
                        style={{ color: '#3FA9F5' }}
                        title="Chat"
                      >
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-4 border-t" style={{ borderColor: '#E5E7EB' }}>
                    {notification.bidData?.quantity && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#F3F4F6', color: '#333333' }}>
                        Qty: {notification.bidData.quantity}
                      </span>
                    )}
                    {notification.bidData?.additionalRequirements && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#FFF6E7', color: '#8C5A0F' }}>
                        Requirements provided
                      </span>
                    )}
                    <button
                      onClick={() => handleView(notification)}
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      style={{ backgroundColor: '#3FA9F5', color: '#FFFFFF' }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#2E8DD8'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = '#3FA9F5'}
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleChat(notification)}
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-colors border"
                      style={{ borderColor: '#3FA9F5', color: '#3FA9F5', backgroundColor: '#FFFFFF' }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#3FA9F5';
                        e.target.style.color = '#FFFFFF';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#FFFFFF';
                        e.target.style.color = '#3FA9F5';
                      }}
                    >
                      Chat
                    </button>
                    {(notification.status === 'New' || notification.status === 'Pending') && (
                      <>
                        <button
                          onClick={() => handleAccept(notification.id)}
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          style={{ backgroundColor: '#F39C12', color: '#FFFFFF' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(notification.id)}
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors border"
                          style={{ borderColor: '#E63946', color: '#E63946', backgroundColor: '#FFFFFF' }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#E63946';
                            e.target.style.color = '#FFFFFF';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#FFFFFF';
                            e.target.style.color = '#E63946';
                          }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl p-8 sm:p-12 text-center shadow-sm border" style={{ borderColor: '#E5E7EB' }}>
              <svg
                className="mx-auto h-12 w-12 sm:h-16 sm:w-16"
                style={{ color: '#6B7280' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <h3 className="mt-4 text-lg sm:text-xl font-semibold" style={{ color: '#333333' }}>
                No notifications
              </h3>
              <p className="mt-2 text-sm sm:text-base" style={{ color: '#6B7280' }}>
                {filterStatus === 'All' 
                  ? "You'll see new bid requests here when they arrive."
                  : `No ${filterStatus.toLowerCase()} notifications.`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* View Modal */}
      {showView && selectedBid && (
        <View bidData={selectedBid} onClose={() => { setShowView(false); setSelectedBid(null); }} />
      )}
    </div>
  );
}
