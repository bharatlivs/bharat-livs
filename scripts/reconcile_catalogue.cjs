const fs = require('fs');

const raw = JSON.parse(fs.readFileSync('public/products_extract.json', 'utf-8'));
const migrated = JSON.parse(fs.readFileSync('public/migrated_products.json', 'utf-8'));

const nameMap = new Map();
const duplicates = [];

// Find duplicates in raw
raw.forEach(p => {
  if (nameMap.has(p.name)) {
    duplicates.push(p);
  } else {
    nameMap.set(p.name, p);
  }
});

console.log(`Found ${duplicates.length} duplicates by name in the raw extraction.`);

// Let's make them unique by appending their URL slug or variant
let newlyAdded = 0;
duplicates.forEach((dup, index) => {
  // Extract slug from URL
  const slug = dup.url.split('/').pop().replace(/-/g, ' ');
  const newName = `${dup.name} - ${slug}`;
  
  // If this new name is unique, add it
  if (!migrated.find(m => m.name === newName)) {
    const pid = `prod-dup-${String(index+1).padStart(3, '0')}`;
    
    migrated.push({
      id: pid,
      name: newName,
      brand: dup.name.split(' ')[0] || 'Unknown',
      categoryId: 'spices-masalas', // Fallback
      description: dup.description || `Authentic ${newName}.`,
      priceSek: dup.priceSek || 25.0,
      originalPriceSek: undefined,
      weight: '100g', // Fallback
      imageUrl: '/images/categories/spices-masalas.jpg', // Missing image fallback since download is skipped
      inStock: true,
      stockByBranch: {
        "branch-ganga": 10,
        "branch-kaveri": 10,
        "branch-jarfalla": 10
      },
      isFeatured: false,
      isBestSeller: false,
      isSpecialOffer: false,
      isDemo: false
    });
    newlyAdded++;
  }
});

fs.writeFileSync('public/migrated_products.json', JSON.stringify(migrated, null, 2));

// Update TypeScript file
const tsContent = `import { Product, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'rice-flour', name: 'Rice & Flour', displayName: 'Rice & Flour', description: 'Aged Basmati, premium Atta, and specialty flours.', icon: 'Wheat', imageUrl: '/images/categories/rice-flour.jpg' },
  { id: 'spices-masalas', name: 'Spices & Masalas', displayName: 'Spices & Masalas', description: 'Authentic whole spices and ground blends.', icon: 'Flame', imageUrl: '/images/categories/spices-masalas.jpg' },
  { id: 'lentils-beans', name: 'Lentils & Beans', displayName: 'Lentils & Beans', description: 'Toor dal, Chana, Rajma, and everyday pulses.', icon: 'Bean', imageUrl: '/images/categories/lentils-beans.jpg' },
  { id: 'snacks-sweets', name: 'Snacks & Sweets', displayName: 'Snacks & Sweets', description: 'Namkeen, biscuits, and traditional Indian sweets.', icon: 'Cookie', imageUrl: '/images/categories/snacks-sweets.jpg' },
  { id: 'beverages', name: 'Beverages', displayName: 'Beverages', description: 'Assam tea, filter coffee, and refreshing drinks.', icon: 'Coffee', imageUrl: '/images/categories/beverages.jpg' },
  { id: 'dairy-paneer', name: 'Dairy & Paneer', displayName: 'Dairy & Paneer', description: 'Fresh paneer, ghee, and traditional dairy.', icon: 'Milk', imageUrl: '/images/categories/dairy-paneer.jpg' },
  { id: 'pickles-chutneys', name: 'Pickles & Pastes', displayName: 'Pickles & Pastes', description: 'Mango pickle, garlic paste, and chutneys.', icon: 'Jar', imageUrl: '/images/categories/pickles-chutneys.jpg' },
  { id: 'oils-ghee', name: 'Oils & Ghee', displayName: 'Oils & Ghee', description: 'Mustard oil, coconut oil, and pure desi ghee.', icon: 'Droplet', imageUrl: '/images/categories/oils-ghee.jpg' },
  { id: 'fruits-vegetables', name: 'Fresh Produce', displayName: 'Fresh Produce', description: 'Fresh okra, mangoes, curry leaves, and chillies.', icon: 'Leaf', imageUrl: '/images/categories/fruits-vegetables.jpg' },
  { id: 'frozen-ready-meals', name: 'Frozen & Ready Meals', displayName: 'Frozen Meals', description: 'Parathas, samosas, and heat-and-eat curries.', icon: 'Snowflake', imageUrl: '/images/categories/frozen-ready-meals.jpg' },
  { id: 'household-pooja', name: 'Household & Pooja', displayName: 'Pooja Needs', description: 'Incense sticks, camphor, and daily items.', icon: 'Home', imageUrl: '/images/categories/household-pooja.jpg' },
  { id: 'personal-care', name: 'Personal Care', displayName: 'Personal Care', description: 'Herbal soaps, hair oils, and skincare.', icon: 'Heart', imageUrl: '/images/categories/personal-care.jpg' }
];

export const DEMO_PRODUCTS: Product[] = ${JSON.stringify(migrated, null, 2)};
`;

fs.writeFileSync('src/data/demo-products.ts', tsContent);

console.log(`Reconciled ${newlyAdded} missing products. Total is now ${migrated.length}.`);
