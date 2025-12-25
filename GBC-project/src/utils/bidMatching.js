import {
  electronicsProducts,
  dummySellers as electronicsSellers,
} from '../data/electronics';
import {
  homeLivingProducts,
  dummySellers as homeLivingSellers,
} from '../data/homeLiving';
import {
  beautyCareProducts,
  dummySellers as beautyCareSellers,
} from '../data/beautyCare';
import {
  fashionProducts,
  dummySellers as fashionSellers,
} from '../data/fashion';
import {
  sportsOutdoorsProducts,
  dummySellers as sportsOutdoorsSellers,
} from '../data/sportsOutdoors';
import {
  groceriesProducts,
  dummySellers as groceriesSellers,
} from '../data/groceries';

const DATASETS = [
  { topCategory: 'Electronics', products: electronicsProducts, sellers: electronicsSellers },
  { topCategory: 'Home & Living', products: homeLivingProducts, sellers: homeLivingSellers },
  { topCategory: 'Beauty & Care', products: beautyCareProducts, sellers: beautyCareSellers },
  { topCategory: 'Fashion', products: fashionProducts, sellers: fashionSellers },
  { topCategory: 'Sports & Outdoors', products: sportsOutdoorsProducts, sellers: sportsOutdoorsSellers },
  { topCategory: 'Groceries', products: groceriesProducts, sellers: groceriesSellers },
];

const sellerDirectory = DATASETS.reduce((map, dataset) => {
  dataset.sellers.forEach((seller) => {
    map[seller.id] = seller;
  });
  return map;
}, {});

export const normalizeProduct = (product = {}) => ({
  id: product.id,
  title: product.title || product.name || 'Untitled Product',
  category: product.category || product.categorySlug || '',
  subCategory: product.subCategory || product.subcategory || product.categorySlug || '',
  details: product.fullDescription || product.description || product.details || '',
  attributes: product.attributes || product.specs || product.technicalSpecs || {},
  topCategory: product.topCategory,
  image: product.image,
});

export const findRelevantSellers = (product = {}) => {
  const normalizedCategory = (product.category || '').toLowerCase();
  const normalizedSubCategory = (product.subCategory || '').toLowerCase();
  const normalizedTop = (product.topCategory || '').toLowerCase();

  const matches = [];

  DATASETS.forEach(({ products, topCategory }) => {
    const topMatch = !normalizedTop || topCategory.toLowerCase().includes(normalizedTop) || normalizedTop.includes(topCategory.toLowerCase());

    products.forEach((p) => {
      const categoryMatch = normalizedCategory && (p.category || '').toLowerCase() === normalizedCategory;
      const subCategoryMatch = normalizedSubCategory && (p.subCategory || p.subcategory || '').toLowerCase() === normalizedSubCategory;
      const attributeOverlap =
        product.attributes &&
        p.attributes &&
        Object.entries(product.attributes).some(([key, value]) => value && p.attributes[key] && p.attributes[key] === value);

      if (topMatch && (categoryMatch || subCategoryMatch || attributeOverlap)) {
        matches.push(p);
      }
    });
  });

  const sellerIds = Array.from(
    new Set(
      matches
        .map((p) => p.sellerId)
        .filter(Boolean)
    )
  );

  return {
    sellers: sellerIds.map((id) => sellerDirectory[id]).filter(Boolean),
    matchedProducts: matches,
  };
};

export const getSellerByIdFromAll = (sellerId) => sellerDirectory[sellerId];

