import React from 'react';
import { FaStar, FaCheckCircle, FaUser } from 'react-icons/fa';
import { FALLBACK_IMAGE } from '../../../../data/sportsOutdoors';

function SellerInfo({ seller }) {
  if (!seller) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-lg">
      <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Seller Information</h3>
      
      <div className="flex items-start gap-3 mb-3">
        {/* Profile Image */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-[#F3F4F6] border border-[#E5E7EB]">
            <img
              src={seller.profileImage || FALLBACK_IMAGE}
              alt={seller.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = FALLBACK_IMAGE;
              }}
            />
          </div>
          {seller.verified && (
            <div className="absolute -bottom-0.5 -right-0.5 bg-[#3FA9F5] rounded-full p-0.5">
              <FaCheckCircle className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        {/* Seller Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1.5">
            <h4 className="text-sm font-semibold text-[#333333] truncate">
              {seller.name}
            </h4>
            {seller.verified && (
              <span className="text-xs text-[#3FA9F5] font-medium flex items-center gap-0.5 flex-shrink-0">
                <FaCheckCircle className="w-2.5 h-2.5" />
                <span className="hidden sm:inline">Verified</span>
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(seller.rating || 0)
                      ? 'text-[#F39C12] fill-current'
                      : 'text-[#E5E7EB]'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#6B7280]">
              {seller.rating?.toFixed(1) || '0.0'}
            </span>
          </div>

          {/* Member Since & Sales */}
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span>Since {seller.memberSince || '2020'}</span>
            <span>•</span>
            <span><span className="font-semibold text-[#333333]">{seller.totalSales || 0}</span> sold</span>
          </div>
        </div>
      </div>

      {/* Seller Stats */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-[#E5E7EB]">
        <div className="text-center p-3 bg-gradient-to-br from-[#F39C12]/10 to-[#F39C12]/5 rounded-lg border border-[#F39C12]/20">
          <p className="text-2xl font-extrabold text-[#F39C12]">{seller.rating?.toFixed(1) || '0.0'}</p>
          <p className="text-sm font-semibold text-[#6B7280] mt-1">Rating</p>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-[#3FA9F5]/10 to-[#3FA9F5]/5 rounded-lg border border-[#3FA9F5]/20">
          <p className="text-2xl font-extrabold text-[#3FA9F5]">{seller.totalSales || 0}</p>
          <p className="text-sm font-semibold text-[#6B7280] mt-1">Sales</p>
        </div>
      </div>
    </div>
  );
}

export default SellerInfo;

