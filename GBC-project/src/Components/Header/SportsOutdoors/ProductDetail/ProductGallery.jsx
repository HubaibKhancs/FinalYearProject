import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { FALLBACK_IMAGE } from '../../../../data/sportsOutdoors';

function ProductGallery({ images = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Use images array or fallback to single image
  const imageList = images && images.length > 0 ? images : [FALLBACK_IMAGE];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="w-full max-w-[720px] mx-auto">
      {/* Main Image Display */}
      <div className="relative w-full mb-4 bg-gradient-to-br from-[#F3F4F6] to-gray-100 rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3] shadow-lg border border-gray-200 max-h-[520px]">
        <img
          src={imageError ? FALLBACK_IMAGE : imageList[currentIndex]}
          alt={`Product view ${currentIndex + 1}`}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        
        {/* Navigation Arrows - Only show if more than 1 image */}
        {imageList.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/98 hover:bg-white text-[#1a1a1a] p-2.5 sm:p-3 rounded-full shadow-xl hover:shadow-2xl transition-all z-10 border border-gray-200 hover:scale-110 active:scale-95"
              aria-label="Previous image"
            >
              <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/98 hover:bg-white text-[#1a1a1a] p-2.5 sm:p-3 rounded-full shadow-xl hover:shadow-2xl transition-all z-10 border border-gray-200 hover:scale-110 active:scale-95"
              aria-label="Next image"
            >
              <FaChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {imageList.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg">
            {currentIndex + 1} / {imageList.length}
          </div>
        )}
      </div>

      {/* Thumbnail Gallery */}
      {imageList.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
          {imageList.map((image, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all transform hover:scale-105 active:scale-95 ${
                currentIndex === index
                  ? 'border-[#F39C12] ring-2 ring-[#F39C12]/40 shadow-lg'
                  : 'border-[#E5E7EB] hover:border-[#F39C12]/70 hover:shadow-md'
              }`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = FALLBACK_IMAGE;
                }}
              />
              {currentIndex === index && (
                <div className="absolute inset-0 bg-[#F39C12]/10 ring-2 ring-[#F39C12]/30" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;

