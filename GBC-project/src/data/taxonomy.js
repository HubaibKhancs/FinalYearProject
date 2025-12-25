// Centralized dummy data for categories and products used across the homepage.
export const categories = [
  {
    id: 'electronics',
    title: 'Electronics',
    slug: 'electronics',
    image:
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'phones', title: 'Phones', productTypes: ['Smartphones', 'Feature Phones', 'Accessories'] },
      { id: 'laptops', title: 'Laptops', productTypes: ['Ultrabooks', 'Gaming', '2-in-1'] },
      { id: 'audio', title: 'Audio', productTypes: ['Headphones', 'Earbuds', 'Speakers'] },
    ],
  },
  {
    id: 'fashion',
    title: 'Fashion',
    slug: 'fashion',
    image:
      'https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'mens', title: "Men's Wear", productTypes: ['Shirts', 'Denim', 'Shoes'] },
      { id: 'womens', title: "Women's Wear", productTypes: ['Dresses', 'Heels', 'Handbags'] },
      { id: 'kids', title: "Kids", productTypes: ['Tops', 'Jeans', 'Sneakers'] },
    ],
  },
  {
    id: 'home-living',
    title: 'Home & Living',
    slug: 'home-living',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'decor', title: 'Decor', productTypes: ['Wall Art', 'Lamps', 'Rugs'] },
      { id: 'kitchen', title: 'Kitchen', productTypes: ['Cookware', 'Storage', 'Appliances'] },
      { id: 'furniture', title: 'Furniture', productTypes: ['Sofas', 'Tables', 'Chairs'] },
    ],
  },
  {
    id: 'beauty',
    title: 'Beauty & Care',
    slug: 'beauty-care',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'skincare', title: 'Skincare', productTypes: ['Serums', 'Moisturizers', 'Masks'] },
      { id: 'makeup', title: 'Makeup', productTypes: ['Lipstick', 'Foundation', 'Eyeshadow'] },
      { id: 'fragrance', title: 'Fragrance', productTypes: ['Perfume', 'Body Mist'] },
    ],
  },
  {
    id: 'sports',
    title: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    image:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'fitness', title: 'Fitness', productTypes: ['Dumbbells', 'Resistance Bands', 'Yoga Mats'] },
      { id: 'cycling', title: 'Cycling', productTypes: ['Bikes', 'Helmets', 'Gloves'] },
      { id: 'camping', title: 'Camping', productTypes: ['Tents', 'Sleeping Bags', 'Lights'] },
    ],
  },
  {
    id: 'groceries',
    title: 'Groceries',
    slug: 'groceries',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=60',
    subCategories: [
      { id: 'fresh', title: 'Fresh', productTypes: ['Fruits', 'Vegetables', 'Dairy'] },
      { id: 'beverages', title: 'Beverages', productTypes: ['Tea', 'Coffee', 'Juices'] },
      { id: 'staples', title: 'Pantry Staples', productTypes: ['Grains', 'Oils', 'Spices'] },
    ],
  },
];

export const flashSaleProducts = [
  {
    id: 'fs-1',
    title: 'Wireless Earbuds',
    price: 59.99,
    compareAt: 89.99,
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=60',
    badge: '30% OFF',
  },
  {
    id: 'fs-2',
    title: 'Smartwatch Pro',
    price: 129.0,
    compareAt: 179.0,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=60',
    badge: 'Hot',
  },
  {
    id: 'fs-3',
    title: '4K Action Camera',
    price: 219.99,
    compareAt: 279.99,
    image: 'https://images.unsplash.com/photo-1508896694512-9beafebc8a33?auto=format&fit=crop&w=600&q=60',
    badge: 'Deal',
  },
  {
    id: 'fs-4',
    title: 'Running Sneakers',
    price: 74.5,
    compareAt: 99.0,
    image: 'https://images.unsplash.com/photo-1528701800489-20be9e0c5f1b?auto=format&fit=crop&w=600&q=60',
    badge: 'Limited',
  },
];

export const featuredProducts = [
  {
    id: 'ft-1',
    title: 'Minimal Chair',
    price: 149.99,
    compareAt: 199.99,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=60',
    rating: 4.5,
  },
  {
    id: 'ft-2',
    title: 'Studio Headphones',
    price: 189.99,
    compareAt: 239.99,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=60',
    rating: 4.2,
  },
  {
    id: 'ft-3',
    title: 'Smart Desk Lamp',
    price: 69.99,
    compareAt: 89.99,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=60',
    rating: 4.7,
  },
  {
    id: 'ft-4',
    title: 'Leather Backpack',
    price: 119.99,
    compareAt: 159.99,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=60',
    rating: 4.6,
  },
];

export const newArrivals = [
  {
    id: 'na-1',
    title: 'Textured Throw',
    price: 39.99,
    compareAt: 54.99,
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'na-2',
    title: 'Modern Clock',
    price: 49.99,
    compareAt: 64.99,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'na-3',
    title: 'Statement Vase',
    price: 29.99,
    compareAt: 39.99,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'na-4',
    title: 'Ergonomic Mouse',
    price: 34.99,
    compareAt: 49.99,
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&q=60',
  },
];

export const recommendedProducts = [
  {
    id: 'rc-1',
    title: 'Compact Air Fryer',
    price: 99.99,
    compareAt: 129.99,
    image: 'https://images.unsplash.com/photo-1586201375754-99c2e87aa62d?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'rc-2',
    title: 'Travel Mug',
    price: 24.99,
    compareAt: 34.99,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'rc-3',
    title: 'Minimal Desk',
    price: 219.99,
    compareAt: 269.99,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=60',
  },
  {
    id: 'rc-4',
    title: 'Portable Speaker',
    price: 59.99,
    compareAt: 79.99,
    image: 'https://images.unsplash.com/photo-1490376840453-5f616fbebe5b?auto=format&fit=crop&w=600&q=60',
  },
];

