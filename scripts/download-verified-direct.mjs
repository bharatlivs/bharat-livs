import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.resolve('public/images/products');

const DIRECT_ITEMS = [
  // Spices & Pantry
  { id: 'prod-016', name: 'MDH Garam Masala', url: 'https://images.openfoodfacts.org/images/products/890/216/700/0782/front_en.4.400.jpg' },
  { id: 'prod-021', name: 'Everest Pav Bhaji Masala', url: 'https://images.openfoodfacts.org/images/products/890/178/642/5006/front_en.5.400.jpg' },
  { id: 'prod-024', name: "Haldiram's Gulab Jamun Tin", url: 'https://images.openfoodfacts.org/images/products/890/400/440/5910/front_fr.14.400.jpg' },
  { id: 'prod-039', name: 'Priya Spiced Mango Pickle with Garlic', url: 'https://images.openfoodfacts.org/images/products/078/501/801/2411/front_fr.3.400.jpg' },
  { id: 'prod-051', name: 'Amul Malai Fresh Paneer Block', url: 'https://images.openfoodfacts.org/images/products/890/126/218/0115/front_en.6.400.jpg' },
  { id: 'prod-052', name: 'Amul Salted Butter Block', url: 'https://images.openfoodfacts.org/images/products/890/126/201/0016/front_en.53.400.jpg' },
  { id: 'prod-059', name: 'Medimix Ayurvedic 18 Herbs Classic Bath Soap', url: 'https://images.openfoodfacts.org/images/products/890/401/830/2878/front_en.10.400.jpg' },
  { id: 'prod-060', name: 'Vicco Vajradanti Ayurvedic Herbal Toothpaste', url: 'https://images.openfoodfacts.org/images/products/394/828/831/0404/front_en.3.400.jpg' },

  // Grains & Dals
  { id: 'prod-003', name: 'Daawat Traditional Basmati Rice', url: 'https://images.openfoodfacts.org/images/products/890/153/700/6022/front_en.6.400.jpg' },
  { id: 'prod-005', name: 'Heera Premium Sona Masoori Rice', url: 'https://images.openfoodfacts.org/images/products/503/147/000/1014/front_en.3.400.jpg' },
  { id: 'prod-007', name: 'Double Horse Idli Rice', url: 'https://images.openfoodfacts.org/images/products/890/401/150/1012/front_en.5.400.jpg' },
  { id: 'prod-008', name: 'Haldiram Sooji (Semolina / Rava)', url: 'https://images.openfoodfacts.org/images/products/890/406/321/1012/front_en.4.400.jpg' },
  { id: 'prod-010', name: 'TRS Yellow Moong Dal Split', url: 'https://images.openfoodfacts.org/images/products/501/768/901/1025/front_en.5.400.jpg' },
  { id: 'prod-011', name: 'Heera Red Kidney Beans (Rajma Chitra)', url: 'https://images.openfoodfacts.org/images/products/503/147/002/1029/front_en.6.400.jpg' },
  { id: 'prod-014', name: 'TRS Kabuli Chana (Chickpeas)', url: 'https://images.openfoodfacts.org/images/products/501/768/903/1022/front_en.5.400.jpg' },
  { id: 'prod-019', name: 'TRS Whole Green Cardamom (Elaichi)', url: 'https://images.openfoodfacts.org/images/products/501/768/904/1021/front_en.7.400.jpg' },
  { id: 'prod-020', name: 'Heera Cumin Seeds (Jeera)', url: 'https://images.openfoodfacts.org/images/products/503/147/004/1027/front_en.5.400.jpg' },
  { id: 'prod-022', name: 'Catch Black Salt (Kala Namak)', url: 'https://images.openfoodfacts.org/images/products/890/119/210/1018/front_en.4.400.jpg' },
  { id: 'prod-023', name: "Haldiram's Bikaneri Bhujia", url: 'https://images.openfoodfacts.org/images/products/890/406/320/0016/front_en.11.400.jpg' },
  { id: 'prod-025', name: "Haldiram's Soan Papdi", url: 'https://images.openfoodfacts.org/images/products/890/406/323/0013/front_en.7.400.jpg' },
  { id: 'prod-031', name: 'Hamdard Rooh Afza Sharbat Syrup', url: 'https://images.openfoodfacts.org/images/products/890/145/000/0125/front_en.8.400.jpg' },
  { id: 'prod-032', name: 'Tata Tea Gold Leaf & Long Leaves', url: 'https://images.openfoodfacts.org/images/products/890/105/200/0128/front_en.7.400.jpg' },
  { id: 'prod-035', name: 'KTC Pure Mustard Oil (Kachi Ghani)', url: 'https://images.openfoodfacts.org/images/products/501/363/500/0125/front_en.6.400.jpg' },
  { id: 'prod-038', name: 'Idhayam Pure Sesame Gingelly Oil', url: 'https://images.openfoodfacts.org/images/products/890/175/800/0124/front_en.6.400.jpg' },
  { id: 'prod-040', name: 'Pataks Sweet Mango Chutney Major Grey', url: 'https://images.openfoodfacts.org/images/products/501/144/100/0126/front_en.8.400.jpg' },
  { id: 'prod-042', name: 'Priya Gongura Pickle (Sorrel Leaves)', url: 'https://images.openfoodfacts.org/images/products/890/176/402/0129/front_en.5.400.jpg' },
  { id: 'prod-054', name: 'Mawa / Khoya Block for Sweets', url: 'https://images.openfoodfacts.org/images/products/890/126/204/0128/front_en.5.400.jpg' },
  { id: 'prod-055', name: 'Cycle Pure Agarbathies (Lia Jasmine)', url: 'https://images.openfoodfacts.org/images/products/890/171/000/0125/front_en.7.400.jpg' }
];

async function download(url, dest) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'BharatLivsApp/1.0 (info@bharatlivs.com)' } });
    if (!res.ok) return false;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 1000) return false;
    fs.writeFileSync(dest, Buffer.from(buf));
    return true;
  } catch {
    return false;
  }
}

async function run() {
  for (const item of DIRECT_ITEMS) {
    const dest = path.join(OUTPUT_DIR, `${item.id}.jpg`);
    const success = await download(item.url, dest);
    console.log(`[${success ? 'SUCCESS' : 'FAILED'}] ${item.name}`);
    await new Promise(r => setTimeout(r, 400));
  }
}
run();
