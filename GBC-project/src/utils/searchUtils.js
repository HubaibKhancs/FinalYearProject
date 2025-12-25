// Search utility to search across main visual category products only
// Excludes: Flash Sale, Featured Picks (Curated for you), New Arrivals (Fresh drops), Recommended (You might like)
import { electronicsProducts } from '../data/electronics';
import { fashionProducts } from '../data/fashion';
import { homeLivingProducts } from '../data/homeLiving';
import { beautyCareProducts } from '../data/beautyCare';
import { groceriesProducts } from '../data/groceries';
import { sportsOutdoorsProducts } from '../data/sportsOutdoors';

// Combine only products from main visual categories
// Main categories: Electronics, Fashion, Home & Living, Beauty & Care, Sports & Outdoors, Groceries
export const getAllProducts = () => {
  return [
    ...electronicsProducts,
    ...fashionProducts,
    ...homeLivingProducts,
    ...beautyCareProducts,
    ...groceriesProducts,
    ...sportsOutdoorsProducts,
  ];
};

// Search function that searches across title, description, and category
// Supports partial matching - even if user types part of the word, it will match
export const searchProducts = (query, limit = null) => {
  if (!query || query.trim() === '') {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  const allProducts = getAllProducts();

  // Split search term into words for better matching
  const searchWords = searchTerm.split(/\s+/).filter(word => word.length > 0);

  const results = allProducts.filter((product) => {
    const title = (product.title || '').toLowerCase();
    const description = (product.description || '').toLowerCase();
    const fullDescription = (product.fullDescription || '').toLowerCase();
    const category = (product.category || '').toLowerCase();

    // Check if all search words match (partial matching)
    const matchesAllWords = searchWords.every(word => 
      title.includes(word) ||
      description.includes(word) ||
      fullDescription.includes(word) ||
      category.includes(word)
    );

    return matchesAllWords;
  });

  // Sort by relevance (title matches first, then description)
  results.sort((a, b) => {
    const aTitle = (a.title || '').toLowerCase();
    const bTitle = (b.title || '').toLowerCase();
    
    const aTitleMatch = aTitle.includes(searchTerm);
    const bTitleMatch = bTitle.includes(searchTerm);
    
    if (aTitleMatch && !bTitleMatch) return -1;
    if (!aTitleMatch && bTitleMatch) return 1;
    
    // If both match title, prioritize exact matches
    if (aTitleMatch && bTitleMatch) {
      if (aTitle.startsWith(searchTerm) && !bTitle.startsWith(searchTerm)) return -1;
      if (!aTitle.startsWith(searchTerm) && bTitle.startsWith(searchTerm)) return 1;
    }
    
    return 0;
  });

  return limit ? results.slice(0, limit) : results;
};

// Get search suggestions/autocomplete results
export const getSearchSuggestions = (query, limit = 5) => {
  return searchProducts(query, limit);
};

