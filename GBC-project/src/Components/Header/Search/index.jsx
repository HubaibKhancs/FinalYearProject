import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { getSearchSuggestions } from '../../../utils/searchUtils';

function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Get suggestions as user types
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const results = getSearchSuggestions(searchQuery, 5);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        const selectedProduct = suggestions[selectedIndex];
        setSearchQuery(selectedProduct.title);
        setShowSuggestions(false);
        // Navigate directly to product detail page if product has an ID
        if (selectedProduct.id) {
          navigate(`/productdetail/${selectedProduct.id}`);
        } else {
          navigate(`/search?q=${encodeURIComponent(selectedProduct.title)}`);
        }
      } else {
        handleSearch(e);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (product, e) => {
    e?.preventDefault();
    setSearchQuery(product.title);
    setShowSuggestions(false);
    // Navigate directly to product detail page if product has an ID
    if (product.id) {
      navigate(`/productdetail/${product.id}`);
    } else {
      navigate(`/search?q=${encodeURIComponent(product.title)}`);
    }
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSuggestions(true);
  };

  return (
    <div className="w-full relative" ref={searchRef}>
      <form onSubmit={handleSearch} className="w-full">
        <div className="w-full h-[40px] sm:h-[42px] md:h-[45px] lg:h-[50px] bg-[#f1f3f6] rounded-[6px] sm:rounded-[7px] md:rounded-[8px] px-2 sm:px-3 md:px-4 flex items-center relative">
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            placeholder="Search for Products..."
            className="flex-1 h-full bg-transparent border-none outline-none text-xs sm:text-sm md:text-base lg:text-[15px] px-1 sm:px-2 text-black placeholder-gray-500 focus:placeholder-gray-400"
            style={{ color: '#000000' }}
            autoComplete="off"
          />
          <button
            type="submit"
            className="absolute right-1.5 sm:right-2 md:right-3 top-1/2 -translate-y-1/2 flex-shrink-0 p-1 sm:p-1.5 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
            aria-label="Search"
          >
            <IoSearch className="text-gray-600 text-base sm:text-lg md:text-xl lg:text-[20px] cursor-pointer hover:text-blue-600 active:text-blue-700 transition duration-200" />
          </button>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-1 sm:mt-1.5 bg-white rounded-lg shadow-lg border border-gray-200 z-[9999] max-h-[300px] sm:max-h-[350px] md:max-h-[400px] overflow-y-auto"
        >
          <div className="p-1.5 sm:p-2">
            <div className="text-[10px] sm:text-xs font-semibold text-gray-500 px-2 sm:px-3 py-1.5 sm:py-2 uppercase tracking-wide">
              Suggestions
            </div>
            {suggestions.map((product, index) => (
              <button
                key={product.id}
                type="button"
                onClick={(e) => handleSuggestionClick(product, e)}
                className={`w-full text-left px-2 sm:px-3 py-2 sm:py-2.5 rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors flex items-center gap-2 sm:gap-3 touch-manipulation ${
                  index === selectedIndex ? 'bg-gray-100' : ''
                }`}
              >
                <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded overflow-hidden bg-gray-100">
                  <img
                    src={product.image || product.images?.[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNGNEY2Ii8+PC9zdmc+';
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs sm:text-sm md:text-base font-medium text-gray-800 truncate">
                    {product.title}
                  </div>
                  <div className="text-[10px] sm:text-xs md:text-sm text-gray-500">
                    ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
                  </div>
                </div>
              </button>
            ))}
            {suggestions.length >= 5 && (
              <Link
                to={`/search?q=${encodeURIComponent(searchQuery)}`}
                onClick={() => setShowSuggestions(false)}
                className="block px-2 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-blue-600 hover:bg-gray-100 active:bg-gray-200 rounded-md text-center touch-manipulation"
              >
                View all results →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
