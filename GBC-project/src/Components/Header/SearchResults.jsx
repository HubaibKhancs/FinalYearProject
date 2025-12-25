import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './ProductCard';
import { searchProducts } from '../../utils/searchUtils';
import { FaSearch } from 'react-icons/fa';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      // Simulate a small delay for better UX
      setTimeout(() => {
        const searchResults = searchProducts(query);
        setResults(searchResults);
        setIsLoading(false);
      }, 100);
    } else {
      setResults([]);
      setIsLoading(false);
    }
  }, [query]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F39C12] mx-auto mb-4"></div>
              <p className="text-gray-600">Searching...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-6 sm:py-8">
      <div className="container mx-auto px-4">
        {/* Search Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FaSearch className="text-2xl text-[#6B7280]" />
            <h1 className="text-2xl sm:text-3xl font-bold text-[#333333]">
              {query ? `Search Results for "${query}"` : 'Search Products'}
            </h1>
          </div>
          {query && (
            <p className="text-sm sm:text-base text-[#6B7280]">
              {results.length === 0
                ? 'No products found'
                : `Found ${results.length} ${results.length === 1 ? 'product' : 'products'}`}
            </p>
          )}
        </div>

        {/* Search Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12 sm:py-20">
            <div className="max-w-md mx-auto">
              <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl sm:text-2xl font-semibold text-[#333333] mb-2">
                No products found
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280] mb-6">
                Try searching with different keywords or browse our categories
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 sm:py-20">
            <div className="max-w-md mx-auto">
              <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl sm:text-2xl font-semibold text-[#333333] mb-2">
                Start searching
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280]">
                Enter a search term in the search bar above to find products
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;

