import { Product, Category } from '../types';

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

export const DEMO_PRODUCTS: Product[] = [
  {
    "id": "prod-001",
    "name": "Everest Chicken Biryani Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Bring restaurant-style biryani to your dining table with Everest Chicken Biryani Masala. Made with a rich, perfectly balanced blend of premium ground whole spices, it imparts an authentic aroma, royal flavour, and enticing color to your chicken and fragrant basmati rice dishes. Simply add according to your recipe for an effortless, gourmet culinary experience.",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-001.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-002",
    "name": "Everest Chaat Masala 100g",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Add a burst of tangy, zesty flavor to your dishes with Everest Chaat Masala. Expertly crafted from a classic blend of dried mango powder, black salt, cumin, and aromatic spices, this versatile seasoning instantly enhances fresh fruit platters, salads, savory chaats, fried snacks, and beverages.",
    "priceSek": 25,
    
    "weight": "100g",
    "imageUrl": "/images/products/prod-002.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-003",
    "name": "Everest Garam Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with Everest Garam Masala, expertly crafted from a rich blend of premium roasted and ground whole spices. Perfect for curries, lentil dishes, vegetable stir-fries, and marinades, this classic blend adds depth, warmth, and an irresistible aroma to any dish.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-003.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-004",
    "name": "Everest Dry Ginger Powder 100g",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Enhance your culinary creations with Everest Dry Ginger Powder (Sonth). Made from finely ground, premium-grade dried ginger roots, this authentic spice adds a sharp, warm, and aromatic zesty kick to both sweet and savory recipes. Perfect for curries, marinades, teas, baked goods, and herbal drinks, it delivers rich traditional flavor and natural freshness in every pinch.",
    "priceSek": 25,
    
    "weight": "100g",
    "imageUrl": "/images/products/prod-004.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-005",
    "name": "Everest Jaljira Powder",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Beat the heat with Everest Jaljira Powder, an authentic and tangy spice blend designed to make the classic, revitalizing Indian cooler. Infused with aromatic cumin, dry ginger, mint, and zesty black salt, this versatile drink mix aids digestion and quenches thirst. Simply stir into chilled water or sparkling soda, top with fresh mint leaves and crispy boondi, and enjoy an instant burst of cooling, flavorful refreshment.",
    "priceSek": 19,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-005.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-006",
    "name": "Everest Royal Garam Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with Everest Royal Garam Masala. Expertly crafted from a finely balanced blend of fragrant, roasted whole spices, this royal masala adds rich depth, warm aroma, and exquisite flavor to curries, vegetable dishes, gravies, and biryanis. A staple essential for authentic Indian cooking.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-006.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-007",
    "name": "Everest Shahi Paneer Masala (100g)",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Experience the rich, royal taste of traditional Indian cuisine with Everest Shahi Paneer Masala. Made with a premium blend of freshly ground aromatic spices, this masala gives your cottage cheese curry an authentic flavor, inviting aroma, and restaurant-style velvety texture. Ideal for creating a memorable dining experience at home.",
    "priceSek": 29,
    
    "weight": "100g",
    "imageUrl": "/images/products/prod-007.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-008",
    "name": "Everest Ginger Garlic Paste",
    "brand": "Everest",
    "categoryId": "pickles-chutneys",
    "description": "Enhance your everyday cooking with Everest Ginger Garlic Paste. Made from carefully selected, high-quality ginger and garlic, this thick and aromatic paste delivers authentic, rich flavor to curries, marinades, stir-fries, and gravies. With no added colours or flavours, it comes in a convenient, resealable squeeze pouch for mess-free and effortless meal preparation.",
    "priceSek": 19,
    "originalPriceSek": 23.75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-008.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-009",
    "name": "Everest Sambhar Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Bring the classic, tangy, and aromatic taste of authentic South Indian cuisine right to your kitchen with Everest Sambhar Masala. Expertly crafted from a balanced blend of roasted spices, lentils, and herbs, this seasoning elevates your vegetable lentil stew to perfection. Pair your homemade sambhar with hot idlis, crispy dosas, or steamed rice for a truly comforting meal.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-009.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-010",
    "name": "Everest Pav Bhaji Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Recreate the iconic taste of Mumbai street food right at home with Everest Pav Bhaji Masala. Blended to perfection using aromatic spices like coriander, cumin, red chilli, dried mango powder, and black pepper, this spice mix infuses your mashed vegetable curry with an irresistibly rich colour, tempting aroma, and deep, tangy flavour. Perfect for preparing a comforting, flavour-packed meal to enjoy with warm, butter-toasted pav buns.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-010.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-011",
    "name": "MDH Amchur Powder",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Add an authentic tangy and tart kick to your cooking with MDH Amchur Powder. Made from carefully selected, sun-dried unripe green mangoes finely ground to perfection, it infuses curries, chutneys, chaats, stir-fries, and marinades with citrusy sourness without adding moisture.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-011.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-012",
    "name": "MDH Chicken Masala Spice Blend",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Bring the authentic taste of Indian home-style cooking to your kitchen with MDH Chicken Masala. This masterfully balanced blend of aromatic spices delivers a rich, savory depth, vibrant color, and enticing aroma to your chicken curries, gravies, and marinades. Perfect for classic chicken curry, tikka masala, or pan-fried preparations.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-012.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-013",
    "name": "MDH Chana Masala Spice Mix",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Bring the authentic taste of North Indian chole right to your kitchen with MDH Chana Masala. Carefully blended with premium aromatic spices, herbs, and seasonings, this traditional mix delivers a rich, tangy, and robust flavor profile that pairs wonderfully with bhature, roti, or fragrant basmati rice.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-013.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-014",
    "name": "MDH Dahivada Raita Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Add a burst of tangy, savory flavor to your yogurt dishes with MDH Dahivada Raita Masala. Perfectly formulated with fragrant cumin, black salt, and tangy dried mango powder, this spice blend brings authentic Indian street-food taste right to your kitchen. Sprinkle it over fresh dahi vada, seasoned raita, fruit chaat, or curd salads for an unforgettable flavor boost.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-014.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-015",
    "name": "MDH Deggi Mirch Chilli Powder",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Elevate your home cooking with MDH Deggi Mirch Chilli Powder. Specially crafted from selected red chilies, this unique blend imparts a brilliant, natural deep-red hue and a subtle, aromatic spiciness without overwhelming heat. Perfect for curries, dal, gravies, tandoori marinades, and biryanis, it adds both vibrant appeal and authentic flavor to every meal.",
    "priceSek": 29,
    "originalPriceSek": 36.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-015.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-016",
    "name": "MDH Kashmiri Mirch Chilli Powder",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Enhance your culinary creations with MDH Kashmiri Mirch. Renowned for its brilliant, natural red hue and mild, gentle heat, this authentic spice powder brings rich color and subtle warmth to curries, gravies, marinades, and tandoori dishes without overpowering spiciness.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-016.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-017",
    "name": "MDH Sambhar Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Bring the authentic, aromatic taste of traditional South Indian cuisine to your table with MDH Sambhar Masala. Expertly blended from roasted spices, herbs, and lentils, this seasoning delivers the perfect balance of tanginess and warmth to your homemade sambhar. Perfectly pairs with idli, dosa, vada, and steamed rice.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-017.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-018",
    "name": "MDH Sabzi Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Enhance your everyday vegetable dishes with MDH Sabzi Masala. Specially blended from premium spices, this classic mix imparts a rich, authentic Indian flavor, appetizing aroma, and vibrant color to any dry or gravy vegetable preparation.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-018.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-019",
    "name": "MDH Shahi Paneer Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Bring restaurant-quality royal Indian dining right to your home with MDH Shahi Paneer Masala. Crafted from a traditional recipe of aromatic herbs and premium ground spices, this masala blend helps you easily prepare a rich, creamy, and subtly sweet paneer gravy that delights the whole family.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-019.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-020",
    "name": "MDH Meat Ka Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with MDH Meat Ka Masala, an authentic Indian spice blend formulated to bring deep aroma, rich texture, and classic flavor to mutton, lamb, and other meat curries. Carefully crafted with high-quality roasted spices, this seasoning ensures a savory, restaurant-style curry right in your own kitchen.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-020.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-021",
    "name": "MDH Chunky Chat Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Add a zesty, mouth-watering flavor to your favorite snacks, fresh fruit salads, street-style chaats, and appetizers with MDH Chunky Chat Masala. Expertly crafted using a balanced mix of dry mango powder, black salt, cumin, coriander, and spices, it delivers the authentic and tangy Indian street-food taste right to your home.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-021.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-022",
    "name": "MDH Kitchen King Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Enrich your home-cooked meals with MDH Kitchen King Masala, the quintessential blend of aromatic spices crafted to enhance a variety of curries, gravies, and vegetable dishes. Known for its warm aroma and rich flavor profile, this versatile seasoning brings authentic Indian restaurant taste right to your kitchen.",
    "priceSek": 29,
    "originalPriceSek": 36.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-022.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-023",
    "name": "MDH Garam Masala Powder",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Enhance your favorite dishes with MDH Garam Masala, an authentic blend of premium, aromatic spices crafted to perfection. Ideal for curries, lentil dishes, vegetables, and gravies, this traditional spice mix adds rich depth, warmth, and irresistible flavor to every meal.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-023.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-024",
    "name": "MDH Tandoori Chicken Masala",
    "brand": "MDH",
    "categoryId": "spices-masalas",
    "description": "Bring authentic restaurant-style flavor home with MDH Tandoori Chicken Masala. Expertly crafted from a premium blend of fragrant, robust Indian spices, this mix infuses poultry, meat, or vegetables with an irresistible smoky aroma and rich savory depth. Perfect for baking, barbecue, or pan-roasting.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-024.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-025",
    "name": "Britannia Little Hearts Classic Crunch",
    "brand": "Britannia",
    "categoryId": "spices-masalas",
    "description": "Fall in love with the iconic sweetness and delightful crunch of Britannia Little Hearts. Baked to golden perfection with a delicate sugar glaze, these cute heart-shaped biscuits melt in your mouth and are the ideal companion for your tea breaks, everyday snacking, or sharing with friends.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-025.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-026",
    "name": "Tata Tea Gold Loose Black Tea (900g)",
    "brand": "Tata",
    "categoryId": "beverages",
    "description": "Experience an exquisite cup of tea with Tata Tea Gold. Crafted with a premium blend of full-bodied CTC tea granules and 15% gently rolled long tea leaves sourced from high-grown regions, this premium loose leaf black tea delivers a deep, satisfying taste and an irresistible aroma in every sip. Perfect for authentic traditional chai or a refreshing daily brew.",
    "priceSek": 129,
    
    "weight": "900g",
    "imageUrl": "/images/products/prod-026.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-027",
    "name": "Tata Tea Gold",
    "brand": "Tata",
    "categoryId": "beverages",
    "description": "Experience the exceptional taste of Tata Tea Gold, a luxurious tea blend crafted with 15% long leaves. Expertly rolled to heighten both flavor and aroma, this tea is your ideal companion for a refreshing and invigorating cup. Available in 250g, 500g, and 1kg packs, this tea offers a golden infusion that will elevate your tea time to a new level of indulgence.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-027.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-028",
    "name": "Kissan Mixed Fruit Jam",
    "brand": "Kissan",
    "categoryId": "spices-masalas",
    "description": "Start your mornings with the delightful sweetness of Kissan Mixed Fruit Jam. Made from a delicious blend of 8 real fruits including apples, oranges, mangoes, grapes, and pineapples, this smooth and vibrant spread pairs perfectly with fresh bread, toast, rotis, or pastries.",
    "priceSek": 49,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-028.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-029",
    "name": "Ragi Flour",
    "brand": "Ragi",
    "categoryId": "rice-flour",
    "description": "Discover the wholesome goodness of TRS Ragi Flour in a convenient 1kg pack, ideal for preparing authentic and nutritious traditional dishes. Made from high-quality millets, this gluten-free flour boasts exceptional nutritional benefits, ensuring a healthy addition to your meals. Perfect for baking, cooking, and more, TRS Ragi Flour is your go-to choice for a healthier lifestyle.",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-029.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-030",
    "name": "Whole Dhania",
    "brand": "Whole",
    "categoryId": "spices-masalas",
    "description": "Discover the vibrant flavor of our whole dhania in a convenient 100g pack. These premium coriander seeds are carefully selected to elevate your culinary creations with their aromatic and spicy notes. Perfect for enhancing a wide range of dishes, from curries to marinades, our whole dhania is a must-have in any spice collection. Experience the freshness and quality that make every meal a gourmet delight.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-030.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-031",
    "name": "Whole Jeera Cumin Seeds",
    "brand": "Whole",
    "categoryId": "spices-masalas",
    "description": "Discover the rich, aromatic flavor of our premium TRS Whole Jeera Cumin Seeds. Each 100g pack is perfect for adding a warm, earthy taste to a variety of dishes. Handpicked from the finest farms, our cumin seeds boast superior quality and freshness. A quintessential spice in many global cuisines, these seeds are small, uniform in size, and light brown. Elevate your culinary creations with the robust flavor of TRS Whole Jeera Cumin Seeds.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-031.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-032",
    "name": "White Maize Meal",
    "brand": "White",
    "categoryId": "spices-masalas",
    "description": "Discover the essential foundation for countless culinary creations with our premium White Maize Meal. Packaged in a convenient 1.5kg bag, this superior-quality maize meal is perfect for crafting an array of delicious dishes and everyday staples in your kitchen. Elevate your cooking and enjoy the rich, authentic taste that only the finest white maize meal can offer.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-032.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-033",
    "name": "Methi Fenugreek Seeds",
    "brand": "Methi",
    "categoryId": "spices-masalas",
    "description": "Unlock the full potential of your culinary and medicinal recipes with our premium Methi Fenugreek Seeds. This 100g pack is perfect for adding a burst of flavor and a host of health benefits to your dishes. Our high-quality fenugreek seeds are 100% natural, known for their rich, golden-brown hue and potent aroma. Whether you're crafting a gourmet meal or brewing a traditional herbal remedy, these seeds are your ideal partner.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-033.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-034",
    "name": "Garam Masala",
    "brand": "Garam",
    "categoryId": "spices-masalas",
    "description": "Experience the rich and aromatic blend of flavors with our TRS Garam Masala. This 100g pack is expertly crafted from a mix of premium spices that are perfect for elevating the taste of your culinary creations. Whether you're making traditional Indian dishes or experimenting with new recipes, this versatile spice blend is a must-have in your kitchen. Packed in a convenient resealable pouch to ensure lasting freshness, this Garam Masala will become your go-to ingredient for an authentic taste.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-034.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-035",
    "name": "TRS Chana Dal",
    "brand": "TRS",
    "categoryId": "lentils-beans",
    "description": "Introducing TRS Chana Dal,split chickpeas perfect for your culinary adventures. Known for its high protein content and versatility, Chana Dal is essential for crafting delicious soups, hearty stews, and flavorful curries. The golden-yellow pulses not only add rich texture and taste to your dishes but also bring wholesome nutrition. Elevate your cooking with this must-have ingredient and experience the authentic flavors of traditional cuisine.",
    "priceSek": 36,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-035.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-036",
    "name": "TRS Fennel Seeds",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "TRS Fennel Seeds, also known as 'soof', are presented in a convenient 100g (3.5oz) bag. Carefully chosen for their rich flavor and vibrant green color, these seeds will elevate your culinary creations. Ideal for both sweet and savory dishes, TRS Fennel Seeds add a distinctive anise-like aroma and taste, making them a versatile addition to your kitchen pantry. Whether you're spicing up a curry, creating mouthwatering desserts, or brewing a soothing tea, these premium fennel seeds offer endless possibilities.",
    "priceSek": 20,
    "originalPriceSek": 25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-036.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-037",
    "name": "Dhania Powder",
    "brand": "Dhania",
    "categoryId": "spices-masalas",
    "description": "Discover the authentic essence of Asian cuisine with TRS Dhania Powder. This 100g pack of premium Coriander Powder is meticulously ground from the finest coriander seeds to ensure a rich, aromatic flavor that enhances a variety of dishes. Perfect for curries, stews, and marinades, our high-quality spice promises to elevate your culinary creations with its distinctive taste and fragrance. This vibrant, earthy spice is a must-have in any kitchen, bringing a touch of exotic flair to your meals.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-037.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-038",
    "name": "Ground Cumin",
    "brand": "Ground",
    "categoryId": "spices-masalas",
    "description": "Discover the rich, aromatic essence of TRS Ground Cumin, masterfully ground to perfection. This 100g pack offers superior quality cumin that enhances the flavor of your culinary creations, from hearty stews to delicate marinades. The finely textured, golden-brown cumin powder ensures a burst of authentic taste in every sprinkle, making it an indispensable addition to your spice collection. Elevate your dishes with the distinctive, warm notes of TRS Ground Cumin.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-038.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-039",
    "name": "Crushed Chillies",
    "brand": "Crushed",
    "categoryId": "spices-masalas",
    "description": "Experience the fiery intensity and vibrant flavor of TRS Extra Hot Crushed Chillies. This 100g pack is perfect for adding a powerful spicy kick to any dish, making it a must-have for those who crave heat in their culinary creations. The finely crushed chillies are rich red in color, bringing not only heat but also a burst of vibrant color to your meals. Ideal for seasoning, marinades, or as a finishing touch to your favorite recipes, this premium-quality product is a staple for spice lovers.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-039.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-040",
    "name": "Desiccated Coconut (Fine)",
    "brand": "Desiccated",
    "categoryId": "spices-masalas",
    "description": "Introducing our premium Desiccated Coconut (Fine) - a 300g package of finely desiccated, pure white coconut, perfect for all your baking and cooking needs. This high-quality product is meticulously prepared to add a burst of tropical flavor to your cakes, cookies, pies, and a myriad of other dishes. With its consistent fine texture, it blends seamlessly into your recipes, ensuring a delightful taste and flawless finish every time. Elevate your culinary creations with our Desiccated Coconut and experience the true essence of fresh coconut in a convenient, easy-to-use form.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-040.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-041",
    "name": "Urid Beans",
    "brand": "Urid",
    "categoryId": "spices-masalas",
    "description": "Discover the perfect ingredient to elevate your culinary creations with our 500g pack of Urid Beans. Renowned for their exceptional protein content, these versatile beans are ideal for enhancing the flavor and nutritional profile of soups, stews, and vegetarian dishes. With their distinctive creamy color and smooth texture, our Urid Beans are a must-have in every kitchen pantry.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-041.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-042",
    "name": "Chilli Powder",
    "brand": "Chilli",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with our TRS brand chilli powder, available in a generous 400g pack. This vibrant, red-hued spice is perfect for infusing your dishes with a delightful balance of heat and rich flavor. Whether you're crafting a fiery curry, spicing up a marinade, or adding an extra kick to your everyday recipes, this premium quality chilli powder is your go-to ingredient for authentic taste and aroma. Don't settle for ordinary, make every meal extraordinary with TRS chilli powder.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-042.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-043",
    "name": "TRS Toor Dal",
    "brand": "TRS",
    "categoryId": "lentils-beans",
    "description": "Experience the taste of tradition with our TRS Toor Dal, presented in a convenient 500g pack. These premium-quality, golden-yellow lentils are an essential ingredient in Indian cuisine, perfect for crafting a variety of mouth-watering dishes. Whether you’re making a hearty dal tadka or enriching a curry, these lentils promise to deliver authentic flavors and wholesome nutrition.",
    "priceSek": 49,
    "originalPriceSek": 61.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-043.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-044",
    "name": "Mung Dal",
    "brand": "Mung",
    "categoryId": "lentils-beans",
    "description": "Discover the exceptional quality of our premium Mung Dal, presented in a substantial 2kg (4.4lbs) bag. Commonly known as yellow split mung beans, our mung dal is perfect for enhancing a wide array of dishes. It is a beloved staple in many global cuisines, cherished for its rich nutritional profile. With its vibrant yellow color and irresistible taste, our mung dal is a must-have for any pantry, ensuring you create flavorful and healthy meals every time.",
    "priceSek": 70,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-044.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-045",
    "name": "Chana Dal",
    "brand": "Chana",
    "categoryId": "lentils-beans",
    "description": "Discover the culinary versatility of TRS Chana Dal with this 500g pack of split chickpeas. Whether you're crafting hearty soups, flavorful stews, or authentic traditional dishes, this premium dal is your go-to ingredient. Packaged in a vibrant pink bag, our Chana Dal not only stands out on your shelf but also ensures freshness and quality. Elevate your cooking with this essential Asian cuisine ingredient.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-045.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-046",
    "name": "Mung Beans",
    "brand": "Mung",
    "categoryId": "spices-masalas",
    "description": "Discover TRS Mung Beans - a nutritious and versatile addition to your kitchen. Packaged in a convenient 500g bag, these premium mung beans are perfect for healthy cooking. Packed with proteins and essential nutrients, they cater to a variety of dishes from soups to salads. Enjoy the freshness and quality of TRS Mung Beans to boost your everyday meals.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-046.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-047",
    "name": "Red Split Lentils",
    "brand": "Red",
    "categoryId": "lentils-beans",
    "description": "Discover the premium quality and rich flavor of TRS Red Split Lentils. This generous 500-gram (1.1 lbs) package of vibrant red lentils is perfect for an array of culinary delights, from hearty soups to flavorful stews and curries. Elevate your dishes with the finest lentils brought to you by Asia's top food brand.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-047.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-048",
    "name": "Red Kidney Beans",
    "brand": "Red",
    "categoryId": "spices-masalas",
    "description": "Discover the taste of premium quality with our 500g (1.1 lbs) pack of Red Kidney Beans from TRS. Renowned for their vibrant color and superior texture, these beans are perfect for a variety of dishes, from hearty soups to delicious salads. Elevate your culinary creations with the rich flavor and premium quality that TRS is known for. Experience the best in every bite.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-048.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-049",
    "name": "Flake Rice",
    "brand": "Flake",
    "categoryId": "rice-flour",
    "description": "Introducing our premium Medium Flake Rice, the must-have versatile ingredient for your kitchen. Boasting a light and fluffy texture, this rice is perfect for crafting delectable dishes, from hearty porridge to elegant desserts. Now available in a convenient 1 kg package, our flake rice promises to elevate your culinary creations with its exceptional quality. Free from artificial colors or preservatives, it's the ideal choice for health-conscious cooks who prioritize flavor and nutrition.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-049.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-050",
    "name": "TRS Whole Yellow Peas",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Discover the rich texture and exceptional flavor of TRS Whole Yellow Peas. This generous 500g pack is perfect for crafting a delightful array of Asian and vegetarian dishes. Renowned for their superior quality and vibrant yellow hue, these peas add a nutritious and delicious element to your meals. Enjoy the versatility and wholesome goodness that TRS Whole Yellow Peas bring to your kitchen.",
    "priceSek": 20,
    "originalPriceSek": 25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-050.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-051",
    "name": "TKS Urid Whole Gota",
    "brand": "TKS",
    "categoryId": "spices-masalas",
    "description": "Introducing the TKS Urid Whole Gota – a premium, 500-gram pack of whole urad beans renowned for their rich, savory flavor and exceptional nutritional benefits. Perfect for a multitude of culinary creations, this versatile legume is an essential addition to any pantry. Whether you're preparing traditional Indian dishes or experimenting with new recipes, TKS Urid Whole Gota will elevate your meals to a new level of deliciousness and health.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-051.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-052",
    "name": "TRS Urid Dal",
    "brand": "TRS",
    "categoryId": "lentils-beans",
    "description": "Experience the finest quality with TRS Urid Dal, your go-to ingredient for authentic Indian culinary delights! Our premium TRS Urid Dal is perfect for preparing delicious dal, curries, and an array of traditional dishes. Each 1kg (2.2lbs) pack contains meticulously selected and expertly split urid lentils, ensuring superior taste and texture in every bite. Elevate your cooking with TRS Urid Dal, an indispensable addition to any kitchen.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-052.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-053",
    "name": "Urid Dal Chilka",
    "brand": "Urid",
    "categoryId": "lentils-beans",
    "description": "Introducing our premium 500g package of Urid Dal Chilka from TRS, renowned for Asia's finest foods. These split black lentils are a versatile staple, perfect for enhancing your favorite Asian recipes with rich flavor and texture. The quality packaging ensures freshness and superior taste, making this an essential ingredient in your culinary repertoire.",
    "priceSek": 29,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-053.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-054",
    "name": "TRS Chick Peas",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Introducing TRS Chick Peas – a premium 500g (1.1lbs) pack perfect for all your culinary creations. These high-quality chickpeas are versatile and ideal for making hummus, vibrant salads, hearty stews, and so much more. TRS is renowned for delivering chickpeas with an incredible taste and superb texture, ensuring your dishes stand out every time. Elevate your cooking with these excellent chickpeas from TRS.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-054.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-055",
    "name": "Brown Lentils",
    "brand": "Brown",
    "categoryId": "lentils-beans",
    "description": "Discover the richness of TRS brown lentils in a 500g pack, perfect for adding depth and flavor to a variety of culinary creations. These high-quality lentils are versatile, nutrient-dense, and ideal for soups, stews, salads, and more. Their earthy taste and smooth texture make them an indispensable addition to your pantry. Take your dishes to the next level with this essential ingredient.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-055.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-056",
    "name": "Brown Mustard Seeds",
    "brand": "Brown",
    "categoryId": "spices-masalas",
    "description": "Discover the exotic, spicy tang of our premium Brown Mustard Seeds, meticulously packed in a convenient 100g package. These rich, nutty seeds are perfect for infusing your culinary creations with a robust flavor that's sure to impress. Ideal for enhancing the taste of sauces, dressings, pickles, and a wide array of dishes, our Brown Mustard Seeds will elevate your cooking to gourmet heights. Experience the vibrant color, texture, and taste that professional chefs adore.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-056.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-057",
    "name": "Black Pepper Powder",
    "brand": "Black",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite aroma and taste of our finely ground Black Pepper Powder. Packaged in a convenient 100g container, this premium black pepper is the perfect ingredient to elevate your culinary creations. Whether you're seasoning a savory dish or adding a finishing touch to a gourmet meal, our black pepper promises to deliver unparalleled flavor and freshness. Ideal for home cooks and professional chefs alike, this essential spice will become a staple in your kitchen. Sourced from the finest quality peppers, our powder ensures a consistent and rich taste every time.",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-057.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-058",
    "name": "TRS Coarse Black Pepper",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite taste of TRS Coarse Black Pepper. This 100g pack is perfect for infusing your meals with a bold and aromatic flavor. Whether you're sprinkling it over your favorite dishes or incorporating it into your culinary creations, this premium quality black pepper is sure to elevate your cooking experience. Our coarse grind ensures maximum flavor release, making it an indispensable addition to your spice collection.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-058.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-059",
    "name": "TRS All Purpose Seasoning",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Discover the ultimate flavor enhancer with TRS All-Purpose Seasoning! This versatile spice blend is designed to elevate the taste of any dish, from everyday meals to gourmet creations. Encased in a convenient 100g (3.5oz) bag, its robust and aromatic blend ensures every bite is packed with rich, savory goodness. Perfect for grilling, roasting, or adding a zing to your favorite recipes, TRS All-Purpose Seasoning is an essential addition to your kitchen. Embrace the convenience and flavor it offers, making cooking an effortless pleasure.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-059.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-060",
    "name": "Bay Leaves",
    "brand": "Bay",
    "categoryId": "spices-masalas",
    "description": "Experience the culinary magic of Annam Bay Leaves with our premium 50g pack of dried leaves. Renowned for their unmatched quality, these bay leaves are perfect for infusing an irresistible aroma and deep flavors into your favorite dishes. Whether you're simmering soups, stews, or making marinades, our bay leaves are essential for any gourmet kitchen. Each leaf is naturally dried to preserve its rich green color and robust flavor, ensuring you get the best with every use.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-060.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-061",
    "name": "Black Cardamom",
    "brand": "Black",
    "categoryId": "spices-masalas",
    "description": "Discover the aromatic essence of TRS Black Cardamom with this 50g pack, renowned for its unique smoky flavor and rich aroma. Perfect for enhancing the taste of your favorite dishes, this premium quality spice is a must-have in any culinary collection. Ideal for curries, stews, and marinades, experience the depth of flavor that only TRS Black Cardamom can offer.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-061.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-062",
    "name": "TRS Star Aniseeds",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with TRS Star Aniseeds. Each packet of these premium star anise seeds is perfect for infusing your dishes with a rich, aromatic, and sweet-spicy flavor. Ideal for both savory and sweet recipes, these star aniseeds are a must-have in every kitchen. Discover the quality and freshness of TRS Star Aniseeds and transform your meals into gourmet delights. Available in convenient 50g packets. Pick your pack today and experience the superior taste and aroma.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-062.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-063",
    "name": "TRS Ajwain Seeds",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Discover the exceptional flavor of TRS Ajwain Seeds with our 100g packet of premium quality seeds. Renowned for their distinct aroma and culinary versatility, these seeds are perfect for enhancing the taste of your favorite dishes. Whether you're preparing traditional Indian cuisine or experimenting with new recipes, our high-quality Ajwain seeds are the ideal ingredient to add a unique and delicious touch. Indulge in the rich flavor and superior quality that TRS brings to your kitchen.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-063.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-064",
    "name": "Haldiram's All In One Namkeen",
    "brand": "Haldiram's",
    "categoryId": "snacks-sweets",
    "description": "Indulge in the irresistible taste of Haldiram's All In One Namkeen. This 200g pack is a delightful mix of spicy, crunchy, and savory ingredients, perfectly crafted to satisfy your cravings at any time of the day. Whether you're hosting a party, craving a mid-day snack, or need a tasty treat to accompany your evening tea, Haldiram's All In One Namkeen is the ideal choice. Enjoy the fusion of vibrant flavors in every bite!",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-064.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-065",
    "name": "Haldiram's Southern Delights Murukku",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Savor the authentic flavors of South India with Haldiram's Southern Delights Murukku. This delicious and crunchy snack made from finely milled rice flour is perfect for any time of the day, whether you're looking for a quick bite or a tasty companion with your tea. Indulge in the traditional taste that has been perfected for generations. Each packet offers a generous portion, ensuring you have enough to share with friends and family. Available in vibrant packaging that preserves freshness and enhances appeal.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-065.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-066",
    "name": "Haldiram's Bombay Mix",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Indulge in the mouthwatering crunch of Haldiram's Bombay Mix with this 200g pack. This vibrant and savory assortment of traditional Indian snacks is perfect for serving with your favorite cup of tea or enjoying as a delectable standalone treat. Made with high-quality ingredients, the Bombay Mix boasts a dynamic blend of bold flavors and crispy textures, making every bite a delightful experience. Ideal for sharing with friends and family or keeping all to yourself!",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-066.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-067",
    "name": "Haldiram's Bhujia",
    "brand": "Haldiram's",
    "categoryId": "snacks-sweets",
    "description": "Indulge in the delightful crunch and spicy zest of Haldiram's Bhujia! This irresistible snack hails from India and is renowned for its distinctive flavor and perfect texture. Expertly crafted to tantalize your taste buds, each serving promises a burst of spicy and savory goodness. Available in a convenient 200g pack, Haldiram's Bhujia is perfect for enjoying at home or on the go. Don't miss out on this quintessential Indian treat that promises to elevate your snacking experience.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-067.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-068",
    "name": "Haldiram's Navrattan",
    "brand": "Haldiram's",
    "categoryId": "rice-flour",
    "description": "Indulge in the irresistible flavors of Haldiram's Navrattan, a 220g packet brimming with an exquisite mix of savory snacks. Perfectly crafted to tantalize your taste buds, this delightful blend offers a symphony of textures and spices in every bite. Whether you're hosting a party or simply craving a delicious snack, Haldiram's Navrattan is your go-to choice for unparalleled satisfaction.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-068.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-069",
    "name": "Haldiram's Panchrattan",
    "brand": "Haldiram's",
    "categoryId": "rice-flour",
    "description": "Indulge in the exquisite taste of Haldiram's Panchrattan, a delightful blend of crunchy nuts and savory dried noodles, perfectly packed in a generous 400g bag. This premium snack mix promises a harmonious medley of flavors that will tantalize your taste buds with every bite. Whether you're hosting a gathering, enjoying a movie night, or simply craving a flavorful snack, Haldiram's Panchrattan is the quintessential choice for any occasion. Savor the richness of tradition and quality, all in one delicious package.",
    "priceSek": 28,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-069.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-070",
    "name": "Methi Sev",
    "brand": "Methi",
    "categoryId": "spices-masalas",
    "description": "Indulge in the irresistible taste of Haldiram's Methi Sev, a savory snack meticulously crafted from premium gram flour and infused with the rich flavor of fenugreek. This 200g pack promises a delightful crunch and a spicy kick that's perfect for snack lovers seeking a wholesome treat. Ideal for any occasion, this vibrant yellow snack not only satisfies your cravings but also adds a touch of tradition to your palate. Whether you're hosting a party or simply enjoying a peaceful evening at home, Haldiram's Methi Sev is your perfect companion.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-070.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-071",
    "name": "Haldiram's Long Sev",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Indulge in the rich flavors of Haldiram's Long Sev! This 200g pack of crispy, golden-yellow sev made from fine chickpea flour brings the authentic taste of India right to your snack cupboard. Perfect for any time of day, whether you’re hosting guests or craving a quick bite, this savory treat guarantees freshness and satisfaction in every bite. Stock up now and experience the irresistible taste of Haldiram’s Long Sev!",
    "priceSek": 35,
    "originalPriceSek": 43.75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-071.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-072",
    "name": "Mini Bhakhar Badi",
    "brand": "Mini",
    "categoryId": "spices-masalas",
    "description": "Dive into the irresistible taste of Mini Bhakhar Badi — a cherished traditional Gujarati treat masterfully crafted by Haldiram's. Relish the spicy and crunchy rolls made from a rich blend of wheat and chickpea flour. Ideal for anytime snacking, this savory delight guarantees the perfect balance of texture and flavor. Enjoy the unmatched quality and authenticity that have made Haldiram's a household name. Available in attractive, bite-sized pieces, these delicious snacks are the perfect companion for your tea breaks or festive gatherings.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-072.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-073",
    "name": "Haldiram’s Dakshin Express Madras Mixture",
    "brand": "Haldiram’s",
    "categoryId": "spices-masalas",
    "description": "Haldiram's Dakshin Express Madras Mixture is an exquisite blend of savory delights that captures the authentic flavors of Southern India. This premium namkeen mix is thoughtfully crafted to offer a tantalizing snacking experience, with a medley of delicious ingredients that promise to delight your taste buds. Perfect for every occasion, enjoy the irresistible crunch and rich taste in every bite. Available in a convenient 200g pack, it's the ideal snack choice for your pantry or on-the-go cravings.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-073.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-074",
    "name": "Haldiram's Golden Mixture",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Indulge in the exquisite taste of Haldiram's Golden Mixture, a beloved snack that brings together mildly spicy chickpea flour noodles, crunchy peanuts, and savory lentils. This irresistible blend, packed in a convenient 150g (5.3oz) pack, is perfect for snacking anytime, anywhere. Whether you're hosting a party or enjoying a quiet evening at home, Haldiram's Golden Mixture is an ideal choice for adding a touch of deliciousness to any moment.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-074.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-075",
    "name": "Haldiram's Boondi Masala",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Discover the irresistible taste of Haldiram's Boondi Masala, presented in a convenient 200g pack. These crunchy and spicy chickpea flour puffs are perfect for snacking and can elevate any dish with their bold flavor. Enjoy them straight from the packet or add them to your favorite salads, chaats, and raitas for that extra zing and crunch. Indulge in the traditional taste of India with every bite.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-075.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-076",
    "name": "Haldiram's Chatpata Dal",
    "brand": "Haldiram's",
    "categoryId": "lentils-beans",
    "description": "Indulge in the delightful crunch and tangy flavor of Haldiram's Chatpata Dal! This popular Indian snack, made from perfectly fried and spiced lentils, comes in a 200g pack, making it ideal for a quick bite or as an accompaniment to your favorite meals. Enjoy the irresistible taste that's both zesty and satisfying.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-076.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-077",
    "name": "Boondi",
    "brand": "Boondi",
    "categoryId": "spices-masalas",
    "description": "Discover the irresistible taste of Haldiram's Boondi, a traditional Indian snack crafted from small, perfectly crispy, and delightfully spicy gram flour pearls. Each 220g packet promises a burst of authentic flavors, making it an ideal companion for your tea-time or a delicious topping for raitas and chaats. This vibrant, golden-yellow delight comes in a conveniently sized, resealable pack to ensure lasting freshness. Enhance your snacking experience with this premium quality, mouth-watering treat today.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-077.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-078",
    "name": "Haldiram's Gujarati Mix",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Indulge in the irresistible flavors of Haldiram's Gujarati Mix! This 200g bag of savory delight features a tantalizing blend of spices, crunchy lentils, and peanuts. Perfect for satisfying your snack cravings any time of day. Each bite delivers a burst of authentic Gujarati taste, making it a must-have addition to your pantry. Whether you are entertaining guests or simply enjoying a quick snack, Haldiram's Gujarati Mix promises to deliver an unforgettable taste experience. Don't miss out on this premium quality snack that brings the rich culinary traditions of Gujarat straight to your home.",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-078.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-079",
    "name": "Haldiram's Southern Delights Chakoli",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Indulge in the delightful crunch of Haldiram's Southern Delights Chakoli, a delectable snack crafted from premium rice flour. Perfectly seasoned to deliver an irresistible flavor, this crispy treat is ideal for enjoying with your afternoon tea or as a light, satisfying snack anytime. Available in a family-sized 200g pack, these golden-brown spirals bring a taste of Southern India to your home with every bite.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-079.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-080",
    "name": "Fortune Chakki Fresh Atta",
    "brand": "Fortune",
    "categoryId": "rice-flour",
    "description": "Experience the wholesome goodness of Fortune Chakki Fresh Atta with this 5kg pack. Crafted from 100% whole wheat, it delivers an authentic taste, delightful aroma, and high fibre content for your cooking needs. Perfect for making soft and fluffy rotis, this premium flour ensures your meals are as delicious and nutritious as they can be. Elevate your culinary creations with Fortune Chakki Fresh Atta, where quality meets flavor.",
    "priceSek": 85,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-080.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-081",
    "name": "Garimaa Gold Aromatic Basmati Rice",
    "brand": "Garimaa",
    "categoryId": "rice-flour",
    "description": "Introducing Garimaa Gold Aromatic Basmati Rice, a premium 5kg pack of exquisitely long and aromatic grains perfect for crafting delectable biryanis and other special dishes. Renowned for its rich, flavorful taste and captivating fragrance, this top-tier basmati rice is a cherished choice among discerning rice enthusiasts. Elevate your culinary creations with the unparalleled quality and aroma of Garimaa Gold.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-081.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-082",
    "name": "Telugu Foods Chethi Chekkalu",
    "brand": "Telugu",
    "categoryId": "spices-masalas",
    "description": "Experience the delightful crunch of Telugu Foods Chethi Chekkalu, crafted with 100% natural ingredients. These traditional snacks are free from added colors and preservatives, ensuring a pure and authentic taste. Perfect for anyone seeking a wholesome, flavorful treat that brings the essence of Telugu cuisine to your snack time. Available in convenient pack sizes to suit all your snacking needs.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-082.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-083",
    "name": "Swetha Telugu Foods Atukula Mixture",
    "brand": "Swetha",
    "categoryId": "spices-masalas",
    "description": "Indulge in the rich and authentic flavors of Swetha Telugu Foods Atukula Mixture. Crafted from an exquisite blend of all-natural ingredients, this traditional Indian snack is free from any added colors or preservatives. Experience a truly wholesome and delightful snacking rendezvous with every bite. Available in a generous 500g pack, perfect for sharing with family and friends or savoring on your own!",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-083.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-084",
    "name": "Telugu Foods Chekkalu",
    "brand": "Telugu",
    "categoryId": "spices-masalas",
    "description": "Experience an explosion of flavor with Telugu Foods Chekkalu – a crunchy, mouth-watering snack inspired by traditional South Indian cuisine. Made with 100% natural ingredients, our Chekkalu contains no added colors or preservatives, ensuring you indulge in a guilt-free treat. Perfect for any occasion, this snack is designed to satisfy your cravings with its unique taste and crisp texture. Available in a generously sized 200g packet, you'll have plenty to share (or not!). Be ready to be captivated by the authentic taste of the South that's perfect for every snacking moment.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-084.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-085",
    "name": "Ginger Murukulu",
    "brand": "Ginger",
    "categoryId": "spices-masalas",
    "description": "Indulge in the rich flavors of Telugu Foods' Ginger Murukulu! Crafted with all-natural ingredients and free from artificial colors, this delicious snack offers a perfect blend of traditional taste and wholesome goodness. Each pack is bursting with the zesty kick of ginger, making it an irresistible treat for any time of the day. Whether you're craving a crunchy delight during your evening tea or looking for a savory addition to your snack collection, our Ginger Murukulu is the ideal choice. Choose quality, choose Telugu Foods!",
    "priceSek": 30,
    "originalPriceSek": 37.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-085.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-086",
    "name": "Kara Boondhi",
    "brand": "Kara",
    "categoryId": "spices-masalas",
    "description": "Treat yourself to the rich, authentic taste of South India with Kara Boondhi from Telugu Foods. This delectable snack, crafted from the finest natural ingredients, boasts a spicy, savory flavor that is sure to delight your taste buds. Free from added colors and preservatives, it promises a wholesome, traditional indulgence. Each pack contains 200 grams of golden, crispy Kara Boondhi, perfect for enjoying alone or sharing with friends and family. Experience the vibrant taste of South Indian cuisine with this must-have snack!",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-086.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-087",
    "name": "Chekkalu",
    "brand": "Chekkalu",
    "categoryId": "spices-masalas",
    "description": "Indulge in the delightful taste of our Chekkalu, a pack of crispy and savory traditional South Indian snacks. Crafted with choice natural ingredients, these treats come with no added colors or preservatives, ensuring an authentic and wholesome experience in every bite. Each piece offers a perfect balance of flavor and crunch, making it an ideal snack option for all occasions. Available in a convenient 200g pack, they are perfect for sharing with family and friends or enjoying on your own. Get ready to embark on a flavorful journey with every bite of these delicious Chekkalu.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-087.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-088",
    "name": "Atukula Mixture",
    "brand": "Atukula",
    "categoryId": "spices-masalas",
    "description": "Indulge in the crunchy delight of Atukula Mixture, a mouth-watering snack crafted with all-natural ingredients. Free from added colors and preservatives, it promises a pure and guilt-free snacking experience. Ideal for any time of the day, this healthy mix is the perfect companion for your tea breaks or evening munchies. Available in 250g and 500g packs with a golden-brown, tempting appearance that will make you reach for more.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-088.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-089",
    "name": "Telugu Foods Andhra Mixture",
    "brand": "Telugu",
    "categoryId": "spices-masalas",
    "description": "Indulge in the delightful crunch of Telugu Foods Andhra Mixture, a traditional Indian snack crafted from high-quality natural ingredients and free of artificial colors. Perfect for a quick and satisfying treat, this mixture offers an authentic taste experience you won't find anywhere else. Available in a generously-sized 400g pack, it's ideal for sharing with friends and family or enjoying on your own. Treat yourself to the bold flavors and wholesome goodness of Andhra Mixture today!",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-089.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-090",
    "name": "Swetha Telugu Foods Karapusa",
    "brand": "Swetha",
    "categoryId": "spices-masalas",
    "description": "Introducing Swetha Telugu Foods Karapusa – a tantalizing and crispy traditional Indian snack meticulously crafted from premium chickpea flour and rice flour. Savor the robust flavors and delightful crunch that make it perfect for any time snacking. Our Karapusa is free from added colors or preservatives and made with all-natural ingredients, ensuring you get a wholesome treat in every bite. Available now in convenient 200g packets for your snacking pleasure.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-090.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-091",
    "name": "Kerala Mixture",
    "brand": "Kerala",
    "categoryId": "spices-masalas",
    "description": "Experience the authentic taste of Kerala with 'Go Within' Kerala Mixture - a delectable traditional Indian snack crafted from all-natural ingredients. Free from added colors and preservatives, this snack exemplifies purity and flavor. Perfect for any occasion, this mix melds the bold flavors of spices with the crunch of natural goodness. Available in convenient packaging and a vibrantly colorful mix to delight your senses!",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-091.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-092",
    "name": "Banana Chips",
    "brand": "Banana",
    "categoryId": "spices-masalas",
    "description": "Indulge in the delightful crunch of Go Within's Banana Chips! Our hand-made banana chips are crafted with the finest natural ingredients, ensuring a savory snack experience without any added colors or preservatives. Perfect for on-the-go munching or a healthy addition to your meals, each bag is packed with flavor and goodness. Treat yourself to the taste of freshness in every bite!",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-092.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-093",
    "name": "Ribbon Pakodi",
    "brand": "Ribbon",
    "categoryId": "spices-masalas",
    "description": "Indulge in the exquisite taste of Ribbon Pakodi by Telugu Foods, a handcrafted South Indian delicacy. This irresistible snack is made from all-natural ingredients, ensuring every piece is free from artificial colors and preservatives. Enjoy the perfect crunch and authentic flavor that make Ribbon Pakodi a standout treat for any occasion. Each pack comes in a generous size, providing plenty of crispy goodness to share.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-093.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-094",
    "name": "Swetha Telugu Foods Mixed Vegetable Pickle",
    "brand": "Swetha",
    "categoryId": "pickles-chutneys",
    "description": "Discover the authentic taste of Swetha Telugu Foods Mixed Vegetable Pickle! This delightful jar of mixed vegetables and garlic is meticulously crafted without any preservatives, ensuring the purest flavors. Each jar contains a generous net quantity of 300g, bursting with robust, tangy, and zesty goodness. Perfectly sized to fit in your pantry or fridge, our glossy, vibrant-colored pickle is the ideal accompaniment to any meal. Experience the homemade charm and tradition in every bite, elevating your dining experience to a new level.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-094.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-095",
    "name": "Swetha Telugu Lime Pickle",
    "brand": "Swetha",
    "categoryId": "pickles-chutneys",
    "description": "Experience the authentic taste of India with Swetha Telugu Lime Pickle in Oil. This premium pickle is crafted with fresh, handpicked limes and aromatic garlic, delivering a perfect blend of tangy and spicy flavors that elevate any meal. Encased in a 300g jar, it’s ideal for flavor enthusiasts looking to add a zesty kick to their dishes. Whether paired with rice, bread, or curries, each spoonful bursts with traditional goodness and vibrant color. Savor the heritage of Indian cuisine with every bite of Swetha Telugu Lime Pickle.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-095.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-096",
    "name": "Mango Thokku Pickle",
    "brand": "Mango",
    "categoryId": "pickles-chutneys",
    "description": "Introducing our Mango Thokku Pickle from Swetha Telugu Foods – a tantalizing 300g jar of gourmet delight! Crafted with finely shredded mangoes and infused with robust garlic, this pickle bursts with authentic Telugu flavors. What sets this pickle apart is its purity – absolutely no preservatives are used, preserving the natural taste and quality. Whether you're looking to add a spicy twist to your meals or searching for a unique gift, this Mango Thokku Pickle is perfect for any occasion.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-096.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-097",
    "name": "Tomato Pickle with Garlic",
    "brand": "Tomato",
    "categoryId": "pickles-chutneys",
    "description": "Indulge in the vibrant flavors of Swetha Telugu Foods' Tomato Pickle with Garlic. This generous 300g jar holds a medley of spicy, tangy tomatoes perfectly melded with hearty garlic, designed to elevate any dish. Crafted without preservatives, our pickle guarantees an authentic and wholesome taste experience. Ideal for adding a zesty kick to your meals, this bright red delight is a must-have in your pantry.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-097.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-098",
    "name": "Mango Avakaya Pickle",
    "brand": "Mango",
    "categoryId": "pickles-chutneys",
    "description": "Indulge in the rich and authentic flavors of our Mango Avakaya Pickle, a 300g jar of traditional delight. Carefully crafted with Chinna Rasaalu mangoes, this pickle offers a tantalizing blend of fresh mangoes, exotic spices, and aromatic garlic. Free from preservatives, it's the perfect way to experience the true taste of Telugu cuisine. Add a burst of flavor to any meal with this handmade masterpiece, promising both quality and tradition in every bite.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-098.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-099",
    "name": "Tomato Pickle",
    "brand": "Tomato",
    "categoryId": "pickles-chutneys",
    "description": "Discover the exquisite taste of our Tomato Pickle with Garlic, meticulously crafted to infuse your dishes with a tangy and savory kick. Packed in a 12-ounce jar, this vibrant red pickle is hand-made using the freshest tomatoes and premium garlic, ensuring every bite bursts with flavor. Perfect for enhancing your meals, salads, and sandwiches, this versatile condiment is a must-have in your pantry. Experience the homemade goodness and elevate your culinary creations with our delicious Tomato Pickle.",
    "priceSek": 40,
    "originalPriceSek": 50,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-099.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-100",
    "name": "Priya Mango Avakaya Pickle",
    "brand": "Priya",
    "categoryId": "pickles-chutneys",
    "description": "Introducing the Priya Mango Avakaya Pickle, a delectable blend of spicy and tangy flavors made from premium green mangoes, seasoned with aromatic garlic. This authentic Indian pickle is meticulously curated to deliver an explosion of flavor with every bite. Housed in a convenient jar with a pristine white cap, the label showcases vibrant green mangoes, promising freshness and quality. Ideal for pairing with your favorite meals or as a tantalizing snack. Available in a generous 500g jar, perfect for sharing with family and friends.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-100.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-101",
    "name": "Gongura Onion Pickle",
    "brand": "Gongura",
    "categoryId": "pickles-chutneys",
    "description": "Introducing Priya Gongura Onion Pickle without garlic—a delightful blend crafted with premium ingredients, perfect for adding zest to your meals. Packed in a vibrant, eye-catching jar, this 250g treasure is ideal for those seeking an authentic, flavorful experience without the overpowering taste of garlic. Elevate your culinary creations with this must-have condiment that promises to be a hit at your dining table.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-101.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-102",
    "name": "Priya Citron Pickle",
    "brand": "Priya",
    "categoryId": "pickles-chutneys",
    "description": "Discover the burst of tangy delight with Priya Citron Pickle! Made from carefully selected citrons, this pickle offers an unparalleled flavor experience. What sets it apart is its garlic-free formulation, making it perfect for those who prefer their condiments without garlic. Whether you're spicing up your daily meals or adding a zestful accompaniment to traditional dishes, Priya Citron Pickle is your go-to choice. Packaged in a convenient 250g jar, its vibrant yellow hue adds visual appeal to your dining table, making it as attractive as it is delicious.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-102.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-103",
    "name": "Cut Mango Pickle",
    "brand": "Cut",
    "categoryId": "pickles-chutneys",
    "description": "Discover the irresistible taste of our Cut Mango Pickle, a delectable and zesty condiment enriched with the bold flavor of garlic. Perfectly sliced mango pieces steeped in a savory blend, this pickle elevates any meal with its tangy goodness. Packaged in a convenient jar, it's an essential addition to your pantry.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-103.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-104",
    "name": "Priya Mango Thokku Pickle",
    "brand": "Priya",
    "categoryId": "pickles-chutneys",
    "description": "Indulge in the irresistible flavors of Priya Mango Thokku Pickle, a mouth-watering condiment crafted from fresh, juicy mangoes and aromatic garlic. This tangy and spicy delight is the perfect companion for your meals, transforming everyday dishes into gourmet experiences. Available in a convenient 300g jar, Priya Mango Thokku Pickle adds a burst of flavor to your snacks, sandwiches, and traditional meals. Brighten up your pantry with this vibrant, must-have pickle.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-104.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-105",
    "name": "Amla Pickle",
    "brand": "Amla",
    "categoryId": "pickles-chutneys",
    "description": "Experience a burst of flavors with our Amla Pickle with Garlic! This delectable and tangy condiment is crafted to enhance the taste of your meals, making every bite unforgettable. Packed in a convenient 250g jar, the vibrant blend of amla and garlic creates a harmonious balance that will leave your taste buds craving more. Perfect for pairing with your favorite dishes, this pickle also boasts natural ingredients and no artificial preservatives, ensuring a healthy addition to your pantry.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-105.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-106",
    "name": "Shan Mango Pickle",
    "brand": "Shan",
    "categoryId": "pickles-chutneys",
    "description": "Indulge in the zest of Shan Mango Pickle – a delightfully spicy and tangy condiment made from premium, fresh mango chunks. Preserved in a rich blend of authentic spices, this pickle is the perfect accompaniment to elevate every meal. Available in a sleek, 550g jar, Shan Mango Pickle is your go-to for adding an irresistible burst of flavor to your culinary creations.",
    "priceSek": 30,
    "originalPriceSek": 37.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-106.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-107",
    "name": "Shan Mixed Pickle",
    "brand": "Shan",
    "categoryId": "pickles-chutneys",
    "description": "Introducing Shan Mixed Pickle, a tantalizing 300g jar packed with a medley of spicy vegetables preserved in flavorful oil. Perfectly crafted to infuse your meals with a burst of tangy, spicy zest, this versatile condiment elevates every dish. Ideal for those who love a punch of bold flavors, Shan Mixed Pickle is your go-to for adding excitement to rice, bread, curries, and snacks. Explore the vibrant hues and authentic taste of this premium pickle, making every meal a memorable experience.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-107.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-108",
    "name": "Jack Mackerel",
    "brand": "Jack",
    "categoryId": "spices-masalas",
    "description": "Discover the premium taste of Annam Supreme Quality Jack Mackerel, elegantly packed in a vibrant red-labeled tin. Each can contains succulent Jack Mackerel fillets immersed in their natural juices and lightly seasoned with salt, ensuring both flavor and freshness. Ideal for quick meals or gourmet recipes, delight your palate with unmatched quality and savor the essence of the ocean in every bite. Available in convenient 400g cans.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-108.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-109",
    "name": "Jack Mackerel in Tomato Sauce",
    "brand": "Jack",
    "categoryId": "spices-masalas",
    "description": "Indulge in our premium Jack Mackerel in Tomato Sauce, a can packed with high-quality fish in a rich tomato blend, making for a quick and delicious meal. The savory flavors and tender fish pieces are perfect for a variety of dishes or enjoyed on their own. Ideal for ready-to-eat meals, you’ll appreciate the convenience and taste of our Jack Mackerel. Available in a 400g can, its vibrant tomato sauce and high protein content make it a pantry must-have.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-109.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-110",
    "name": "Kesar Mango Pulp",
    "brand": "Kesar",
    "categoryId": "spices-masalas",
    "description": "Discover the luscious taste of our Premium Kesar Mango Pulp, conveniently packed in an 850g can. Bursting with the rich sweetness of hand-picked Kesar mangoes, this golden-hued pulp is the ideal ingredient for elevating your desserts, smoothies, and a variety of culinary creations. Experience the true essence of indulgence with every spoonful.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-110.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-111",
    "name": "Alphonso Mango Pulp",
    "brand": "Alphonso",
    "categoryId": "spices-masalas",
    "description": "Indulge in the delectable taste of premium Alphonso Mango Pulp, conveniently packed in this 850g (1lb 14oz) can. Our sweetened Alphonso mango pulp is perfect for creating refreshing beverages, delightful desserts, and a variety of culinary masterpieces. Enjoy the rich and natural flavor of Alphonso mangoes with every spoonful, and elevate your recipes to a gourmet level. Whether you're whipping up smoothies, ice creams, or traditional Indian sweets, this mango pulp is your go-to ingredient for adding a burst of tropical sunshine.",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-111.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-112",
    "name": "Steamed Wheat Flour",
    "brand": "Steamed",
    "categoryId": "rice-flour",
    "description": "Discover the essence of supreme quality with our Steamed Wheat Flour. Packaged in a generous 1kg size, this premium-grade flour is meticulously steamed to perfection. It’s the perfect choice for all your culinary adventures—whether you're baking bread, whipping up pastries, or creating savory dishes. Add a touch of excellence to your kitchen with our versatile and healthy steamed wheat flour.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-112.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-113",
    "name": "Rice Flour",
    "brand": "Rice",
    "categoryId": "rice-flour",
    "description": "Discover the superior quality of Annam's Rice Flour. This 500g pack is perfect for all your culinary creations, whether it's baking, cooking, or crafting delicate pastries. Renowned for its premium texture and purity, Annam Rice Flour ensures the best results in every dish. Elevate your kitchen experience with this versatile and essential ingredient.",
    "priceSek": 40,
    "originalPriceSek": 50,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-113.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-114",
    "name": "Puttu Flour White",
    "brand": "Puttu",
    "categoryId": "rice-flour",
    "description": "Discover the essence of traditional Kerala cuisine with our 1 kg pack of premium white puttu flour. Crafted to deliver an unmatched taste and perfect texture, this puttu flour promises an authentic breakfast experience that will transport you straight to the heart of Kerala. Ideal for creating soft, fluffy puttu that's a beloved staple of regional cuisine. Elevate your morning meals with this high-quality, easy-to-use flour.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-114.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-115",
    "name": "Puttu Flour Red",
    "brand": "Puttu",
    "categoryId": "rice-flour",
    "description": "Discover the essence of traditional South Indian cuisine with our premium Red Puttu Flour. Packaged in a convenient 1 kg bag, this high-quality, fine-textured flour allows you to effortlessly craft delicious and authentic Puttu right in your own kitchen. Perfect for those who appreciate the rich flavors of homemade South Indian dishes, our Red Puttu Flour guarantees a delectable culinary experience every time.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-115.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-116",
    "name": "Upma Rava",
    "brand": "Upma",
    "categoryId": "spices-masalas",
    "description": "Introducing our Upma Rava – a 1kg pack of premium-quality semolina, perfect for crafting a variety of delicious and wholesome dishes. This specialty from Andhra Pradesh is renowned for its superior texture and taste, making it an essential pantry staple. Ideal for upma, idlis, and even desserts, our Upma Rava is your key to versatile cooking and authentic flavors. Packaged for freshness and ease, experience the true essence of traditional Andhra cuisine right at your home.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-116.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-117",
    "name": "Chilli Powder - Extra Hot",
    "brand": "Chilli",
    "categoryId": "spices-masalas",
    "description": "Experience the fiery intensity of Annam's Extra Hot Chilli Powder with this 100g packet. Perfect for spice enthusiasts and culinary adventurers, this vibrant red powder will elevate your dishes with an unmistakable kick. Sprinkle it into curries, marinades, or any recipe that calls for an extra burst of heat. Handpicked and finely ground, this chili powder promises both quality and potency for all your cooking needs.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-117.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-118",
    "name": "Butler Chillies",
    "brand": "Butler",
    "categoryId": "spices-masalas",
    "description": "Introducing Butler Chillies - a 100g pack of vibrant, aromatic chillies, uniquely seasoned in rich, creamy yoghurt. These premium chillies offer a distinctive and tantalizing flavor that's perfect for enhancing a variety of dishes, from hearty stews to zesty sauces. Spice up your culinary creations with Butler Chillies and experience an unforgettable burst of flavor.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-118.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-119",
    "name": "Cardamom 200g",
    "brand": "Cardamom",
    "categoryId": "spices-masalas",
    "description": "Indulge in the exquisite aroma and flavor of our premium green cardamom pods, perfectly packed in a 200g size. Renowned for their rich, fragrant essence, these top-tier pods are indispensable for elevating your culinary creations, whether in cooking, baking, or adding a delightful note to your tea. Sourced for their superior quality, our cardamom pods guarantee a gourmet experience that enhances a wide array of dishes, making every recipe extraordinary.",
    "priceSek": 100,
    
    "weight": "200g",
    "imageUrl": "/images/products/prod-119.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-120",
    "name": "Cloves",
    "brand": "Cloves",
    "categoryId": "spices-masalas",
    "description": "Discover the exceptional flavor and quality of Annam's 50g pack of premium cloves. Perfect for enhancing your culinary creations and cherished for its medicinal benefits, these superior quality cloves are an essential addition to your pantry. Their rich aroma and intense taste will elevate your dishes, while their natural healing properties can provide wellness benefits. Each clove is handpicked to ensure the highest standard, offering you unmatched quality and satisfaction. Experience the best of nature with Annam’s finest cloves today.",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-120.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-121",
    "name": "Round Chillies",
    "brand": "Round",
    "categoryId": "spices-masalas",
    "description": "Discover the fiery essence of our premium quality 100g pack of round, sun-dried chillies. Perfect for infusing an irresistible heat and rich flavor into a wide range of culinary creations, these vibrant red chillies are a must-have for any kitchen. Elevate your dishes with a bold, spicy kick that promises to tantalize your taste buds.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-121.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-122",
    "name": "Coriander Seeds",
    "brand": "Coriander",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with our premium Coriander Seeds from Annam! Each 250g package is filled with high-quality seeds that burst with flavor, perfect for adding a delightful aromatic touch to your dishes. Known for their fresh, citrusy zing, our coriander seeds are a pantry must-have for any cooking enthusiast. Packaged for optimum freshness, these seeds promise to enhance your meals, from curries to salads, making them simply irresistible.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-122.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-123",
    "name": "Cumin Powder",
    "brand": "Cumin",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite taste of our premium Cumin Powder. Encased in a convenient 100g package, this finely ground cumin is perfect for adding a rich, earthy flavor to your culinary creations. Whether you're spicing up stews, marinades, or baked goods, this high-quality cumin powder will take your dishes to the next level. Elevate your cooking with the authentic aroma and robust taste of our cumin powder.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-123.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-124",
    "name": "Chillies With Stem",
    "brand": "Chillies",
    "categoryId": "spices-masalas",
    "description": "Discover the spice you’ve been missing with our 100g pack of premium quality whole chillies, complete with vibrant, natural stems. Perfect for adding a fiery kick and an aromatic burst to all your culinary creations. These chillies are ideal for everything from sizzling stir-fries to hearty stews, bringing both heat and distinctive flavor to your dishes. Handpicked for quality and freshness, our chillies stand out with their intense color and robust aroma.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-124.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-125",
    "name": "Turmeric Finger",
    "brand": "Turmeric",
    "categoryId": "spices-masalas",
    "description": "Experience the vibrant richness of our premium 100g Turmeric Fingers. Handpicked and meticulously packaged by NNAM Supreme Quality, these turmeric fingers are perfect for enhancing the color and flavor of your culinary creations. Renowned for their numerous health benefits, our turmeric fingers are a must-have staple in every kitchen. Distributed exclusively by transfood-grosshandel.de, this product promises unparalleled quality and satisfaction. Additionally, each package ensures the turmeric retains its bright, golden hue and potent aroma for maximum freshness.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-125.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-126",
    "name": "Cumin",
    "brand": "Cumin",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite flavor of our premium cumin seeds, meticulously selected and packed to enhance your culinary creations. Each 100g package is filled with high-quality, aromatic seeds stored in a durable, sealed bag to maintain peak freshness. Perfect for elevating the taste of your favorite dishes, these cumin seeds are an essential addition to any kitchen, offering robust flavor and versatility in every use. Whether you're preparing a hearty stew or a delicate soup, our cumin seeds are sure to bring a delightful depth of flavor.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-126.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-127",
    "name": "Mustard Powder",
    "brand": "Mustard",
    "categoryId": "spices-masalas",
    "description": "Experience culinary excellence with our premium Mustard Powder. This 100g pack of ultra-fine, golden-yellow mustard powder is perfect for enhancing the flavor of your favorite dishes. Whether you're whipping up a tangy vinaigrette, seasoning meats, or adding zest to your sauces, our mustard powder delivers unmatched quality and taste.",
    "priceSek": 35,
    "originalPriceSek": 43.75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-127.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-128",
    "name": "Crushed Pepper",
    "brand": "Crushed",
    "categoryId": "spices-masalas",
    "description": "Discover the robust flavor of Annam brand Crushed Pepper in a convenient 100g pack. Housed in a clear plastic bag with a striking red label, this freshly crushed black pepper is a versatile staple for any kitchen. Elevate your culinary creations with its bold, aromatic intensity, perfect for seasoning meats, soups, salads, and more. Our premium crushed pepper ensures that every dish you make is bursting with vivid, zesty flavor.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-128.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-129",
    "name": "Mustard Seeds",
    "brand": "Mustard",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with our premium quality mustard seeds. This 100g package brings an exceptional burst of flavor and spice to your favorite dishes. Ideal for pickling, rubs, and marinades, these golden-yellow seeds are the perfect ingredient to enhance your kitchen repertoire. Fresh and meticulously selected, our mustard seeds assure the highest standard for all your cooking needs.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-129.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-130",
    "name": "Pepper Powder",
    "brand": "Pepper",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite aroma and rich flavor of our premium Annam Pepper Powder, sourced directly from the lush landscapes of Sri Lanka. Each 100g pack consists of finely ground pepper that guarantees authenticity and enhances the taste of your culinary creations. Ideal for seasoning and cooking, this pepper powder is a must-have in any kitchen. Experience the difference with our top-quality spice, a perfect blend of tradition and excellence.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-130.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-131",
    "name": "Dried Curry Leaves",
    "brand": "Dried",
    "categoryId": "spices-masalas",
    "description": "Elevate your culinary creations with our premium Dried Curry Leaves. This 20-gram pack is meticulously curated to offer you the finest quality leaves, naturally dried to capture their vibrant green color and rich, aromatic essence. Perfect for infusing dishes with a distinct, authentic flavor, these curry leaves are a must-have ingredient for any kitchen. Add a touch of tradition and enhance the taste of your favorite recipes with ease.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-131.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-132",
    "name": "Black Salt Powder",
    "brand": "Black",
    "categoryId": "spices-masalas",
    "description": "Discover the exceptional flavor of our Black Salt Powder! This versatile ingredient boasts a rich, savory taste and a distinct aroma that will elevate your culinary creations. Perfect for enhancing the flavor of any dish, our premium black salt powder is packed in a 100g airtight package to ensure maximum freshness and quality. Whether you're seasoning a salad, spicing up a curry, or adding a unique touch to your favorite recipes, this product is an essential addition to your kitchen. Try it today and taste the difference!",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-132.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-133",
    "name": "Ajwain Seeds",
    "brand": "Ajwain",
    "categoryId": "spices-masalas",
    "description": "Discover the essence of authentic Indian cuisine with our Annam Ajwain Seeds, packaged conveniently in a 100g bag. Also known as carom seeds, these aromatic gems boast a unique flavor that elevates any dish. Ideal for enhancing the taste of curries, soups, and bread, our Ajwain seeds are a must-have in your spice collection. They feature a distinct earthy color and a potent aroma that promises to add depth and character to your recipes.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-133.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-134",
    "name": "Fenugreek Leaves",
    "brand": "Fenugreek",
    "categoryId": "spices-masalas",
    "description": "Introducing our premium quality 100g package of dried fenugreek leaves—an essential ingredient for any culinary enthusiast. Expertly selected and meticulously packed, these fenugreek leaves retain their rich, natural flavor and enticing aroma, perfect for adding a unique twist to your favorite dishes. Ideal for seasoning curries, stews, and sauces, our dried fenugreek leaves are a must-have in your kitchen arsenal. Experience the exceptional quality and taste that sets our product apart.",
    "priceSek": 50,
    "originalPriceSek": 62.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-134.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-135",
    "name": "Coriander Powder",
    "brand": "Coriander",
    "categoryId": "spices-masalas",
    "description": "Discover the essence of gourmet cooking with our Premium Coriander Powder. This 100g pack of finely ground coriander is your secret weapon for bringing mouth-watering flavor and aroma to any dish. Whether you're whipping up a curry, seasoning meats, or crafting unique culinary creations, our top-quality coriander powder promises to elevate your cooking to new heights. Packaged for freshness and convenience, this kitchen essential will surely become your go-to spice.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-135.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-136",
    "name": "Deepak Dalia",
    "brand": "Deepak",
    "categoryId": "lentils-beans",
    "description": "Introducing Deepak Dalia, your go-to choice for a wholesome and organic balanced diet. Our 500g bag is packed with fiber-rich goodness, ensuring you stay full and satisfied. Perfect for health-conscious individuals, this nutrient-dense Dalia is a must-have in your pantry.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-136.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-137",
    "name": "Deepak Multigrain Atta",
    "brand": "Deepak",
    "categoryId": "rice-flour",
    "description": "Experience the wholesome goodness of Deepak Multigrain Atta - a nutritious flour blend crafted from premium wheat, oats, chana, ragi, maize, and soya. Perfect for making soft and healthy rotis, parathas, or other breads, this multigrain atta ensures you'll enjoy the benefits of a balanced diet with every bite. Available in a convenient 1kg pack, Deepak Multigrain Atta offers the ideal solution for health-conscious individuals looking to add more variety and nutrition to their daily meals.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-137.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-138",
    "name": "Deepak Chakki Fresh Atta",
    "brand": "Deepak",
    "categoryId": "rice-flour",
    "description": "Experience the wholesome goodness of Deepak Chakki Fresh Atta, a 100% whole wheat flour meticulously packed to ensure premium quality and hygiene. Crafted to deliver soft, fluffy chapatis and rotis, this flour is the perfect foundation for a nutritious diet for your family. With no added maida, it supports a healthy lifestyle, making it an ideal choice for health-conscious individuals. Available in a convenient 5 kg pack, this flour sets a new standard in everyday cooking with its superior texture and nutritional benefits.",
    "priceSek": 75,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-138.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-139",
    "name": "Deepak Sooji",
    "brand": "Deepak",
    "categoryId": "spices-masalas",
    "description": "Introducing Deepak Sooji - a premium, 500g pack of hygienically sealed semolina, perfect for crafting a variety of mouth-watering dishes. Whether you're making idlis, upma, or halwa, our quality sooji promises to elevate your culinary creations. Packed with care to ensure freshness and purity, this versatile ingredient is a must-have in every kitchen.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-139.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-140",
    "name": "Deepak Maida",
    "brand": "Deepak",
    "categoryId": "spices-masalas",
    "description": "Introducing the Deepak Maida: a 500g pack of premium quality flour that ensures a fresh and pure taste for all your culinary masterpieces. Hygienically packed to maintain its superior quality, this finely milled flour is perfect for baking, cooking, and creating mouthwatering dishes. Available in a convenient size, it promises consistent texture and delightful results every time.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-140.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-141",
    "name": "Veetee Broken Basmati Rice",
    "brand": "Veetee",
    "categoryId": "rice-flour",
    "description": "Experience the exquisite quality of Veetee Broken Basmati Rice, available in a generous 20kg pack. Known for its aromatic fragrance and long, slender grains, this premium Basmati rice is the perfect cornerstone for an array of culinary delights. Elevate your meals with its rich taste and smooth texture, making it an ideal choice for biryanis, pilafs, and everyday dishes. Whether you're a professional chef or a home cook, Veetee Broken Basmati Rice guarantees a delightful dining experience.",
    "priceSek": 450,
    "originalPriceSek": 562.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-141.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-142",
    "name": "Annam Brand Ponni Boiled Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Presenting Annam Brand Ponni Boiled Rice in a convenient 10 kg bag! This premium-quality rice is renowned for its rich taste and versatility, making it an ideal choice for a myriad of culinary dishes. Carefully pre-boiled to lock in essential nutrients and enhance natural flavors, it's perfect for elevating your everyday meals. Whether you're cooking traditional recipes or experimenting with new cuisines, Annam Brand Ponni Boiled Rice delivers exceptional texture and taste every time. Experience the difference with this top-tier rice that promises both nutritional benefits and delightful flavor.",
    "priceSek": 250,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-142.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-143",
    "name": "Annam Idly Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Discover the premium quality of Annam Idly Rice, perfect for crafting authentic and fluffy South Indian idlis. This 10 kg pack of Annam brand rice guarantees the finest texture and taste, bringing traditional flavors right to your kitchen. Ideal for both daily meals and special occasions, our idly rice ensures perfect fermentation and steaming. Whether you're a home cook or a professional chef, elevate your culinary creations with this superior idly rice. Make every meal special with Annam Idly Rice.",
    "priceSek": 138,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-143.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-144",
    "name": "Red Raw Rice Unpolished",
    "brand": "Red",
    "categoryId": "rice-flour",
    "description": "Discover the rich and natural taste of our Red Raw Rice, expertly packed in a generous 5kg bag. This unpolished rice retains all its nutritional value, offering you superior quality and an authentic flavor experience. Ideal for health-conscious individuals and gourmet cooks alike, our Red Raw Rice is perfect for a variety of dishes, adding a unique and wholesome touch to your meals. With its vibrant color and exceptional quality, it's a pantry essential you won’t want to miss.",
    "priceSek": 200,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-144.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-145",
    "name": "Annam Ponni Raw Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Discover the exquisite taste and premium quality of Annam Ponni Raw Rice. This 5 kg bag of Annam brand Ponni raw rice is perfect for preparing an array of traditional and modern rice dishes. Renowned for its delicious flavor and high quality, Annam Ponni Raw Rice is your ideal choice for culinary excellence. Whether you're whipping up a family meal or testing out new recipes, this rice will elevate your dishes to new heights.",
    "priceSek": 150,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-145.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-146",
    "name": "Red Boiled Rice",
    "brand": "Red",
    "categoryId": "rice-flour",
    "description": "Experience culinary excellence with our 5kg pack of premium quality red boiled rice. Perfect for crafting a wide range of delectable and nutritious meals, this red boiled rice will elevate your dining experience. Whether you're making hearty family dinners or sophisticated gourmet dishes, our rice guarantees unmatched taste and texture.",
    "priceSek": 120,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-146.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-147",
    "name": "Red Raw Rice",
    "brand": "Red",
    "categoryId": "rice-flour",
    "description": "Introducing our Premium Red Raw Rice, a 1kg pack of exquisite rice sourced directly from the lush landscapes of Sri Lanka. This vibrant red rice is perfect for both traditional recipes and modern culinary creations, delivering exceptional taste and nutritional value. Experience the natural goodness and rich flavor that will elevate any dish you prepare. Whether you are making a hearty meal for your family or an elegant feast for guests, our Premium Red Raw Rice is your ideal choice.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-147.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-148",
    "name": "Annam Brown Sona Masoori Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Discover the exquisite taste of Brown Sona Masoori Rice – premium quality rice known for its rich and nutty flavor. Ideal for a myriad of dishes, this versatile rice enhances your meals with a delightful texture and aroma. Whether you're preparing a savory main course or a hearty side dish, our 1 kg package provides the perfect amount to satisfy your culinary needs. Elevate your cooking experience with the distinct quality and flavor of Brown Sona Masoori Rice.",
    "priceSek": 139,
    "originalPriceSek": 173.75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-148.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-149",
    "name": "Annam Jeera Samba Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Discover the exquisite flavor and unmatched aroma of our Jeera Samba Rice! This 10 kg pack is filled with small, fragrant grains, making it the ideal choice for a wide array of rice dishes, from biryanis to pulaos. Each grain cooks to perfection, promising a delightful dining experience. Elevate your meals with the premium quality of Jeera Samba Rice, famed for its texture and taste.",
    "priceSek": 235,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-149.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-150",
    "name": "Annam Supiri Keeri Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Experience the authentic taste of Sri Lanka with our premium 5kg bag of Supiri Keeri Rice. Renowned for its fine texture and aromatic flavor, this high-quality rice is perfect for crafting exquisite Sri Lankan dishes. Elevate your culinary creations with the best of Sri Lankan heritage, guaranteed to delight your taste buds with its unparalleled quality and freshness. Not only is it ideal for traditional recipes, but it also pairs wonderfully with a variety of international cuisines. Encased in a durable and easy-to-carry packaging, this rice ensures convenience and satisfaction.",
    "priceSek": 130,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-150.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-151",
    "name": "Annam Sona Masuri Rice 10kg",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Indulge in the exquisite taste of Annam Sona Masuri Rice, a premium rice variety celebrated for its delightful aroma and light, fluffy texture. This generous 10 kg bag is perfect for families, providing excellent value while ensuring every meal is a memorable experience. Whether you're preparing a simple everyday dish or an elaborate feast, Annam Sona Masuri Rice is your go-to choice for quality and flavor.",
    "priceSek": 260,
    
    "weight": "10kg",
    "imageUrl": "/images/products/prod-151.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-152",
    "name": "Black Eye Beans",
    "brand": "Black",
    "categoryId": "spices-masalas",
    "description": "Discover the premium quality of TRS Black Eye Beans in a convenient 500g pack, perfect for elevating a variety of dishes. These beans, known for their distinctive black 'eye' and creamy white texture, are ideal for soups, stews, salads, and more. Add a nutritious and delicious touch to your meals with TRS Black Eye Beans, a staple for any well-stocked pantry.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-152.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-153",
    "name": "Brown Chick Peas",
    "brand": "Brown",
    "categoryId": "spices-masalas",
    "description": "Discover the versatile and nutritious TRS Brown Chickpeas, packaged to preserve freshness and quality. These hearty brown chickpeas are perfect for a wide range of culinary creations, from classic dishes to innovative new recipes. Rich in protein, they are a staple ingredient in many global cuisines. Whether you're making a traditional curry or a modern salad, these chickpeas offer exceptional taste and health benefits. Available in a convenient 500g pack, they are a must-have for every kitchen pantry.",
    "priceSek": 36,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-153.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-154",
    "name": "Toor Dal",
    "brand": "Toor",
    "categoryId": "lentils-beans",
    "description": "Discover the culinary excellence of our 2 kg pack of premium quality Toor Dal. Renowned for its rich flavor and exceptional texture, this Toor Dal is perfect for a variety of lentil dishes, whether you're preparing a cozy family dinner or catering for a grand event. Its vibrant yellow hue and consistent size make it a staple ingredient in any kitchen, ensuring your recipes are both delicious and visually appealing. Elevate your home cooking or professional catering with the best quality Toor Dal on the market.",
    "priceSek": 65,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-154.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-155",
    "name": "Chick Peas",
    "brand": "Chick",
    "categoryId": "spices-masalas",
    "description": "Discover the premium quality of TRS Chick Peas, now available in a generous 500g pack. Renowned for their exceptional nutritional value, these versatile chick peas are a must-have for any kitchen, perfect for elevating a variety of culinary dishes. Whether you're making a hearty stew, a fresh salad, or a delicious hummus, TRS Chick Peas are your go-to choice for flavor and nutrition. Their light beige color and firm texture ensure they hold up beautifully in all your recipes. Make every meal a feast with TRS Chick Peas.",
    "priceSek": 30,
    "originalPriceSek": 37.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-155.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-156",
    "name": "TRS Mung Dal",
    "brand": "TRS",
    "categoryId": "lentils-beans",
    "description": "Indulge in the superior quality and unmatched versatility of TRS Mung Dal. This generous 2 kg pack is perfect for any culinary enthusiast, offering a rich source of protein and essential nutrients. Perfect for a variety of dishes, from traditional curries and soups to modern salads and stir-fries, TRS Mung Dal promises to elevate your meals with its premium quality. Its natural, vibrant yellow hue and consistent texture will leave you and your family satisfied every time. Make TRS Mung Dal a staple in your pantry today and unlock new dimensions of deliciousness in your cooking.",
    "priceSek": 70,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-156.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-157",
    "name": "Urid Dal",
    "brand": "Urid",
    "categoryId": "lentils-beans",
    "description": "Discover the exceptional quality of TRS Urid Dal, now available in a convenient 1kg (2.2lbs) pack. Perfect for your culinary needs, this premium urid dal is an excellent source of protein, making it ideal for a healthy diet. Its rich texture and flavor enhance a wide variety of dishes, from traditional Indian recipes to creative modern meals. Whether you're an experienced chef or a home cook, TRS Urid Dal is a must-have ingredient in your pantry.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-157.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-158",
    "name": "Urid Whole Gota",
    "brand": "Urid",
    "categoryId": "spices-masalas",
    "description": "TRS Urid Whole Gota is a premium 500g pack of whole urid beans, perfect for enriching a variety of traditional Asian recipes. Each bean is carefully selected for its superior quality, ensuring that every dish you prepare is flavorful and authentic. Sealed meticulously to preserve freshness and taste, this versatile ingredient is a must-have in every kitchen's pantry. Experience the difference with TRS Urid Whole Gota's robust texture and deep flavor.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-158.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-159",
    "name": "Whole Yellow Peas",
    "brand": "Whole",
    "categoryId": "spices-masalas",
    "description": "Discover the rich, authentic flavor of our Whole Yellow Peas. This 500g (1.1 lbs) pack of premium quality peas is perfect for enhancing a variety of Asian recipes. Meticulously selected for their superior quality, these vibrant yellow peas are ideal for creating hearty soups, comforting stews, and authentic traditional dishes. Elevate your culinary creations with the natural goodness and exquisite taste of these whole yellow peas.",
    "priceSek": 19,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-159.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-160",
    "name": "Nutrapoorna Lentils",
    "brand": "Nutrapoorna",
    "categoryId": "lentils-beans",
    "description": "Nutrapoorna Select Lentils are meticulously packaged to preserve their premium quality and freshness, making them the perfect choice for your wholesome and nutritious meals. Each pack is filled with the finest lentils, ensuring you get the best flavor and texture. Ideal for a wide range of dishes, from hearty soups to vibrant salads. Available in multiple sizes to suit your needs, our packaging is not only designed to maintain freshness but also to stand out on your pantry shelf. Add Nutrapoorna Select Lentils to your cart today and experience the difference in quality and taste.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-160.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-161",
    "name": "NUTRAPOORNA Select Groceries",
    "brand": "NUTRAPOORNA",
    "categoryId": "spices-masalas",
    "description": "Introducing NUTRAPOORNA Select Groceries! Our premium, high-quality white peas are handpicked to ensure superior taste and a delightful texture, making them perfect for a wide range of culinary creations. Whether you're crafting hearty stews, invigorating salads, or delicious soups, these versatile peas will elevate every dish. Packaged with care to maintain freshness, NUTRAPOORNA Select Groceries white peas promise an unmatched addition to your pantry. Available in various sizes to suit all your cooking needs.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-161.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-162",
    "name": "Nutrapoorna Select Groceries",
    "brand": "Nutrapoorna",
    "categoryId": "spices-masalas",
    "description": "Discover the ultimate in wholesome nutrition with Nutrapoorna Select Groceries. Our premium selection of whole grains promises superior taste and a myriad of health benefits, making every meal not just delicious but nutritious too. Perfect for a balanced diet, Nutrapoorna ensures quality that you can trust. Available in various sizes to suit your needs, our whole grains retain their natural goodness. Choose Nutrapoorna Select Groceries for a healthier, happier you.",
    "priceSek": 50,
    "originalPriceSek": 62.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-162.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-163",
    "name": "Udaiyam Orid Dhall",
    "brand": "Udaiyam",
    "categoryId": "spices-masalas",
    "description": "Discover the rich and authentic flavors of Udaiyam Orid Dhall, a must-have for making traditional dishes. Perfect for crafting a variety of beloved recipes, including idly, dosa, vada, and more. Available in multiple sizes to suit your cooking needs, this premium quality udad dal ensures that every dish you prepare is infused with a taste of tradition. Experience the unmatched freshness and quality of Udaiyam Orid Dhall today.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-163.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-164",
    "name": "Udaiyam Toor Dhall",
    "brand": "Udaiyam",
    "categoryId": "spices-masalas",
    "description": "Experience the rich flavor and exceptional nutritional value of Udaiyam Toor Dhall with this 1kg pack. Perfect for crafting delectable traditional Indian dishes, this premium-quality yellow lentil is a kitchen essential for health-conscious cooks and food enthusiasts. Whether you're making dal, sambar, or any lentil-based recipe, Udaiyam Toor Dhall delivers unmatched taste and wholesome goodness in every bite. Elevate your culinary creations and enjoy the authentic essence of Indian cuisine.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-164.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-165",
    "name": "Fortune Arhar Dal",
    "brand": "Fortune",
    "categoryId": "lentils-beans",
    "description": "Introducing Fortune Arhar Dal, a premium 500g pack of unpolished toor dal that offers an authentic and natural taste. Sourced ethically and sortex cleaned, this dal ensures purity and high quality in every grain. Perfect for nutritious and delicious meals, this unpolished dal retains all its essential nutrients, making it a healthy choice for your family.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-165.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-166",
    "name": "Fortune Chana Dal",
    "brand": "Fortune",
    "categoryId": "lentils-beans",
    "description": "Introducing Fortune Chana Dal – a premium 1 kg pack of unpolished chana dal, meticulously sortex cleaned to ensure the highest quality. Relish the wholesome, natural taste and vibrant color of this versatile legume, ideal for a variety of delicious dishes. Perfect for those who value purity and health in their diet.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-166.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-167",
    "name": "Fortune Kabuli Chana Whole",
    "brand": "Fortune",
    "categoryId": "lentils-beans",
    "description": "Discover the exceptional taste and quality of our Fortune Kabuli Chana Whole. This 500g pack contains premium, unpolished whole Kabuli chana, renowned for its natural flavor and nutritional benefits. Perfect for a variety of dishes, from hearty curries to refreshing salads, these chickpeas are carefully selected to ensure top-tier quality. Experience the authentic taste and wholesome goodness that sets our Kabuli chana apart from the rest.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-167.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-168",
    "name": "Udhaiyam Urid Dhall 1kg",
    "brand": "Udhaiyam",
    "categoryId": "spices-masalas",
    "description": "Experience the excellence of Udhaiyam Urid Dhall, our premium quality, high-protein, peeled urad dal. Each 2 kg (4.4 lbs) bag contains only the finest dal, making it an essential ingredient for a wide variety of traditional and modern dishes. Rich in natural proteins and essential nutrients, it is perfect for creating healthy, nutritious meals for your family. The dal's high purity and freshness guarantee a superior taste and texture in every dish you prepare.",
    "priceSek": 45,
    
    "weight": "1kg",
    "imageUrl": "/images/products/prod-168.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-169",
    "name": "Peanut Oil 1l",
    "brand": "Peanut",
    "categoryId": "oils-ghee",
    "description": "Elevate your culinary creations with our 1-liter bottle of premium peanut oil. Renowned for its light, smooth texture and high smoke point, this exquisite oil is perfect for all your cooking and frying endeavors. Achieve perfectly crispy, mouth-watering results every time. Whether you're sautéing, stir-frying, or deep-frying, our peanut oil promises unrivaled performance and flavor. Packaged in a convenient, easy-pour bottle, it's a must-have in every kitchen.",
    "priceSek": 125,
    "originalPriceSek": 156.25,
    "weight": "1l",
    "imageUrl": "/images/products/prod-169.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-170",
    "name": "Fortune Goldnut Oil",
    "brand": "Fortune",
    "categoryId": "oils-ghee",
    "description": "Introducing Fortune Goldnut Oil – the ultimate choice for all your culinary needs! Renowned for its unmatched purity and high smoking point, this versatile cooking oil is perfect for frying, sautéing, and baking. Packaged in a convenient 1-liter bottle, Fortune Goldnut Oil not only enhances the flavor of your dishes but also offers significant health benefits with its smooth texture and delightful nutty aroma. Ideal for health-conscious individuals who refuse to compromise on taste and quality, this cooking essential will elevate your kitchen experience.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-170.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-171",
    "name": "Sesamöl Gingelly Oil",
    "brand": "Sesamöl",
    "categoryId": "oils-ghee",
    "description": "Discover the rich and authentic flavor of Sesamöl Gingelly Oil with our premium 750 ml bottle. Made from 100% pure sesame oil, this versatile oil is perfect for cooking, dressing salads, and enhancing your favorite dishes. The sleek bottle features a vibrant yellow cap, ensuring freshness and quality with every use. Elevate your culinary creations with the golden goodness of Sesamöl Gingelly Oil.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-171.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-172",
    "name": "Pavithram Sesame Oil",
    "brand": "Pavithram",
    "categoryId": "oils-ghee",
    "description": "Discover the unparalleled quality of Pavithram Sesame Oil, meticulously extracted from premium sesame seeds to elevate your culinary experience. This golden elixir not only enhances the flavor of your dishes but also offers a multitude of health benefits. Now available in various sizes to suit your needs, Pavithram Sesame Oil is the ultimate choice for those who value both taste and wellness.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-172.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-173",
    "name": "Pavithram Coconut Oil",
    "brand": "Pavithram",
    "categoryId": "oils-ghee",
    "description": "Discover the pure essence of Pavithram Coconut Oil, a premium 1-litre bottle of 100% natural coconut oil. Perfect for both culinary creations and hair care, this versatile oil enhances flavors in your kitchen and revitalizes your hair. Its pristine, clear color and delicate aroma promise a purity that you can trust. Add Pavithram Coconut Oil to your daily routine and experience the unmatched quality and versatility it offers.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-173.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-174",
    "name": "Fortune Kachi Ghani Pure Mustard Oil",
    "brand": "Fortune",
    "categoryId": "oils-ghee",
    "description": "Discover the premium quality of Fortune Kachi Ghani Pure Mustard Oil, the ultimate choice for all your culinary needs. Crafted from 100% pure mustard seeds, this high-grade oil boasts a robust flavor and enticing aroma, making it perfect for frying, sautéing, and dressing salads. Whether you're preparing traditional dishes or experimenting with new recipes, Fortune Kachi Ghani Pure Mustard Oil adds a distinctive touch to every meal. Available in various sizes to match your cooking requirements, this golden-hued oil becomes an essential staple in your kitchen.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-174.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-175",
    "name": "Himalaya Brand Mustard Oil",
    "brand": "Himalaya",
    "categoryId": "oils-ghee",
    "description": "Introducing Himalaya Brand Mustard Oil: a premium choice for your culinary needs. This high-quality mustard oil, known for its rich aroma and authentic flavor, is perfect for cooking and a variety of gourmet applications. Delivered in a conveniently sized bottle, it enhances every dish with a distinctive and healthy touch. Ideal for both everyday cooking and special recipes.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-175.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-176",
    "name": "Idhayam Oil",
    "brand": "Idhayam",
    "categoryId": "oils-ghee",
    "description": "Experience the finest in culinary excellence with Idhayam Natural Cooking Medium. Sourced with the highest standards and meticulously packed, this premium cooking oil is perfect for all your kitchen adventures. Its versatile nature makes it an ideal choice whether you're frying, sautéing, or baking. Specially packaged for the discerning tastes of the USA and Canada, this product guarantees a delightful cooking experience every time. Available in various sizes to suit your household needs.",
    "priceSek": 99,
    "originalPriceSek": 123.75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-176.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-177",
    "name": "Cold Pressed Sesame Oil",
    "brand": "Cold",
    "categoryId": "oils-ghee",
    "description": "Experience the exquisite taste of our Golden Cold-Pressed Sesame Oil, crafted to perfection and bottled in a generous 1-liter size. This premium oil is ideal for elevating your culinary creations, bringing out rich, nutty flavors that enhance a variety of dishes. Perfect for cooking, dressing salads, and adding a touch of gourmet flair to your meals. Embrace the pure, natural goodness of sesame in every drop.",
    "priceSek": 175,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-177.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-178",
    "name": "Sunflower Oil",
    "brand": "Sunflower",
    "categoryId": "oils-ghee",
    "description": "Discover the premium quality of Subhan Sunflower Oil, now available in a generous 5-liter bottle, ideal for all your cooking and frying needs. This pure, high-quality oil is derived from the finest sunflowers, ensuring a healthy and delicious option for your kitchen. Its light, golden hue and subtle flavor make it the perfect companion for any dish, enhancing your culinary creations with natural goodness.",
    "priceSek": 100,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-178.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-179",
    "name": "Parachute Coconut Oil",
    "brand": "Parachute",
    "categoryId": "oils-ghee",
    "description": "Discover the essence of pure and natural beauty with Parachute Coconut Oil. Our 100% pure coconut oil, available in a generous 15 fl oz (0.44 L) jar, is the ultimate solution for luxurious hair and glowing skin. Enriched with essential nutrients, this top-selling coconut oil deeply nourishes and revitalizes, leaving you with a soft, healthy glow. Whether you're looking for a premium hair treatment or a skin moisturizer, Parachute Coconut Oil delivers unmatched quality and benefits. Experience the richness and unparalleled care that only Parachute Coconut Oil can provide.",
    "priceSek": 70,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-179.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-180",
    "name": "Daawat Extra Long Basmati Rice",
    "brand": "Daawat",
    "categoryId": "rice-flour",
    "description": "Introducing our premium 5 kg pack of Daawat Extra Long Basmati Rice! Renowned for its impressive grain length, enticing aroma, and slightly fluffy texture. Perfect for creating a wide range of dishes, from traditional biryanis to innovative fusion cuisines. Experience the superior quality and flavor that distinguish Daawat's Basmati Rice as a staple in gourmet kitchens around the world. Elevate your cooking with this exceptional choice.",
    "priceSek": 150,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-180.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-181",
    "name": "Daawat Ultima Basmati Rice",
    "brand": "Daawat",
    "categoryId": "rice-flour",
    "description": "Discover the gold standard of basmati rice with Daawat Ultima Extra Long Grain Basmati Rice. Renowned for its unparalleled length and captivating aroma, this premium rice is ideal for crafting exquisite culinary creations. Whether it's a fragrant biryani, a savory pilaf, or a simple side dish, Daawat Ultima brings a touch of luxury to every bite. Available in 1kg, 5kg, and 10kg packages, this exceptional rice features a dazzling white color that cooks to a fluffy perfection, enhancing the visual appeal of your dishes.",
    "priceSek": 261,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-181.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-182",
    "name": "Daawat Original Basmati Rice",
    "brand": "Daawat",
    "categoryId": "rice-flour",
    "description": "Experience the exquisite flavor and rich aroma of Daawat Original Basmati Rice. Available in a generous 5 kg pack, this premium-quality rice boasts a fine taste and the whitest color, making it the ideal choice for any meal. Whether you're preparing an everyday dinner or a gourmet feast, Daawat Original Basmati Rice will elevate your culinary creations to new heights. Treat your family and guests to the best with this delicious and aromatic rice.",
    "priceSek": 175,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-182.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-183",
    "name": "Daawat Broken Basmati Rice",
    "brand": "Daawat",
    "categoryId": "rice-flour",
    "description": "Experience the delightful flavor and aromatic allure of Daawat Broken Basmati Rice. This premium-quality rice comes in a generous 20 kg pack, making it perfect for large families, events, or avid rice enthusiasts. Its irresistible aroma and exquisite taste are ideal for crafting a variety of delectable rice dishes, from everyday meals to special occasions. Let Daawat Broken Basmati Rice elevate your culinary creations to new heights.",
    "priceSek": 300,
    "originalPriceSek": 375,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-183.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-184",
    "name": "Kaalar Premium Basmati Rice",
    "brand": "Kaalar",
    "categoryId": "rice-flour",
    "description": "Experience the luxurious taste of Kaalar Premium Basmati Rice, renowned for its extra-long, slender grains and exquisite aroma. This 5kg pack is the ideal choice for families, festive occasions, and large gatherings. Delight in the fluffy, non-sticky texture that elevates every meal, from everyday dishes to special recipes. Make Kaalar Premium Basmati Rice your go-to option for a truly gourmet dining experience.",
    "priceSek": 149,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-184.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-185",
    "name": "Basmati 1121 Steam Rice",
    "brand": "Basmati",
    "categoryId": "rice-flour",
    "description": "Introducing our premium Basmati 1121 Steam Rice. This 5 kg pack contains the finest quality Basmati rice, renowned for its long, slender grains and exquisite aroma. Our rice is packaged in an eye-catching traditional design adorned with vibrant colors, ensuring it stands out on any shelf. Perfect for your favorite dishes, from biryani to pilaf, this rice promises an unparalleled culinary experience. Stock up your pantry with this must-have kitchen staple that masterfully combines quality and tradition.",
    "priceSek": 200,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-185.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-186",
    "name": "Annam Red Boiled Rice",
    "brand": "Annam",
    "categoryId": "rice-flour",
    "description": "Discover the rich, authentic taste of Annam Red Boiled Rice. This premium 10 kg package of Annam brand rice offers detailed, easy-to-follow cooking instructions for perfect preparation every time. Renowned for its unique red color and nutty flavor, this rice is perfect for creating both traditional and contemporary dishes that will impress your family and friends. Ideal for health-conscious consumers, it provides the perfect base for a variety of nutritious and delicious meals.",
    "priceSek": 300,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-186.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-187",
    "name": "India Gate Sona Masoori Rice 5KG",
    "brand": "India",
    "categoryId": "rice-flour",
    "description": "Experience the exquisite taste and quality of India Gate Sona Masoori Rice with this 5 kg pack. Ideal for preparing a wide range of delicious dishes, this premium rice is perfect for your everyday meals and special occasions. Carefully selected and meticulously processed, India Gate Sona Masoori Rice promises consistent texture and mouth-watering flavor in every bite. Whether you are making biryanis, fried rice, or plain steamed rice, this versatile grain will elevate your culinary creations. With its aromatic fragrance and superior quality, this rice is a staple you should not miss in your kitchen.",
    "priceSek": 120,
    
    "weight": "5KG",
    "imageUrl": "/images/products/prod-187.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-188",
    "name": "Kurnool Sona Masoori Rice",
    "brand": "Kurnool",
    "categoryId": "rice-flour",
    "description": "Discover the rich flavor of our premium Kurnool Sona Masoori Rice. This 5 kg package contains top-quality grains that are perfect for all your culinary needs, from biryanis to daily meals. Grown in the fertile fields of Kurnool, this rice promises exceptional taste and texture, making it an excellent addition to your pantry.",
    "priceSek": 125,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-188.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-189",
    "name": "Tilda Pure Original Basmati",
    "brand": "Tilda",
    "categoryId": "rice-flour",
    "description": "Indulge in the unrivaled quality of Tilda Pure Original Basmati rice. This 5kg bag features premium, long-grain rice famous for its fragrant aroma and delicate texture, making it an exceptional choice for a wide array of dishes. Packaged in a convenient resealable bag, it ensures the rice remains fresh and easy to store. Naturally gluten-free, this basmati rice is perfect for those seeking both taste and health. Whether you're preparing a simple weeknight meal or an elaborate feast, Tilda Pure Original Basmati rice elevates your culinary creations.",
    "priceSek": 250,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-189.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-190",
    "name": "Taj Mahal Tea",
    "brand": "Taj",
    "categoryId": "beverages",
    "description": "Discover the exquisite taste of Taj Mahal Tea, a premium blend crafted from the finest tea leaves to deliver a rich and flavorful experience. Encased in elegantly illustrated packaging that depicts the majestic Taj Mahal, this tea transports you to a world of luxury and refinement. Ideal for both everyday indulgence and special occasions, Taj Mahal Tea promises to elevate your tea-drinking experience. Available in 100g and 250g sizes, this tea is as beautiful as it is delicious.",
    "priceSek": 60,
    "originalPriceSek": 75,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-190.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-191",
    "name": "Wagh Bakri Premium Black Tea",
    "brand": "Wagh",
    "categoryId": "beverages",
    "description": "Experience the robust and invigorating flavor of Wagh Bakri Premium Black Tea. This premium blend is crafted to offer a perfect cup that’s ideal for sharing moments and building relationships. The 225g pack ensures there's plenty to go around, making any gathering or relaxation time special. Embrace the tradition of tea time with a brew that promises both strength and refreshment.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-191.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-192",
    "name": "Red Label Tea",
    "brand": "Red",
    "categoryId": "beverages",
    "description": "Experience the rich taste and premium quality of Brooke Bond's Red Label Tea, a true 'Taste of Togetherness'. Encased in vibrant red packaging adorned with a heart design, this tea not only looks delightful but also delivers a refreshing and invigorating brew. Each box contains premium quality tea leaves, ensuring you enjoy a perfect cup every time. Ideal for family gatherings or cozy evenings, Red Label Tea promises to uplift your spirits with every sip.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-192.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-193",
    "name": "Everest Tea Masala",
    "brand": "Everest",
    "categoryId": "spices-masalas",
    "description": "Introducing Everest Tea Masala, a premium 50g package of our expertly blended spice mix designed to elevate your tea experience. Crafting a cup of flavorful and aromatic masala tea has never been easier. Each spice in this mix is meticulously selected to ensure every sip is bursting with rich, authentic flavors. Perfect for any tea enthusiast looking to add a touch of tradition to their daily routine.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-193.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-194",
    "name": "Instant Masala Tea",
    "brand": "Instant",
    "categoryId": "spices-masalas",
    "description": "Savor the exquisite taste of homemade Masala Tea instantly! This convenient pack includes 10 single-serve sachets filled with rich and aromatic spices. Simply add hot water for a delightful and refreshing tea experience anytime, anywhere. Perfect for busy mornings or a quick pick-me-up during the day. Each sachet ensures the perfect blend every time, making it an ideal choice for tea enthusiasts.",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-194.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-195",
    "name": "Red Label Natural Care Tea",
    "brand": "Red",
    "categoryId": "beverages",
    "description": "Experience the rejuvenating essence of Red Label Natural Care Tea, meticulously crafted to elevate your immunity with 5 powerful Ayurvedic ingredients. Encased in a vibrant red package featuring an inviting steaming cup, this tea promises not just taste but nurturing care. Available in various sizes to suit your needs, this tea is the perfect addition to your daily wellness ritual.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-195.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-196",
    "name": "Wagh Bakri Instant Tea Premix",
    "brand": "Wagh",
    "categoryId": "beverages",
    "description": "Experience the ultimate convenience and delight with Wagh Bakri Instant Tea Premix in elaichi flavor. Each pack is a perfect blend of sugar, creamy milk solids, and aromatic tea, allowing you to enjoy a rich and refreshing cup by simply adding hot water. Ideal for tea enthusiasts on the go, every package comes with 10 individual single-serve sachets and includes stirrer spoons for your convenience. Savor the authentic taste of elaichi-flavored tea anytime, anywhere with this premium instant tea solution.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-196.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-197",
    "name": "Wagh Bakri Masala Tea",
    "brand": "Wagh",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite taste of Wagh Bakri Masala Tea, a carefully crafted blend of premium spices that offers a rich and immersive beverage experience. Perfect for lovers of traditional Indian chai, this spiced tea brings an authentic touch of masala goodness to your cup. Each sip reveals a symphony of flavors, making it an ideal choice for any time of the day. Available in 250g packs to ensure you have just the right amount of this delightful tea on hand.",
    "priceSek": 65,
    "originalPriceSek": 81.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-197.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-198",
    "name": "PG Tips Original Tea Bags",
    "brand": "PG",
    "categoryId": "beverages",
    "description": "Enjoy a moment of pure relaxation with PG Tips Original Tea Bags. This pack contains 40 expertly blended tea bags, delivering a robust and invigorating taste that tea lovers have cherished since 1930. Each cup offers a rich, full-bodied flavor that refreshes your senses and brings a fresh perspective to your day. Whether you're starting your morning or winding down in the evening, PG Tips Original is your perfect companion. The tea bags come in a convenient, resealable box, ensuring freshness in every brew. Elevate your tea-drinking experience with PG Tips - tradition and quality in every sip.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-198.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-199",
    "name": "Telugu Foods Wheat Rava 1KG",
    "brand": "Telugu",
    "categoryId": "spices-masalas",
    "description": "Discover the exquisite quality of Telugu Foods Wheat Rava, meticulously crafted from the finest cream of wheat. This premium product is ideal for an array of culinary delights, from mouth-watering upma to delectable halwa, and other cherished traditional dishes. It's conveniently packaged in a generous 2.2 lb (1 kg) size, ensuring you have plenty to inspire your culinary creativity. Elevate your cooking with this versatile and essential ingredient!",
    "priceSek": 25,
    
    "weight": "1KG",
    "imageUrl": "/images/products/prod-199.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-200",
    "name": "Jowar Flour",
    "brand": "Jowar",
    "categoryId": "rice-flour",
    "description": "Experience the rich, wholesome goodness of Jowar Flour, also known as sorghum flour. Sourced directly from the verdant fields of India and meticulously packaged in a convenient 1.1 lb (500 g) bag, this versatile flour brings a taste of traditional Indian cuisine to your kitchen. Produced by Indo Traders AB, Jowar Flour is perfect for making flatbreads, pancakes, and even gluten-free baking. Its fine texture and natural, off-white color make it an essential pantry staple for health-conscious cooks.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-200.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-201",
    "name": "Rice Rava",
    "brand": "Rice",
    "categoryId": "rice-flour",
    "description": "Introducing our premium Rice Rava, packaged meticulously to retain its freshness. These rice grits are perfect for a variety of culinary delights, from traditional dishes to modern recipes. Our Rice Rava comes in a sterilized, sealed bag to ensure it reaches you in perfect condition. Available in different sizes to meet your needs, this product promises exceptional quality and convenience for your kitchen.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-201.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-202",
    "name": "Pure Superfine Gram Flour",
    "brand": "Pure",
    "categoryId": "rice-flour",
    "description": "Discover the exceptional quality of our Pure Superfine Gram Flour. Each package contains 100% pure chana dal meticulously ground into a superfine consistency, perfect for a wide range of culinary creations. Adorned with an elegant elephant design, our gram flour not only stands out in its purity but also in its visual appeal. Ideal for baking, cooking, and traditional recipes, this product ensures unparalleled taste and texture. Available in a convenient 1kg package, our gram flour promises freshness and purity in every use.",
    "priceSek": 40,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-202.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-203",
    "name": "Himalaya Brand Rice Flour",
    "brand": "Himalaya",
    "categoryId": "rice-flour",
    "description": "Discover the exceptional quality of Himalaya Brand Rice Flour in this convenient 1kg pack. Perfect for both baking and cooking, this finely milled rice flour is an essential pantry staple for creating delicious gluten-free recipes. From crisp pastries to savory dishes, it enhances the texture and flavor of your culinary creations. Encased in a sturdy, resealable package that ensures freshness, this rice flour is a must-have for every kitchen.",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-203.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-204",
    "name": "Premium Gram Flour",
    "brand": "Premium",
    "categoryId": "rice-flour",
    "description": "Discover the exceptional quality of our Premium Gram Flour. This 2 kg (4.4 lbs) pack of finely milled chickpea flour, also known as besan, is milled and packed in the UK to meet your culinary and baking needs. Its smooth texture and rich flavor make it an ideal choice for a variety of recipes, from traditional Indian dishes to contemporary baked goods. Whether you're preparing savory snacks, creamy sauces, or delightful desserts, our Premium Gram Flour ensures perfect results every time. Packaged for convenience and freshness, it's an essential addition to any kitchen.",
    "priceSek": 50,
    "originalPriceSek": 62.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-204.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-205",
    "name": "Maida Flour",
    "brand": "Maida",
    "categoryId": "rice-flour",
    "description": "Annam Maida Flour is the ultimate choice for crafting delectable pastries, cakes, and breads. This finely milled flour ensures perfect texture and consistency for all your baking creations. Whether you're a professional baker or home enthusiast, our Maida Flour guarantees the highest quality and satisfaction. Available in multiple sizes to suit your needs, Annam Maida Flour is a must-have in every kitchen.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-205.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-206",
    "name": "Pure Gram Flour - TRS",
    "brand": "Pure",
    "categoryId": "rice-flour",
    "description": "Discover the exquisite quality of TRS Pure Gram Flour, a 1kg (2.2lbs) pack of finely milled gram dal sourced without any additives. Perfect for preparing a wide range of traditional dishes, this flour offers unparalleled purity and taste. Produced to the highest standards in the United Kingdom, TRS Pure Gram Flour guarantees exceptional quality and consistency in every batch. Elevate your culinary creations with this premium ingredient, essential for any dedicated home cook or professional chef.",
    "priceSek": 37,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-206.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-207",
    "name": "Bhujiya Sev",
    "brand": "Bhujiya",
    "categoryId": "spices-masalas",
    "description": "Indulge in the irresistible crunch and spice of Haldiram’s Bhujiya Sev. Crafted for authenticity and premium quality, this 200g pack promises an explosion of flavors with every bite. Perfect as a snack or to enhance your favorite dishes, this Bhujia Sev is a must-have in your pantry. Get ready to experience the traditional taste that has delighted food lovers for generations.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-207.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-208",
    "name": "Ratlami Sev",
    "brand": "Ratlami",
    "categoryId": "spices-masalas",
    "description": "Indulge in the authentic taste of Ratlami Sev, a delectable crispy snack made from the finest Bengal gram flour and subtly spiced with a hint of clove. Perfectly packaged in a 200g bag, this golden-colored snack offers a delightful crunch that keeps you coming back for more. Ideal for enjoying on its own or as a complementary topping to your favorite dishes.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-208.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-209",
    "name": "Instant Bhel",
    "brand": "Instant",
    "categoryId": "spices-masalas",
    "description": "Experience the vibrant flavors of India with Haldiram's Instant Bhel! This 400g pack offers a delightful blend of chickpeas, lentils, peanuts, and puffed rice, each bite bursting with tantalizing spice. Perfect for quick snacks, party appetizers, or adding an exotic twist to your meal, it's light, crunchy, and irresistibly delicious. Relish the authentic taste of Indian street food right in your home with Haldiram's Instant Bhel. The pack is easy to store and comes in an attractive, resealable design to maintain freshness and flavor.",
    "priceSek": 20,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-209.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-210",
    "name": "Haldiram's Moorukulu",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Introducing Haldiram's Moorukulu, the quintessential South Indian snack that's both flavorful and satisfying. Made from premium rice and black gram flour, these crispy treats are ideal for tea time or any occasion where you crave a delightful crunch. Each 200g pack is filled with an authentic taste, crafted to perfection, and sure to become your favorite snacking companion. Experience the rich heritage of South Indian cuisine with every bite of Haldiram's Moorukulu.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-210.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-211",
    "name": "Haldiram's Boondi",
    "brand": "Haldiram's",
    "categoryId": "spices-masalas",
    "description": "Experience the perfect crunch with Haldiram's Boondi! Ideal for enhancing your raita or any dish with a crispy texture, these tiny, golden balls are made from premium gram flour and deliver an irresistible taste. Elevate your meals with the unmatched quality and delightful flavor of Haldiram's Boondi. Available in a convenient size for easy storage and use.",
    "priceSek": 30,
    "originalPriceSek": 37.5,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-211.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-212",
    "name": "Haldiram's Moong Dal",
    "brand": "Haldiram's",
    "categoryId": "lentils-beans",
    "description": "Indulge in the wholesome goodness of Haldiram's Moong Dal! This delicious and crunchy snack is packed with protein, completely gluten-free, and contains absolutely no preservatives, ensuring a fresh and natural taste with every bite. Available in a convenient 200g pack, Haldiram's Moong Dal is perfect for satisfying your cravings anytime and anywhere. Experience the authentic flavors and superior quality that only Haldiram's can provide!",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-212.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-213",
    "name": "Haldiram's Aloo Bhujia",
    "brand": "Haldiram's",
    "categoryId": "snacks-sweets",
    "description": "Indulge in the mouthwatering goodness of Haldiram's Aloo Bhujia, a beloved Indian snack that combines a zesty mint flavor with a perfect blend of spices. Ideal for all ages and any time of day, this crispy delight captures the rich heritage and authentic taste that Haldiram's is renowned for. Whether you're looking for a quick bite or a flavorful treat, Haldiram's Aloo Bhujia is your go-to choice for an unforgettable snacking experience. Available in a convenient 200g pack, the golden yellow strands of goodness are sure to satisfy your cravings anytime, anywhere.",
    "priceSek": 10,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-213.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-214",
    "name": "Bikano Tasty",
    "brand": "Bikano",
    "categoryId": "spices-masalas",
    "description": "Indulge in the mouthwatering delight of Bikano Tasty Spicy Coated Peanuts. Each crunchy peanut is enveloped in a savory, spicy coating that tantalizes your taste buds, making it the perfect snack for spice lovers. Conveniently packaged in a resealable bag, these delightful treats are perfect for on-the-go snacking or sharing with friends and family. Whether you're at a party, on a road trip, or just relaxing at home, Bikano Tasty Spicy Coated Peanuts are your go-to snack for a burst of flavor. Available in a vibrant, eye-catching packaging that ensures freshness.",
    "priceSek": 15,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-214.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-215",
    "name": "Bikano Khatta Meetha",
    "brand": "Bikano",
    "categoryId": "rice-flour",
    "description": "Indulge in the delightful fusion of sweet and tangy flavors with Bikano Khatta Meetha! This irresistible snack features a crispy mix of cereals and lentils, making it the perfect treat for any time of the day. Whether you're enjoying it solo or sharing with friends, Bikano Khatta Meetha promises a burst of flavor in every bite. Available in a convenient 200g pack, its vibrant golden color adds an extra touch of appeal to your snacking experience.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-215.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-216",
    "name": "Bikano Navratan Mixture",
    "brand": "Bikano",
    "categoryId": "spices-masalas",
    "description": "Indulge in the irresistible taste and crunch of Bikano Navratan Mixture, a delightful and spicy medley of lentil bites, peas, and peanuts. This expertly crafted blend offers the perfect harmony of flavors, making it an unparalleled choice for a quick snack. Whether you're entertaining guests or enjoying a moment to yourself, this Navratan Mixture is a must-have addition to your pantry. Available in a vibrant, resealable pack for lasting freshness.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-216.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-217",
    "name": "Shahi Mixture",
    "brand": "Shahi",
    "categoryId": "spices-masalas",
    "description": "Experience the exquisite taste of Shahi Mixture, a mouthwatering fusion of sweet and spicy sensations. This luxurious blend features an enticing variety of premium ingredients, including crunchy peanuts, buttery cashews, and plump raisins. Ideal for a satisfying snack or as a delightful addition to your party spread. Available in a convenient, resealable 250g pack to maintain freshness and flavor.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-217.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-218",
    "name": "All Time Mixture",
    "brand": "All",
    "categoryId": "spices-masalas",
    "description": "Savor the irresistible crunch of Bikano All Time Mixture, a delightful blend of cornflakes, rice flakes, peanuts, and chickpea flour sticks. This scrumptious snack is perfect for any time of the day. Packed with a 25% extra bonus, you get a generous 250 grams (200g + 50g) in every pack. Whether you're entertaining guests, enjoying family time, or craving a quick bite, Bikano All Time Mixture is your go-to snack for all occasions. Conveniently packaged to maintain freshness, it's a tasty treat you won't want to miss!",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-218.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-219",
    "name": "Aloo Bhujia",
    "brand": "Aloo",
    "categoryId": "snacks-sweets",
    "description": "Introducing our delectable Aloo Bhujia! This irresistible packet offers a delightful mix of crunchy, spicy noodles made from premium potato and chickpea flour. Perfect for snacking anytime, this savory treat promises to satisfy your cravings with its deliciously crispy texture. Packaged in a convenient size for enjoyment on-the-go or at home. Indulge in this must-have snack that brings authentic Indian flavors right to your fingertips.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-219.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-220",
    "name": "Bikano Chana Dal",
    "brand": "Bikano",
    "categoryId": "lentils-beans",
    "description": "Introducing Bikano Chana Dal - a vibrant packet of crunchy and spicy split Bengal gram that will awaken your taste buds! Perfect for snacking, this crispy treat combines rich flavors with a satisfying crunch, making it an irresistible addition to your snack collection. Packaged in a 250g bright yellow packet, it's not just a snack; it's a flavor-packed journey. Ideal for parties, travel, or just a mid-day snack, Bikano Chana Dal is your go-to option for a delicious and crispy experience.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-220.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-221",
    "name": "Bikano Boondi",
    "brand": "Bikano",
    "categoryId": "spices-masalas",
    "description": "Indulge in the irresistible crunch of Bikano Boondi, meticulously crafted from premium chickpea flour. This delightful snack is not only perfect for munching on the go but also ideal for enhancing the flavor and texture of various dishes. Experience the savory goodness in every bite, and elevate your culinary creations with this versatile addition. Available in a vibrant and resealable pack to ensure freshness and convenience.",
    "priceSek": 25,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-221.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-222",
    "name": "Moong Dal",
    "brand": "Moong",
    "categoryId": "lentils-beans",
    "description": "Indulge in the irresistible crunch of our premium quality Moong Dal snack. Perfectly seasoned and roasted to perfection, this delightful treat promises to tantalize your taste buds with every bite. Enjoy it as a quick snack, a movie-time munchie, or an accompaniment to your favorite beverage. Available in a convenient 200g pack, its vibrant golden color is sure to catch your eye and offer an authentic, flavorful experience.",
    "priceSek": 35,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-222.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-223",
    "name": "Pillsbury Atta with Multi Grains",
    "brand": "Pillsbury",
    "categoryId": "rice-flour",
    "description": "Discover the wholesome goodness of Pillsbury Atta with Multi Grains! This nutritious pack combines six natural grains to provide a delicious and healthy meal for you and your family. Available in a convenient 5kg pack, Pillsbury Atta with Multi Grains ensures you get the perfect blend of taste and nutrition in every bite. Ideal for making chapatis, rotis, and other flatbreads, this atta is your key to a balanced diet. Elevate your daily meals with the rich flavors and health benefits of this premium multi-grain flour.",
    "priceSek": 130,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-223.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-224",
    "name": "Aashirvaad Superior MP Atta",
    "brand": "Aashirvaad",
    "categoryId": "rice-flour",
    "description": "Experience the premium quality of Aashirvaad Superior MP Atta. Handpicked from the finest golden amber grains, this atta is renowned for its rich texture and superior taste. Expertly ground using an authentic chakki process, it ensures your rotis are always soft, fluffy, and delicious. Completely free from maida, it's a healthier choice for your family. Each 5 kg pack offers unparalleled freshness and quality, making it an essential staple in every kitchen.",
    "priceSek": 118,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-224.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-225",
    "name": "Elephant Atta Medium Chapatti Flour",
    "brand": "Elephant",
    "categoryId": "rice-flour",
    "description": "Experience the exceptional quality of Elephant Atta Medium Chapatti Flour. This premium 10KG/25kg bag of highly nutritious flour is perfect for crafting delicious, authentic chapattis. Packed with dietary fiber and naturally low in sugar, saturated fat, and salt, it is a healthy choice for your everyday meals. Revered for its superior taste and quality, Elephant Atta Flour has been a staple in households for generations.",
    "priceSek": 200,
    "originalPriceSek": 250,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-225.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-226",
    "name": "Fresh Chakki Atta",
    "brand": "Fresh",
    "categoryId": "rice-flour",
    "description": "Discover the wholesome goodness of Fresh Chakki Atta. This 10kg pack contains premium quality atta made from 100% whole wheat, ensuring there is no maida (refined flour) added. Perfectly ground for making irresistibly soft and delicious rotis or chapatis, this natural and nutritious atta will elevate your everyday meals. The packaging keeps the atta fresh and maintains its natural aroma, ready for your culinary adventures. Embrace the tradition of home-style cooking with this essential kitchen staple.",
    "priceSek": 150,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-226.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-227",
    "name": "Tilda Superior Basmati Brokens",
    "brand": "Tilda",
    "categoryId": "rice-flour",
    "description": "Discover the excellence of Tilda Superior Basmati Brokens, a high-quality, gluten-free broken basmati rice that adds a unique texture and flavor to your dishes. Ideal for a variety of culinary creations, this rice is carefully selected to ensure superior quality. Whether you're preparing a traditional biryani or a modern fusion dish, Tilda Superior Basmati Brokens is your perfect partner in the kitchen. Available in convenient 1kg and 5kg sizes to suit your needs.",
    "priceSek": 120,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-227.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-228",
    "name": "Thanjavur Ponni Boiled Rice",
    "brand": "Thanjavur",
    "categoryId": "rice-flour",
    "description": "Experience the premium quality of Saravanas Thanjavur Ponni Boiled Rice, offering you the finest, aromatic grains perfect for all your culinary masterpieces. Carefully harvested and processed to maintain its natural flavor, this 10 KG package ensures you have enough for family meals, special occasions, and everyday cooking. With its exquisite texture and consistent quality, this rice is an essential staple in your kitchen.",
    "priceSek": 230,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-228.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-229",
    "name": "India Gate Extra Long Basmati Rice",
    "brand": "India",
    "categoryId": "rice-flour",
    "description": "Experience the epitome of premium quality with India Gate Extra Long Basmati Rice, Excel variant. This 5kg pack is meticulously curated to deliver extra long grains that cook to perfection, ensuring your dishes are always fluffy, aromatic, and irresistibly delicious. Ideal for creating exquisite meals, this basmati rice transforms every recipe into an extraordinary culinary delight. Elevate your cooking with the finest rice that promises unmatched taste and texture.",
    "priceSek": 165,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-229.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-230",
    "name": "Classic Cap",
    "brand": "Classic",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example, details on sizing, color, and function.Material: CottonColor: Light Blue",
    "priceSek": 18,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-230.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-231",
    "name": "Face Serum",
    "brand": "Face",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example, details on sizing, color, and function.Volume: 50ml",
    "priceSek": 51,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-231.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-232",
    "name": "Handmade Vase",
    "brand": "Handmade",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example details on sizing, color, and function.Material: CeramicColor: White",
    "priceSek": 25,
    "originalPriceSek": 31.25,
    "weight": "100 g",
    "imageUrl": "/images/products/prod-232.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": true,
    "isDemo": false
  },
  {
    "id": "prod-233",
    "name": "Hand Soap",
    "brand": "Hand",
    "categoryId": "personal-care",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example details on sizing, color, and function.Volume: 100 ml",
    "priceSek": 10,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-233.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": true,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-234",
    "name": "Set of Plates",
    "brand": "Set",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example, details on sizing, color, and function.Material: CeramicColor: Beige",
    "priceSek": 30,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-234.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-235",
    "name": "Sunglasses",
    "brand": "Sunglasses",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example details on sizing, color, and function.Material: Stainless SteelColor: Black",
    "priceSek": 45,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-235.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-236",
    "name": "Wooden Chair",
    "brand": "Wooden",
    "categoryId": "personal-care",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example, details on sizing, color, and function.Material: Pine WoodWidth: 50 cmHeight: 78 cm",
    "priceSek": 99,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-236.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": true,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-237",
    "name": "Wool Sweater",
    "brand": "Wool",
    "categoryId": "spices-masalas",
    "description": "The product description should talk about the product in a truthful yet flattering way. Remember to include information that the potential buyer would need, for example details on sizing, color, and function.Material: WoolColor: Beige",
    "priceSek": 50,
    
    "weight": "100 g",
    "imageUrl": "/images/products/prod-237.png",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 30,
      "branch-kaveri": 25,
      "branch-jarfalla": 40
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-001",
    "name": "Ginger Murukulu - ginger murukulu",
    "brand": "Ginger",
    "categoryId": "spices-masalas",
    "description": "Indulge in the rich flavors of Telugu Foods' Ginger Murukulu! Crafted with all-natural ingredients and free from artificial colors, this delicious snack offers a perfect blend of traditional taste and wholesome goodness. Each pack is bursting with the zesty kick of ginger, making it an irresistible treat for any time of the day. Whether you're craving a crunchy delight during your evening tea or looking for a savory addition to your snack collection, our Ginger Murukulu is the ideal choice. Choose quality, choose Telugu Foods!",
    "priceSek": 30,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-002",
    "name": "Telugu Foods Chethi Chekkalu - telugu foods chethi chekkalu",
    "brand": "Telugu",
    "categoryId": "spices-masalas",
    "description": "Experience the delightful crunch of Telugu Foods Chethi Chekkalu, crafted with 100% natural ingredients. These traditional snacks are free from added colors and preservatives, ensuring a pure and authentic taste. Perfect for anyone seeking a wholesome, flavorful treat that brings the essence of Telugu cuisine to your snack time. Available in convenient pack sizes to suit all your snacking needs.",
    "priceSek": 35,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-003",
    "name": "Kara Boondhi - kara boondhi",
    "brand": "Kara",
    "categoryId": "spices-masalas",
    "description": "Treat yourself to the rich, authentic taste of South India with Kara Boondhi from Telugu Foods. This delectable snack, crafted from the finest natural ingredients, boasts a spicy, savory flavor that is sure to delight your taste buds. Free from added colors and preservatives, it promises a wholesome, traditional indulgence. Each pack contains 200 grams of golden, crispy Kara Boondhi, perfect for enjoying alone or sharing with friends and family. Experience the vibrant taste of South Indian cuisine with this must-have snack!",
    "priceSek": 25,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-004",
    "name": "Bay Leaves - bay leaves",
    "brand": "Bay",
    "categoryId": "spices-masalas",
    "description": "Experience the culinary magic of Annam Bay Leaves with our premium 50g pack of dried leaves. Renowned for their unmatched quality, these bay leaves are perfect for infusing an irresistible aroma and deep flavors into your favorite dishes. Whether you're simmering soups, stews, or making marinades, our bay leaves are essential for any gourmet kitchen. Each leaf is naturally dried to preserve its rich green color and robust flavor, ensuring you get the best with every use.",
    "priceSek": 50,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-005",
    "name": "TRS Toor Dal - toor dal 1",
    "brand": "TRS",
    "categoryId": "spices-masalas",
    "description": "Experience the taste of tradition with our TRS Toor Dal, presented in a convenient 500g pack. These premium-quality, golden-yellow lentils are an essential ingredient in Indian cuisine, perfect for crafting a variety of mouth-watering dishes. Whether you’re making a hearty dal tadka or enriching a curry, these lentils promise to deliver authentic flavors and wholesome nutrition.",
    "priceSek": 49,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-006",
    "name": "Chana Dal - chana dal",
    "brand": "Chana",
    "categoryId": "spices-masalas",
    "description": "Discover the culinary versatility of TRS Chana Dal with this 500g pack of split chickpeas. Whether you're crafting hearty soups, flavorful stews, or authentic traditional dishes, this premium dal is your go-to ingredient. Packaged in a vibrant pink bag, our Chana Dal not only stands out on your shelf but also ensures freshness and quality. Elevate your cooking with this essential Asian cuisine ingredient.",
    "priceSek": 20,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-007",
    "name": "Red Kidney Beans - red kidney beans",
    "brand": "Red",
    "categoryId": "spices-masalas",
    "description": "Discover the taste of premium quality with our 500g (1.1 lbs) pack of Red Kidney Beans from TRS. Renowned for their vibrant color and superior texture, these beans are perfect for a variety of dishes, from hearty soups to delicious salads. Elevate your culinary creations with the rich flavor and premium quality that TRS is known for. Experience the best in every bite.",
    "priceSek": 20,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-008",
    "name": "Mung Beans - mung beans",
    "brand": "Mung",
    "categoryId": "spices-masalas",
    "description": "Discover TRS Mung Beans - a nutritious and versatile addition to your kitchen. Packaged in a convenient 500g bag, these premium mung beans are perfect for healthy cooking. Packed with proteins and essential nutrients, they cater to a variety of dishes from soups to salads. Enjoy the freshness and quality of TRS Mung Beans to boost your everyday meals.",
    "priceSek": 30,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-009",
    "name": "Urid Beans - urid beans",
    "brand": "Urid",
    "categoryId": "spices-masalas",
    "description": "Discover the perfect ingredient to elevate your culinary creations with our 500g pack of Urid Beans. Renowned for their exceptional protein content, these versatile beans are ideal for enhancing the flavor and nutritional profile of soups, stews, and vegetarian dishes. With their distinctive creamy color and smooth texture, our Urid Beans are a must-have in every kitchen pantry.",
    "priceSek": 30,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-010",
    "name": "Red Split Lentils - red split lentils",
    "brand": "Red",
    "categoryId": "spices-masalas",
    "description": "Discover the premium quality and rich flavor of TRS Red Split Lentils. This generous 500-gram (1.1 lbs) package of vibrant red lentils is perfect for an array of culinary delights, from hearty soups to flavorful stews and curries. Elevate your dishes with the finest lentils brought to you by Asia's top food brand.",
    "priceSek": 20,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-011",
    "name": "Urid Dal Chilka - urid dal chilka",
    "brand": "Urid",
    "categoryId": "spices-masalas",
    "description": "Introducing our premium 500g package of Urid Dal Chilka from TRS, renowned for Asia's finest foods. These split black lentils are a versatile staple, perfect for enhancing your favorite Asian recipes with rich flavor and texture. The quality packaging ensures freshness and superior taste, making this an essential ingredient in your culinary repertoire.",
    "priceSek": 29,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-012",
    "name": "Tata Tea Gold - tata tea gold",
    "brand": "Tata",
    "categoryId": "spices-masalas",
    "description": "Experience the exceptional taste of Tata Tea Gold, a luxurious tea blend crafted with 15% long leaves. Expertly rolled to heighten both flavor and aroma, this tea is your ideal companion for a refreshing and invigorating cup. Available in 250g, 500g, and 1kg packs, this tea offers a golden infusion that will elevate your tea time to a new level of indulgence.",
    "priceSek": 40,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  },
  {
    "id": "prod-dup-013",
    "name": "Thanjavur Ponni Boiled Rice - thanjavur ponni boiled rice",
    "brand": "Thanjavur",
    "categoryId": "spices-masalas",
    "description": "Experience the premium quality of Saravanas Thanjavur Ponni Boiled Rice, offering you the finest, aromatic grains perfect for all your culinary masterpieces. Carefully harvested and processed to maintain its natural flavor, this 10 KG package ensures you have enough for family meals, special occasions, and everyday cooking. With its exquisite texture and consistent quality, this rice is an essential staple in your kitchen.",
    "priceSek": 230,
    "weight": "100g",
    "imageUrl": "/images/categories/spices-masalas.jpg",
    "inStock": true,
    "stockByBranch": {
      "branch-ganga": 10,
      "branch-kaveri": 10,
      "branch-jarfalla": 10
    },
    "isFeatured": false,
    "isBestSeller": false,
    "isSpecialOffer": false,
    "isDemo": false
  }
];
