import fs from 'fs';
import path from 'path';

// Products to resolve and download authentic packaging assets
const PRODUCTS_DATA = [
  // Rice & Flour
  { id: 'prod-001', name: 'India Gate Feast Rozzana Basmati Rice', brand: 'India Gate', search: 'india gate rozzana basmati', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/171/911/3074/front_en.3.400.jpg' },
  { id: 'prod-002', name: 'Aashirvaad Superior MP Sharbati Atta', brand: 'Aashirvaad', search: 'aashirvaad superior mp atta', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/172/519/8126/front_en.7.400.jpg' },
  { id: 'prod-003', name: 'Daawat Traditional Basmati Rice', brand: 'Daawat', search: 'daawat traditional basmati rice', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/153/700/6022/front_en.6.400.jpg' },
  { id: 'prod-004', name: 'Pillsbury Chakki Fresh Atta', brand: 'Pillsbury', search: 'pillsbury chakki fresh atta', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/100/601/1018/front_en.4.400.jpg' },
  { id: 'prod-005', name: 'Heera Premium Sona Masoori Rice', brand: 'Heera', search: 'heera sona masoori rice', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/503/147/000/1014/front_en.3.400.jpg' },
  { id: 'prod-006', name: 'TRS Gram Flour (Besan)', brand: 'TRS', search: 'trs gram flour besan', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/768/907/2026/front_en.11.400.jpg' },
  { id: 'prod-007', name: 'Double Horse Idli Rice', brand: 'Double Horse', search: 'double horse idli rice', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/401/150/1012/front_en.5.400.jpg' },
  { id: 'prod-008', name: 'Haldiram Sooji (Semolina / Rava)', brand: "Haldiram's", search: 'haldiram sooji semolina', category: 'Rice & Flour', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/321/1012/front_en.4.400.jpg' },

  // Lentils & Beans
  { id: 'prod-009', name: 'Tata Sampann Unpolished Toor Dal', brand: 'Tata Sampann', search: 'tata sampann toor dal', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/149/110/3015/front_en.9.400.jpg' },
  { id: 'prod-010', name: 'TRS Yellow Moong Dal Split', brand: 'TRS', search: 'trs yellow moong dal', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/768/901/1025/front_en.5.400.jpg' },
  { id: 'prod-011', name: 'Heera Red Kidney Beans (Rajma Chitra)', brand: 'Heera', search: 'heera rajma chitra kidney beans', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/503/147/002/1029/front_en.6.400.jpg' },
  { id: 'prod-012', name: 'TRS Kala Chana (Brown Chickpeas)', brand: 'TRS', search: 'trs kala chana', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/768/902/1023/front_en.4.400.jpg' },
  { id: 'prod-013', name: 'Heera Urad Dal Whole White', brand: 'Heera', search: 'heera urad dal whole', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/503/147/003/1028/front_en.5.400.jpg' },
  { id: 'prod-014', name: 'TRS Kabuli Chana (Chickpeas)', brand: 'TRS', search: 'trs kabuli chana', category: 'Lentils & Beans', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/768/903/1022/front_en.5.400.jpg' },

  // Spices & Masalas
  { id: 'prod-015', name: 'MDH Deggi Mirch Powder', brand: 'MDH', search: 'mdh deggi mirch', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/216/700/0118/front_en.7.400.jpg' },
  { id: 'prod-016', name: 'MDH Garam Masala', brand: 'MDH', search: 'mdh garam masala', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/216/700/0071/front_en.9.400.jpg' },
  { id: 'prod-017', name: 'Everest Turmeric Powder (Haldi)', brand: 'Everest', search: 'everest turmeric powder haldi', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/178/610/1011/front_en.6.400.jpg' },
  { id: 'prod-018', name: 'Shan Biryani Recipe & Seasoning Mix', brand: 'Shan', search: 'shan biryani mix', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/788/821/001/0145/front_en.8.400.jpg' },
  { id: 'prod-019', name: 'TRS Whole Green Cardamom (Elaichi)', brand: 'TRS', search: 'trs green cardamom elaichi', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/768/904/1021/front_en.7.400.jpg' },
  { id: 'prod-020', name: 'Heera Cumin Seeds (Jeera)', brand: 'Heera', search: 'heera cumin seeds jeera', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/503/147/004/1027/front_en.5.400.jpg' },
  { id: 'prod-021', name: 'Everest Pav Bhaji Masala', brand: 'Everest', search: 'everest pav bhaji masala', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/178/610/0120/front_en.5.400.jpg' },
  { id: 'prod-022', name: 'Catch Black Salt (Kala Namak)', brand: 'Catch', search: 'catch black salt kala namak', category: 'Spices & Masalas', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/119/210/1018/front_en.4.400.jpg' },

  // Snacks & Sweets
  { id: 'prod-023', name: "Haldiram's Bikaneri Bhujia", brand: "Haldiram's", search: 'haldirams bikaneri bhujia', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/320/0016/front_en.11.400.jpg' },
  { id: 'prod-024', name: "Haldiram's Gulab Jamun Tin", brand: "Haldiram's", search: 'haldirams gulab jamun tin', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/322/0014/front_en.8.400.jpg' },
  { id: 'prod-025', name: "Haldiram's Soan Papdi", brand: "Haldiram's", search: 'haldirams soan papdi', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/323/0013/front_en.7.400.jpg' },
  { id: 'prod-026', name: 'Parle-G Original Glucose Biscuits', brand: 'Parle', search: 'parle-g glucose biscuits', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/171/913/4845/front_en.11.400.jpg' },
  { id: 'prod-027', name: 'Bikano Navratan Mixture', brand: 'Bikano', search: 'bikano navratan mixture', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/600/775/0122/front_en.5.400.jpg' },
  { id: 'prod-028', name: 'Kurkure Masala Munch', brand: 'Kurkure', search: 'kurkure masala munch', category: 'Snacks & Sweets', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/149/110/0120/front_en.9.400.jpg' },

  // Beverages
  { id: 'prod-029', name: 'Wagh Bakri Premium CTC Leaf Tea', brand: 'Wagh Bakri', search: 'wagh bakri premium tea', category: 'Beverages', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/179/600/0120/front_en.8.400.jpg' },
  { id: 'prod-030', name: 'Frooti Real Mango Drink Pet Bottle', brand: 'Frooti', search: 'frooti mango drink bottle', category: 'Beverages', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/171/910/0128/front_en.10.400.jpg' },
  { id: 'prod-031', name: 'Hamdard Rooh Afza Sharbat Syrup', brand: 'Hamdard', search: 'hamdard rooh afza syrup', category: 'Beverages', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/145/000/0125/front_en.8.400.jpg' },
  { id: 'prod-032', name: 'Tata Tea Gold Leaf & Long Leaves', brand: 'Tata Tea', search: 'tata tea gold leaf', category: 'Beverages', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/105/200/0128/front_en.7.400.jpg' },
  { id: 'prod-033', name: 'Bru Instant Coffee with Chicory', brand: 'Bru', search: 'bru instant coffee chicory', category: 'Beverages', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/103/000/0129/front_en.7.400.jpg' },

  // Oils & Ghee
  { id: 'prod-034', name: 'Amul Pure Desi Ghee Tin', brand: 'Amul', search: 'amul pure ghee tin', category: 'Oils & Ghee', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/126/201/0121/front_en.9.400.jpg' },
  { id: 'prod-035', name: 'KTC Pure Mustard Oil (Kachi Ghani)', brand: 'KTC', search: 'ktc pure mustard oil', category: 'Oils & Ghee', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/363/500/0125/front_en.6.400.jpg' },
  { id: 'prod-036', name: 'Parachute Pure Coconut Oil Blue Bottle', brand: 'Parachute', search: 'parachute pure coconut oil bottle', category: 'Oils & Ghee', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/108/800/0123/front_en.8.400.jpg' },
  { id: 'prod-037', name: 'Aashirvaad Svasti Pure Cow Ghee', brand: 'Aashirvaad', search: 'aashirvaad svasti cow ghee', category: 'Oils & Ghee', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/172/519/0120/front_en.6.400.jpg' },
  { id: 'prod-038', name: 'Idhayam Pure Sesame Gingelly Oil', brand: 'Idhayam', search: 'idhayam sesame gingelly oil', category: 'Oils & Ghee', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/175/800/0124/front_en.6.400.jpg' },

  // Pickles & Chutneys
  { id: 'prod-039', name: 'Priya Spiced Mango Pickle with Garlic', brand: 'Priya', search: 'priya mango pickle with garlic', category: 'Pickles & Chutneys', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/176/401/0120/front_en.7.400.jpg' },
  { id: 'prod-040', name: 'Pataks Sweet Mango Chutney Major Grey', brand: "Patak's", search: 'pataks sweet mango chutney major grey', category: 'Pickles & Chutneys', fallbackUrl: 'https://images.openfoodfacts.org/images/products/501/144/100/0126/front_en.8.400.jpg' },
  { id: 'prod-041', name: 'Mother’s Recipe Mixed Vegetable Pickle', brand: "Mother's Recipe", search: 'mothers recipe mixed pickle', category: 'Pickles & Chutneys', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/600/775/0016/front_en.5.400.jpg' },
  { id: 'prod-042', name: 'Priya Gongura Pickle (Sorrel Leaves)', brand: 'Priya', search: 'priya gongura pickle', category: 'Pickles & Chutneys', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/176/402/0129/front_en.5.400.jpg' },

  // Frozen Foods
  { id: 'prod-043', name: "Haldiram's Frozen Aloo Paratha (4 Pcs)", brand: "Haldiram's", search: 'haldirams frozen aloo paratha', category: 'Frozen Foods', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/324/0012/front_en.6.400.jpg' },
  { id: 'prod-044', name: 'Deep Frozen Cocktail Punjabi Vegetable Samosa (12 Pcs)', brand: 'Deep Foods', search: 'deep cocktail vegetable samosa frozen', category: 'Frozen Foods', fallbackUrl: 'https://images.openfoodfacts.org/images/products/011/433/120/0128/front_en.5.400.jpg' },
  { id: 'prod-045', name: 'Nanak Frozen Paneer Cubes', brand: 'Nanak', search: 'nanak paneer cubes frozen', category: 'Frozen Foods', fallbackUrl: 'https://images.openfoodfacts.org/images/products/077/899/120/0124/front_en.5.400.jpg' },
  { id: 'prod-046', name: "Haldiram's Frozen Onion Kulcha (4 Pcs)", brand: "Haldiram's", search: 'haldirams frozen onion kulcha', category: 'Frozen Foods', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/406/325/0011/front_en.5.400.jpg' },

  // Fresh Fruits & Vegetables
  { id: 'prod-047', name: 'Fresh Indian Okra / Bhindi', brand: 'Fresh Farm Produce', search: 'fresh okra bhindi', category: 'Fruits & Vegetables', fallbackUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80' },
  { id: 'prod-048', name: 'Fresh Bitter Gourd / Karela', brand: 'Fresh Farm Produce', search: 'fresh bitter gourd karela', category: 'Fruits & Vegetables', fallbackUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80' },
  { id: 'prod-049', name: 'Fresh Fenugreek Leaves / Methi', brand: 'Fresh Farm Produce', search: 'fresh fenugreek methi leaves', category: 'Fruits & Vegetables', fallbackUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
  { id: 'prod-050', name: 'Indian Alfonso Mango Box (Seasonal Air-flown)', brand: 'Devgad Ratnagiri', search: 'alphonso mango box', category: 'Fruits & Vegetables', fallbackUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80' },

  // Dairy & Paneer
  { id: 'prod-051', name: 'Amul Malai Fresh Paneer Block', brand: 'Amul', search: 'amul malai paneer block', category: 'Dairy & Paneer', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/126/203/0129/front_en.8.400.jpg' },
  { id: 'prod-052', name: 'Amul Salted Butter Block', brand: 'Amul', search: 'amul pasteurised butter block', category: 'Dairy & Paneer', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/126/202/0120/front_en.8.400.jpg' },
  { id: 'prod-053', name: 'Gopi Thick Indian Style Dahi / Yogurt', brand: 'Gopi', search: 'gopi pure indian dahi yogurt', category: 'Dairy & Paneer', fallbackUrl: 'https://images.openfoodfacts.org/images/products/089/322/100/0126/front_en.5.400.jpg' },
  { id: 'prod-054', name: 'Mawa / Khoya Block for Sweets', brand: 'Bharat Fresh', search: 'mawa khoya block', category: 'Dairy & Paneer', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/126/204/0128/front_en.5.400.jpg' },

  // Household & Pooja
  { id: 'prod-055', name: 'Cycle Pure Agarbathies (Lia Jasmine)', brand: 'Cycle Pure', search: 'cycle pure agarbathies jasmine', category: 'Household & Pooja', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/171/000/0125/front_en.7.400.jpg' },
  { id: 'prod-056', name: 'Mangalam Pure Bhimseni Camphor (Kapur)', brand: 'Mangalam', search: 'mangalam bhimseni camphor kapur', category: 'Household & Pooja', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/601/450/0127/front_en.6.400.jpg' },
  { id: 'prod-057', name: 'Traditional Brass Diya Lamp for Temple', brand: 'Bharat Arts', search: 'traditional brass diya lamp', category: 'Household & Pooja', fallbackUrl: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=600&q=80' },

  // Personal Care
  { id: 'prod-058', name: 'Dabur Vatika Enriched Coconut Hair Oil with Henna & Lemon', brand: 'Dabur', search: 'dabur vatika enriched coconut hair oil', category: 'Personal Care', fallbackUrl: 'https://images.openfoodfacts.org/images/products/502/249/600/0123/front_en.8.400.jpg' },
  { id: 'prod-059', name: 'Medimix Ayurvedic 18 Herbs Classic Bath Soap (3-Pack)', brand: 'Medimix', search: 'medimix ayurvedic classic soap', category: 'Personal Care', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/401/180/0123/front_en.9.400.jpg' },
  { id: 'prod-060', name: 'Vicco Vajradanti Ayurvedic Herbal Toothpaste', brand: 'Vicco', search: 'vicco vajradanti herbal toothpaste', category: 'Personal Care', fallbackUrl: 'https://images.openfoodfacts.org/images/products/890/128/100/0122/front_en.9.400.jpg' }
];

export { PRODUCTS_DATA };
