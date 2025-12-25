import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

function CategoryTile({ category }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  // Route mapping for all categories - matches App.jsx routes
  const getCategoryLink = () => {
    // Map category IDs to their routes
    const categoryRoutes = {
      'electronics': '/electronics',
      'home-living': '/home-living',
      'beauty': '/beauty-care',
      'sports': '/sports-outdoors',
      'groceries': '/groceries',
      'fashion': '/fashion',
    };

    // Check by id first
    if (categoryRoutes[category.id]) {
      return categoryRoutes[category.id];
    }
    
    // Check by slug as fallback
    if (categoryRoutes[category.slug]) {
      return categoryRoutes[category.slug];
    }
    
    // Default fallback for other categories
    return `/category/${category.slug}`;
  };

  return (
    <Link
      to={getCategoryLink()}
      className="group relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl bg-white shadow-sm border border-[#E5E7EB] hover:shadow-md transition-all duration-200 hover:-translate-y-1"
    >
      <div className="w-full h-24 sm:h-28 rounded-lg overflow-hidden bg-gray-100">
        <img
          src={imageError ? FALLBACK_IMAGE : (category.image || FALLBACK_IMAGE)}
          alt={category.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={handleImageError}
        />
      </div>
      <div className="mt-3 text-center">
        <h3 className="text-sm sm:text-base font-semibold text-[#333333]">{category.title}</h3>
      </div>
      <div className="absolute inset-0 rounded-xl ring-2 ring-transparent group-hover:ring-[#3FA9F5] pointer-events-none" />
    </Link>
  );
}

export default CategoryTile;

