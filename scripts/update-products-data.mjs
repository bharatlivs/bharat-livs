import fs from 'fs';

let content = fs.readFileSync('src/data/demo-products.ts', 'utf8');

// Update categories imageUrl
content = content.replace(
  /id:\s*'(rice-flour|lentils-beans|spices-masalas|snacks-sweets|beverages|oils-ghee|pickles-chutneys|frozen-ready-meals|fruits-vegetables|dairy-paneer|household-pooja|personal-care)'[\s\S]*?imageUrl:\s*'[^']+'/g,
  (match, id) => {
    return match.replace(/imageUrl:\s*'[^']+'/, `imageUrl: '/images/categories/${id}.jpg'`);
  }
);

// Update all 60 products imageUrl
for (let i = 1; i <= 60; i++) {
  const id = `prod-${String(i).padStart(3, '0')}`;
  const regex = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?imageUrl:\\s*)'[^']+'`);
  content = content.replace(regex, `$1'/images/products/${id}.jpg'`);
}

fs.writeFileSync('src/data/demo-products.ts', content, 'utf8');
console.log('Successfully updated src/data/demo-products.ts with local assets.');
