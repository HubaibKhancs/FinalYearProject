import React from 'react';
import { FaUser, FaStore, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from 'react-icons/fa';

/**
 * SellerProfile - Business details, verification, and settings
 */
const SellerProfile = () => {
    // Mock data - replace with real data from API/context
    const profile = {
        businessName: 'Global Tech Solutions',
        ownerName: 'Alex Thompson',
        email: 'alex@globaltechsolutions.com',
        phone: '+1 (555) 123-4567',
        address: '123 Business Ave, Tech City, TC 12345',
        verified: true,
        memberSince: 'January 2024',
        totalSales: 156,
        rating: 4.8
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#232F3E' }}>
                    Seller Profile
                </h1>
                <p className="text-gray-600 mt-1">Manage your business information and settings</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                        <div
                            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl text-white font-bold"
                            style={{ backgroundColor: '#F39C12' }}
                        >
                            {profile.businessName.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold" style={{ color: '#333333' }}>
                                {profile.businessName}
                            </h2>
                            <p className="text-gray-600">{profile.ownerName}</p>
                            {profile.verified && (
                                <span className="inline-block mt-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                                    ✓ Verified Seller
                                </span>
                            )}
                        </div>
                    </div>
                    <button
                        className="px-4 py-2 rounded-lg font-semibold text-white transition-colors flex items-center gap-2"
                        style={{ backgroundColor: '#F39C12' }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                    >
                        <FaEdit /> Edit Profile
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-200">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-3xl font-bold" style={{ color: '#F39C12' }}>
                            {profile.totalSales}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">Total Sales</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-3xl font-bold" style={{ color: '#F39C12' }}>
                            {profile.rating}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">Rating</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">Member Since</p>
                        <p className="text-lg font-semibold mt-1" style={{ color: '#333333' }}>
                            {profile.memberSince}
                        </p>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold" style={{ color: '#232F3E' }}>
                        Contact Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <FaEnvelope className="text-xl" style={{ color: '#3FA9F5' }} />
                            <div>
                                <p className="text-xs text-gray-600">Email</p>
                                <p className="font-semibold" style={{ color: '#333333' }}>{profile.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <FaPhone className="text-xl" style={{ color: '#3FA9F5' }} />
                            <div>
                                <p className="text-xs text-gray-600">Phone</p>
                                <p className="font-semibold" style={{ color: '#333333' }}>{profile.phone}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg md:col-span-2">
                            <FaMapMarkerAlt className="text-xl" style={{ color: '#3FA9F5' }} />
                            <div>
                                <p className="text-xs text-gray-600">Business Address</p>
                                <p className="font-semibold" style={{ color: '#333333' }}>{profile.address}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-bold mb-4" style={{ color: '#232F3E' }}>
                    Account Settings
                </h3>
                <div className="space-y-3">
                    <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                        <p className="font-semibold" style={{ color: '#333333' }}>Change Password</p>
                        <p className="text-sm text-gray-600">Update your account password</p>
                    </button>
                    <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                        <p className="font-semibold" style={{ color: '#333333' }}>Notification Preferences</p>
                        <p className="text-sm text-gray-600">Manage email and push notifications</p>
                    </button>
                    <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                        <p className="font-semibold" style={{ color: '#333333' }}>Payment Methods</p>
                        <p className="text-sm text-gray-600">Manage your payment and payout options</p>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SellerProfile;
