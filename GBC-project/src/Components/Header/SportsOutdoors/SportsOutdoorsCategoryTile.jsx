import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../../data/sportsOutdoors';

function SportsOutdoorsCategoryTile({ category }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <Link
      to={`/sports-outdoors/${category.slug}`}
      className="group flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
    >
      <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#F3F4F6] mb-3">
        <img
          src={imageError ? FALLBACK_IMAGE : (category.image || FALLBACK_IMAGE)}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={handleImageError}
        />
      </div>
      <h3 className="text-sm font-semibold text-[#333333] text-center group-hover:text-[#3FA9F5] transition-colors">
        {category.name}
      </h3>
    </Link>
  );
}

export default SportsOutdoorsCategoryTile;

