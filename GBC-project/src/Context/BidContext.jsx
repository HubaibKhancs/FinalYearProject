import React, { createContext, useContext, useState, useCallback } from 'react';

const BidContext = createContext();

export const useBidContext = () => {
  const context = useContext(BidContext);
  if (!context) {
    throw new Error('useBidContext must be used within a BidProvider');
  }
  return context;
};

export const BidProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [bids, setBids] = useState([]);

  // Add a new notification when a bid is submitted
  const addNotification = useCallback((bidData) => {
    const newNotification = {
      id: Date.now(),
      bidId: bidData.id || Date.now(),
      productName: bidData.title || 'Untitled Product',
      category: bidData.category || 'Other',
      subCategory: bidData.subCategory || '',
      targetScope: bidData.targetScope || 'single-seller',
      eligibleSellerCount: bidData.eligibleSellerCount || 0,
      status: 'New',
      time: 'Just now',
      timestamp: new Date().toISOString(),
      bidData: bidData,
      buyerName: bidData.buyerName || 'Buyer',
    };

    setNotifications((prev) => [newNotification, ...prev]);
    setBids((prev) => [bidData, ...prev]);
    
    return newNotification;
  }, []);

  // Update notification status
  const updateNotificationStatus = useCallback((notificationId, newStatus) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, status: newStatus } : notif
      )
    );
  }, []);

  // Get bid by ID
  const getBidById = useCallback((bidId) => {
    return bids.find((bid) => bid.id === bidId);
  }, [bids]);

  // Mark notification as read
  const markAsRead = useCallback((notificationId) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, status: notif.status === 'New' ? 'Pending' : notif.status } : notif
      )
    );
  }, []);

  const value = {
    notifications,
    bids,
    addNotification,
    updateNotificationStatus,
    getBidById,
    markAsRead,
  };

  return <BidContext.Provider value={value}>{children}</BidContext.Provider>;
};

