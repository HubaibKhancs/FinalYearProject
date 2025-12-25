import React, { useState } from 'react';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

const banners = [
  {
    id: 'bn-1',
    title: 'Free shipping on first order',
    description: 'Across all categories above $100',
    image:
      'https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'bn-2',
    title: 'Weekly picks',
    description: 'Curated products handpicked for you',
    image:
      'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'bn-3',
    title: 'Member rewards',
    description: 'Earn points on every purchase',
    image:
      'https://images.unsplash.com/photo-1473181488821-2d23949a045a?auto=format&fit=crop&w=600&q=60',
  },
];

function BannerImage({ src, alt }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <img 
      src={imageError ? FALLBACK_IMAGE : (src || FALLBACK_IMAGE)} 
      alt={alt} 
      className="w-full h-full object-cover" 
      onError={handleImageError}
    />
  );
}

function MiniBanners() {
  return (
    <section className="py-6 sm:py-8 bg-[#F3F4F6]">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="relative overflow-hidden rounded-xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-lg transition-all duration-200"
          >
            <div className="absolute inset-0">
              <BannerImage src={banner.image} alt={banner.title} />
              <div className="absolute inset-0 bg-[#232F3E]/60" />
            </div>
            <div className="relative p-5 text-white">
              <h3 className="text-lg font-bold">{banner.title}</h3>
              <p className="text-sm text-gray-100 mt-2">{banner.description}</p>
              <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F39C12] text-[#232F3E] font-semibold hover:bg-[#d68910] transition-colors">
                Explore
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MiniBanners;

