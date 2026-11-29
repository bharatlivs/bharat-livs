import json
import urllib.request
import os

with open('public/migrated_products.json', 'r') as f:
    products = json.load(f)

with open('public/products_extract.json', 'r') as f:
    raw_products = {p['name']: p['imageUrl'] for p in json.load(f)}

print(f"Downloading images for {len(products)} products...")
success_count = 0

for p in products:
    pid = p['id']
    name = p['name']
    img_url = raw_products.get(name)
    
    if img_url:
        local_path = f"public/images/products/{pid}.png"
        try:
            req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
            with urllib.request.urlopen(req) as resp, open(local_path, 'wb') as out_file:
                out_file.write(resp.read())
            p['imageUrl'] = f"/images/products/{pid}.png"
            success_count += 1
        except Exception as e:
            print(f"Error {pid}: {e}")
            p['imageUrl'] = "/images/categories/spices-masalas.jpg"

print(f"Successfully downloaded {success_count} images.")

with open('public/migrated_products.json', 'w') as f:
    json.dump(products, f, indent=2)

ts_content = f"import {{ Product }} from '../types';\n\nexport const DEMO_PRODUCTS: Product[] = {json.dumps(products, indent=2)};\n"
with open('src/data/demo-products.ts', 'w') as f:
    f.write(ts_content)

# Update report
with open('public/migration_report.json', 'r') as f:
    report = json.load(f)

report['missing_images'] = len(products) - success_count
with open('public/migration_report.json', 'w') as f:
    json.dump(report, f, indent=2)

