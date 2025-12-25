import React, { useMemo, useState } from 'react';
import { useBidContext } from '../../Context/BidContext';
import { findRelevantSellers, normalizeProduct } from '../../utils/bidMatching';

const primary = '#F39C12';
const primaryHover = '#d68910';
const secondary = '#3FA9F5';
const muted = '#6B7280';
const text = '#333333';
const border = '#E5E7EB';
const danger = '#E63946';
const background = '#F3F4F6';

const determineTopCategory = (productId) => {
  if (!productId) return '';
  if (productId.startsWith('el-')) return 'Electronics';
  if (productId.startsWith('hl-')) return 'Home & Living';
  if (productId.startsWith('bc-')) return 'Beauty & Care';
  if (productId.startsWith('so-')) return 'Sports & Outdoors';
  if (productId.startsWith('gr-')) return 'Groceries';
  if (productId.startsWith('fa-')) return 'Fashion';
  return '';
};

const BidModal = ({ product, seller, onClose }) => {
  const { addNotification } = useBidContext();
  const [mode, setMode] = useState('single'); // single | relevant
  const [quantity, setQuantity] = useState('');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const normalizedProduct = useMemo(() => {
    const topCategory = product?.topCategory || determineTopCategory(product?.id);
    return {
      ...normalizeProduct(product),
      topCategory,
    };
  }, [product]);

  const relevant = useMemo(
    () => findRelevantSellers(normalizedProduct),
    [normalizedProduct]
  );

  const showBuyNowHint = quantity && Number(quantity) > 0 && Number(quantity) < 3;
  const isBulkInvalid = quantity && Number(quantity) < 5;

  const handleSubmit = () => {
    setError('');
    setSuccess('');

    const qty = Number(quantity);
    if (!qty || Number.isNaN(qty)) {
      setError('Enter a valid quantity.');
      return;
    }
    if (qty < 5) {
      setError('Bids are allowed only for bulk orders (5+ units).');
      return;
    }
    if (mode === 'relevant' && relevant.sellers.length === 0) {
      setError('No matching sellers found for this product. Try “This seller only”.');
      return;
    }

    const notifiedSellerIds =
      mode === 'single'
        ? [seller?.id].filter(Boolean)
        : relevant.sellers.map((s) => s.id);

    const bidData = {
      id: Date.now(),
      productId: normalizedProduct.id,
      title: normalizedProduct.title,
      category: normalizedProduct.category,
      subCategory: normalizedProduct.subCategory,
      topCategory: normalizedProduct.topCategory,
      quantity: qty,
      details: normalizedProduct.details,
      additionalRequirements: requirements.trim(),
      targetScope: mode === 'single' ? 'single-seller' : 'relevant-sellers',
      notifiedSellerIds,
      eligibleSellerCount: notifiedSellerIds.length,
      attributes: normalizedProduct.attributes,
      productImage: normalizedProduct.image,
      submittedAt: new Date().toISOString(),
    };

    addNotification(bidData);
    setSuccess('You have successfully submitted a bid.');
    setTimeout(() => {
      onClose?.();
    }, 700);
  };

  const submitDisabled = !quantity || Number(quantity) < 5 || (mode === 'relevant' && relevant.sellers.length === 0);

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center px-2 sm:px-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3" style={{ backgroundColor: '#232F3E' }}>
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#F3F4F6' }}>Submit a bid</p>
            <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">{normalizedProduct.title}</h3>
            <p className="text-[11px] font-medium" style={{ color: '#cfd4dc' }}>
              Step 1: choose recipients · Step 2: qty (5+) · Step 3: requirements
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            style={{ color: '#F3F4F6' }}
            aria-label="Close bid modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3" style={{ backgroundColor: background }}>
          {/* Product chip */}
          <div className="bg-white border rounded-xl p-3 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" style={{ borderColor: border }}>
            <div className="space-y-1">
              <p className="text-[12px] font-semibold uppercase tracking-wide" style={{ color: muted }}>Product</p>
              <p className="text-base font-semibold" style={{ color: text }}>{normalizedProduct.title}</p>
              <p className="text-sm" style={{ color: muted }}>{normalizedProduct.topCategory || 'N/A'} · {normalizedProduct.category}</p>
            </div>
            <div className="text-sm font-semibold px-3 py-1.5 rounded-lg border self-start sm:self-center" style={{ borderColor: secondary, color: secondary, backgroundColor: '#EBF5FF' }}>
              Auto-filled from product page
            </div>
          </div>

          {/* Selection */}
          <div className="bg-white border rounded-xl p-3 shadow-sm space-y-3" style={{ borderColor: border }}>
            <p className="text-sm font-semibold" style={{ color: text }}>Where to send this bid?</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              <button
                onClick={() => setMode('single')}
                className={`w-full text-left p-3 rounded-xl border transition-all ${mode === 'single' ? 'shadow-md' : 'shadow-sm'}`}
                style={{ borderColor: mode === 'single' ? secondary : border, backgroundColor: mode === 'single' ? '#EBF5FF' : '#FFFFFF' }}
              >
                <p className="text-sm sm:text-base font-semibold" style={{ color: text }}>This seller only</p>
                <p className="text-xs sm:text-sm mt-1" style={{ color: muted }}>Faster response from current seller.</p>
              </button>
              <button
                onClick={() => setMode('relevant')}
                className={`w-full text-left p-3 rounded-xl border transition-all ${mode === 'relevant' ? 'shadow-md' : 'shadow-sm'}`}
                style={{ borderColor: mode === 'relevant' ? primary : border, backgroundColor: mode === 'relevant' ? '#FFF6E7' : '#FFFFFF' }}
              >
                <p className="text-sm sm:text-base font-semibold" style={{ color: text }}>All relevant sellers</p>
                <p className="text-xs sm:text-sm mt-1" style={{ color: muted }}>
                  {relevant.sellers.length > 0
                    ? `Notifying ${relevant.sellers.length} matched sellers.`
                    : 'We auto-match by category & specs.'}
                </p>
              </button>
            </div>
          </div>

          {mode === 'relevant' && (
            <div className="bg-white border rounded-xl p-3 shadow-sm" style={{ borderColor: border }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold" style={{ color: text }}>
                  Eligible sellers ({relevant.sellers.length})
                </p>
                <p className="text-[11px] font-semibold uppercase" style={{ color: muted }}>Spam-safe</p>
              </div>
              {relevant.sellers.length ? (
                <div className="flex flex-wrap gap-2">
                  {relevant.sellers.slice(0, 6).map((s) => (
                    <span
                      key={s.id}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                      style={{ borderColor: secondary, color: secondary, backgroundColor: '#EBF5FF' }}
                    >
                      {s.name}
                    </span>
                  ))}
                  {relevant.sellers.length > 6 && (
                    <span className="text-[11px] font-semibold px-2 py-1" style={{ color: muted }}>
                      +{relevant.sellers.length - 6} more
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs sm:text-sm" style={{ color: muted }}>
                  We will notify only sellers that match this category and attributes. Unrelated sellers will not be pinged.
                </p>
              )}
            </div>
          )}

          {/* Form */}
          <div className="bg-white border rounded-xl p-3 shadow-sm space-y-3" style={{ borderColor: border }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
              <div>
                <label className="text-sm font-semibold block mb-1" style={{ color: text }}>
                  Quantity (bulk only)
                </label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full p-3 rounded-lg border outline-none focus:ring-2"
                  style={{ borderColor: border, color: text, backgroundColor: '#FFFFFF' }}
                  placeholder="e.g. 10"
                  autoFocus
                />
                {showBuyNowHint && (
                  <p className="text-[11px] mt-1 font-medium" style={{ color: secondary }}>
                    For 1–2 units, use Buy Now instead of bidding.
                  </p>
                )}
                {isBulkInvalid && (
                  <p className="text-[11px] mt-1 font-semibold" style={{ color: danger }}>
                    Minimum bid quantity is 5 units.
                  </p>
                )}
              </div>
              <div className="bg-[#FFFBF5] border rounded-lg p-3 text-sm" style={{ borderColor: '#FDE6C6', color: '#8C5A0F' }}>
                <p className="font-semibold mb-1">Quick guide</p>
                <ul className="list-disc list-inside space-y-1 text-[13px]">
                  <li>Bulk only: 5+ units.</li>
                  <li>Be specific on specs, delivery, payment.</li>
                  <li>We auto-route to the right sellers.</li>
                </ul>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold block mb-1" style={{ color: text }}>
                Additional requirements (optional)
              </label>
              <textarea
                rows="3"
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full p-3 rounded-lg border outline-none focus:ring-2"
                style={{ borderColor: border, color: text, backgroundColor: '#FFFFFF' }}
                placeholder="Delivery timeline, specs, certifications, packaging, etc."
              />
            </div>
          </div>

          {/* Feedback */}
          {error && (
            <div className="p-3 rounded-lg border" style={{ backgroundColor: '#FFF5F5', borderColor: danger, color: danger }}>
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-lg border" style={{ backgroundColor: '#ECFDF3', borderColor: '#10B981', color: '#065F46' }}>
              {success}
            </div>
          )}

          <div className="pb-16 sm:pb-0" />
        </div>

        {/* Footer sticky */}
        <div className="border-t px-4 sm:px-5 py-3 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2" style={{ borderColor: border }}>
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg font-semibold border"
              style={{ color: text, borderColor: border, backgroundColor: '#FFFFFF' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitDisabled}
              className="px-5 sm:px-6 py-2.5 rounded-lg font-semibold shadow-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ backgroundColor: primary, color: '#FFFFFF' }}
              onMouseEnter={(e) => !submitDisabled && (e.currentTarget.style.backgroundColor = primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = primary)}
            >
              Submit Bid
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BidModal;

