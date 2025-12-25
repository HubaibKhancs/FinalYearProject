import React, { useState } from 'react';

// Clean placeholder image without text - simple gray pattern
const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PHBhdGggZD0iTTAgMEg0MDBWNDAwSDBWMFoiIGZpbGw9IiNFRUZFRkYiLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSIxODAiIHI9IjQwIiBmaWxsPSIjRDVEMUQ2Ii8+PHBhdGggZD0iTTE2MCAyMDBIMjQwVjIyMEgxNjBWMjAwWiIgZmlsbD0iI0Q1RDFENiIvPjwvc3ZnPg==';

function Productzoom() {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="w-[300px] h-[330px] overflow-hidden"> {/* overflow-hidden zaruri hai */}
         <img 
          src={imageError ? FALLBACK_IMAGE : "https://5.imimg.com/data5/SELLER/Default/2022/9/NT/RY/VA/142262681/photoshoot-with-indian-model-500x500.jpg"} 
          className='w-full h-full object-cover rounded-t-md transform transition-transform duration-500 group-hover:scale-110' 
          alt="Product" 
          onError={handleImageError}
        />
    </div>
  );
}

export default Productzoom;

