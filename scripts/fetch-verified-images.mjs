import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.resolve('public/images/products');

const ITEMS_TO_FETCH = [
  { id: 'prod-001', name: 'India Gate Feast Rozzana Basmati Rice', query: 'india gate basmati' },
  { id: 'prod-003', name: 'Daawat Traditional Basmati Rice', query: 'daawat basmati' },
  { id: 'prod-005', name: 'Heera Premium Sona Masoori Rice', query: 'sona masoori' },
  { id: 'prod-006', name: 'TRS Gram Flour (Besan)', query: 'trs gram flour' },
  { id: 'prod-007', name: 'Double Horse Idli Rice', query: 'idli rice' },
  { id: 'prod-008', name: 'Haldiram Sooji (Semolina / Rava)', query: 'haldiram sooji' },
  { id: 'prod-009', name: 'Tata Sampann Unpolished Toor Dal', query: 'tata toor dal' },
  { id: 'prod-010', name: 'TRS Yellow Moong Dal Split', query: 'trs moong dal' },
  { id: 'prod-011', name: 'Heera Red Kidney Beans (Rajma Chitra)', query: 'rajma chitra' },
  { id: 'prod-012', name: 'TRS Kala Chana (Brown Chickpeas)', query: 'trs chana' },
  { id: 'prod-013', name: 'Heera Urad Dal Whole White', query: 'urad dal' },
  { id: 'prod-014', name: 'TRS Kabuli Chana (Chickpeas)', query: 'kabuli chana' },
  { id: 'prod-015', name: 'MDH Deggi Mirch Powder', query: 'mdh deggi' },
  { id: 'prod-016', name: 'MDH Garam Masala', query: 'mdh garam' },
  { id: 'prod-017', name: 'Everest Turmeric Powder (Haldi)', query: 'everest turmeric' },
  { id: 'prod-019', name: 'TRS Whole Green Cardamom (Elaichi)', query: 'cardamom' },
  { id: 'prod-020', name: 'Heera Cumin Seeds (Jeera)', query: 'cumin seeds' },
  { id: 'prod-021', name: 'Everest Pav Bhaji Masala', query: 'everest pav bhaji' },
  { id: 'prod-022', name: 'Catch Black Salt (Kala Namak)', query: 'black salt' },
  { id: 'prod-023', name: "Haldiram's Bikaneri Bhujia", query: 'haldirams bhujia' },
  { id: 'prod-024', name: "Haldiram's Gulab Jamun Tin", query: 'haldiram gulab jamun' },
  { id: 'prod-025', name: "Haldiram's Soan Papdi", query: 'haldiram soan papdi' },
  { id: 'prod-030', name: 'Frooti Real Mango Drink Pet Bottle', query: 'frooti' },
  { id: 'prod-031', name: 'Hamdard Rooh Afza Sharbat Syrup', query: 'rooh afza' },
  { id: 'prod-032', name: 'Tata Tea Gold Leaf & Long Leaves', query: 'tata tea gold' },
  { id: 'prod-033', name: 'Bru Instant Coffee with Chicory', query: 'bru coffee' },
  { id: 'prod-034', name: 'Amul Pure Desi Ghee Tin', query: 'amul pure ghee' },
  { id: 'prod-035', name: 'KTC Pure Mustard Oil (Kachi Ghani)', query: 'ktc mustard oil' },
  { id: 'prod-036', name: 'Parachute Pure Coconut Oil Blue Bottle', query: 'parachute coconut' },
  { id: 'prod-037', name: 'Aashirvaad Svasti Pure Cow Ghee', query: 'aashirvaad ghee' },
  { id: 'prod-038', name: 'Idhayam Pure Sesame Gingelly Oil', query: 'idhayam' },
  { id: 'prod-039', name: 'Priya Spiced Mango Pickle with Garlic', query: 'priya pickle' },
  { id: 'prod-040', name: 'Pataks Sweet Mango Chutney Major Grey', query: 'pataks mango' },
  { id: 'prod-042', name: 'Priya Gongura Pickle (Sorrel Leaves)', query: 'priya' },
  { id: 'prod-044', name: 'Deep Frozen Cocktail Punjabi Vegetable Samosa (12 Pcs)', query: 'samosa frozen' },
  { id: 'prod-045', name: 'Nanak Frozen Paneer Cubes', query: 'nanak paneer' },
  { id: 'prod-046', name: "Haldiram's Frozen Onion Kulcha (4 Pcs)", query: 'haldiram kulcha' },
  { id: 'prod-051', name: 'Amul Malai Fresh Paneer Block', query: 'amul malai paneer' },
  { id: 'prod-052', name: 'Amul Salted Butter Block', query: 'amul butter' },
  { id: 'prod-053', name: 'Gopi Thick Indian Style Dahi / Yogurt', query: 'dahi yogurt' },
  { id: 'prod-054', name: 'Mawa / Khoya Block for Sweets', query: 'khoya' },
  { id: 'prod-055', name: 'Cycle Pure Agarbathies (Lia Jasmine)', query: 'cycle agarbatti' },
  { id: 'prod-056', name: 'Mangalam Pure Bhimseni Camphor (Kapur)', query: 'camphor' },
  { id: 'prod-059', name: 'Medimix Ayurvedic 18 Herbs Classic Bath Soap (3-Pack)', query: 'medimix' },
  { id: 'prod-060', name: 'Vicco Vajradanti Ayurvedic Herbal Toothpaste', query: 'vicco' }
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
  for (const item of ITEMS_TO_FETCH) {
    const dest = path.join(OUTPUT_DIR, `${item.id}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) {
      console.log(`[ALREADY EXISTS] ${item.name}`);
      continue;
    }

    let success = false;
    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(item.query)}&search_simple=1&action=process&json=1&page_size=5`,
        { headers: { 'User-Agent': 'BharatLivsApp/1.0 (info@bharatlivs.com)' } }
      );
      if (res.ok) {
        const data = await res.json();
        const p = data.products?.find(x => x.image_front_url || x.image_url);
        const imgUrl = p?.image_front_url || p?.image_url;
        if (imgUrl) {
          success = await download(imgUrl, dest);
        }
      }
    } catch (e) {
      console.warn(`Query failed for ${item.query}:`, e.message);
    }

    console.log(`[${success ? 'SUCCESS' : 'FAILED'}] ${item.name} (${item.query})`);
    await new Promise(r => setTimeout(r, 1500)); // Respectful 1.5s rate-limit
  }
  console.log('Finished downloading batch.');
}

run();
