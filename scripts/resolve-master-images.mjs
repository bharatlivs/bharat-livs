import fs from 'fs';
import path from 'path';

// Read PRODUCT_SOURCES from audit-licensing-details.mjs
const auditCode = fs.readFileSync('scripts/audit-licensing-details.mjs', 'utf8');

const regex = /'(prod-\d+)':\s*\{\s*barcode:\s*'([^']+)'[\s\S]*?originalImageUrl:\s*'([^']+)'[\s\S]*?contributor:\s*'([^']+)'[\s\S]*?license:\s*'([^']+)'[\s\S]*?matchStatus:\s*'([^']+)'[\s\S]*?notes:\s*'([^']+)'/g;

let match;
const sources = {};
while ((match = regex.exec(auditCode)) !== null) {
  sources[match[1]] = {
    barcode: match[2],
    originalImageUrl: match[3],
    contributor: match[4],
    license: match[5],
    matchStatus: match[6],
    notes: match[7]
  };
}

console.log(`Loaded metadata for ${Object.keys(sources).length} products.`);

// Helper to convert barcode to split path
function splitBarcode(bc) {
  if (bc.length === 13) {
    return `${bc.slice(0, 3)}/${bc.slice(3, 6)}/${bc.slice(6, 9)}/${bc.slice(9)}`;
  }
  if (bc.length === 12) {
    return `${bc.slice(0, 3)}/${bc.slice(3, 6)}/${bc.slice(6, 9)}/${bc.slice(9)}`;
  }
  if (bc.length === 8) {
    return `${bc.slice(0, 4)}/${bc.slice(4)}`;
  }
  return bc;
}

// Convert small/thumb 400px openfoodfacts URL to master image URL
// e.g. https://images.openfoodfacts.org/images/products/890/171/911/3074/front_en.3.400.jpg -> imgid 3 -> https://images.openfoodfacts.org/images/products/890/171/911/3074/3.jpg or full.jpg
function getMasterUrl(url, barcode) {
  if (!url || !url.includes('openfoodfacts.org')) return url;
  
  // Extract imgid if present: e.g. front_en.3.400.jpg -> 3
  const imgidMatch = url.match(/front_[a-z]{2}\.(\d+)\.400\.jpg/);
  if (imgidMatch) {
    const imgid = imgidMatch[1];
    return url.replace(/front_[a-z]{2}\.\d+\.400\.jpg/, `${imgid}.jpg`);
  }

  // Otherwise replace .400.jpg with .full.jpg or check
  return url.replace(/\.400\.jpg/, '.full.jpg');
}

export { sources, getMasterUrl, splitBarcode };
