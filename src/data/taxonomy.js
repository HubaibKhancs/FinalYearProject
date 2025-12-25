// Scalable taxonomy and sample categories for homepage navigation
export const categories = [
  {
    title: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
    accent: '#3FA9F5',
    subCategories: [
      { name: 'Mobiles', slug: 'mobiles' },
      { name: 'Laptops', slug: 'laptops' },
      { name: 'Audio', slug: 'audio' },
      { name: 'Gaming', slug: 'gaming' },
    ],
  },
  {
    title: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1503342452485-86b7f54527dd?auto=format&fit=crop&w=800&q=80',
    accent: '#F39C12',
    subCategories: [
      { name: 'Men', slug: 'men' },
      { name: 'Women', slug: 'women' },
      { name: 'Footwear', slug: 'footwear' },
      { name: 'Accessories', slug: 'accessories' },
    ],
  },
  {
    title: 'Home & Living',
    slug: 'home-living',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    accent: '#3FA9F5',
    subCategories: [
      { name: 'Furniture', slug: 'furniture' },
      { name: 'Decor', slug: 'decor' },
      { name: 'Kitchen', slug: 'kitchen' },
      { name: 'Lighting', slug: 'lighting' },
    ],
  },
  {
    title: 'Beauty & Health',
    slug: 'beauty-health',
    image: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=800&q=80',
    accent: '#F39C12',
    subCategories: [
      { name: 'Skincare', slug: 'skincare' },
      { name: 'Haircare', slug: 'haircare' },
      { name: 'Fragrances', slug: 'fragrances' },
      { name: 'Wellness', slug: 'wellness' },
    ],
  },
  {
    title: 'Groceries',
    slug: 'groceries',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    accent: '#3FA9F5',
    subCategories: [
      { name: 'Fresh Produce', slug: 'fresh-produce' },
      { name: 'Snacks', slug: 'snacks' },
      { name: 'Beverages', slug: 'beverages' },
      { name: 'Bakery', slug: 'bakery' },
    ],
  },
  {
    title: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    image: 'https://images.unsplash.com/photo-1432753759888-b30b2bdac995?auto=format&fit=crop&w=800&q=80',
    accent: '#F39C12',
    subCategories: [
      { name: 'Fitness', slug: 'fitness' },
      { name: 'Cycling', slug: 'cycling' },
      { name: 'Camping', slug: 'camping' },
      { name: 'Team Sports', slug: 'team-sports' },
    ],
  },
  {
    title: 'Automotive',
    slug: 'automotive',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80',
    accent: '#3FA9F5',
    subCategories: [
      { name: 'Car Care', slug: 'car-care' },
      { name: 'Motorbike', slug: 'motorbike' },
      { name: 'Accessories', slug: 'auto-accessories' },
      { name: 'Tools', slug: 'auto-tools' },
    ],
  },
  {
    title: 'Kids & Baby',
    slug: 'kids-baby',
    image: 'https://images.unsplash.com/photo-1504159506876-93c528f03227?auto=format&fit=crop&w=800&q=80',
    accent: '#F39C12',
    subCategories: [
      { name: 'Toys', slug: 'toys' },
      { name: 'Clothing', slug: 'kids-clothing' },
      { name: 'Essentials', slug: 'essentials' },
      { name: 'School', slug: 'school' },
    ],
  },
];

// Dummy taxonomy model for future use
export const taxonomyModel = categories.reduce((acc, category) => {
  acc[category.slug] = {
    title: category.title,
    subCategories: category.subCategories,
  };
  return acc;
}, {});

