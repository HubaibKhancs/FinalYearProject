import React from 'react';

const View = ({ bidData, onClose }) => {
  if (!bidData) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-600">No bid data available</p>
      </div>
    );
  }

  const formatCategory = (category) => {
    if (!category) return 'N/A';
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

  return (
    <div className="fixed inset-0 z-[9999] overflow-y-auto" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col" style={{ backgroundColor: '#FFFFFF' }}>
          {/* Header */}
          <div className="p-4 sm:p-6 border-b flex items-center justify-between" style={{ borderColor: '#E5E7EB', backgroundColor: '#232F3E' }}>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Bid Details</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              style={{ color: '#FFFFFF' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6" style={{ backgroundColor: '#F9FAFB' }}>
            <div className="space-y-6">
              {/* Product Information */}
              <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Product Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Product/Service Name</label>
                    <p className="mt-1 text-base font-medium" style={{ color: '#333333' }}>{bidData.title || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Category</label>
                    <p className="mt-1 text-base font-medium" style={{ color: '#333333' }}>{formatCategory(bidData.category)}</p>
                  </div>
                  {bidData.subCategory && (
                    <div>
                      <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Sub-Category</label>
                      <p className="mt-1 text-base font-medium" style={{ color: '#333333' }}>{bidData.subCategory}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Quantity Required</label>
                    <p className="mt-1 text-base font-medium" style={{ color: '#333333' }}>{bidData.quantity || 'N/A'}</p>
                  </div>
                  {bidData.location && (
                    <div>
                      <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Location</label>
                      <p className="mt-1 text-base font-medium" style={{ color: '#333333' }}>{bidData.location}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Details */}
              {bidData.details && (
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Additional Details</h3>
                  <p className="text-base whitespace-pre-wrap" style={{ color: '#333333' }}>{bidData.details}</p>
                </div>
              )}
              {bidData.additionalRequirements && (
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Buyer Requirements</h3>
                  <p className="text-base whitespace-pre-wrap" style={{ color: '#333333' }}>{bidData.additionalRequirements}</p>
                </div>
              )}

              {/* Technical Specifications */}
              {bidData.technicalSpecs && Object.keys(bidData.technicalSpecs).length > 0 && (
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(bidData.technicalSpecs).map(([key, value]) => (
                      value && (
                        <div key={key}>
                          <label className="text-sm font-medium capitalize" style={{ color: '#6B7280' }}>
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                          <p className="mt-1 text-base" style={{ color: '#333333' }}>{value}</p>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery & Payment Terms */}
              {(bidData.deliveryDate || bidData.paymentTerms || bidData.deliveryLocation) && (
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Delivery & Payment</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {bidData.deliveryLocation && (
                      <div>
                        <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Delivery Location</label>
                        <p className="mt-1 text-base" style={{ color: '#333333' }}>{bidData.deliveryLocation}</p>
                      </div>
                    )}
                    {bidData.deliveryDate && (
                      <div>
                        <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Delivery Date</label>
                        <p className="mt-1 text-base" style={{ color: '#333333' }}>{bidData.deliveryDate}</p>
                      </div>
                    )}
                    {bidData.paymentTerms && (
                      <div>
                        <label className="text-sm font-medium" style={{ color: '#6B7280' }}>Payment Terms</label>
                        <p className="mt-1 text-base" style={{ color: '#333333' }}>{bidData.paymentTerms}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Attached File */}
              {bidData.file && (
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm" style={{ borderColor: '#E5E7EB', border: '1px solid' }}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4" style={{ color: '#333333' }}>Attached File</h3>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" style={{ color: '#3FA9F5' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span className="text-base" style={{ color: '#333333' }}>
                      {bidData.file.name || 'Attached File'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-6 border-t flex justify-end gap-3" style={{ borderColor: '#E5E7EB', backgroundColor: '#FFFFFF' }}>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: '#E5E7EB', color: '#333333' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#D1D5DB'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#E5E7EB'}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View;

