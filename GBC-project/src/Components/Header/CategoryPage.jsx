import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { categories } from '../../data/taxonomy';
import SubCategoryList from './SubCategoryList';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((cat) => cat.slug === slug);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-[#333333]">Category not found</h1>
        <p className="text-[#6B7280] mt-2">Try browsing through our featured categories.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase font-semibold tracking-wide text-[#6B7280]">Category</p>
          <h1 className="text-3xl font-bold text-[#333333]">{category.title}</h1>
          <p className="text-[#6B7280] mt-2">
            Explore curated sub-categories and product types tailored for you.
          </p>
        </div>
        <img
          src={imageError ? FALLBACK_IMAGE : (category.image || FALLBACK_IMAGE)}
          alt={category.title}
          className="w-full md:w-72 h-40 md:h-44 object-cover rounded-xl shadow-md"
          onError={handleImageError}
        />
      </div>

      <SubCategoryList subCategories={category.subCategories} />
    </div>
  );
}

export default CategoryPage;

