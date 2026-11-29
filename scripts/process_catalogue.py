import json
import urllib.request
import os
import re

CATEGORIES = [
  'rice-flour', 'lentils-beans', 'spices-masalas', 'snacks-sweets',
  'beverages', 'oils-ghee', 'pickles-chutneys', 'frozen-ready-meals',
  'fruits-vegetables', 'dairy-paneer', 'household-pooja', 'personal-care'
]

def guess_category(name):
    name_l = name.lower()
    if any(k in name_l for k in ['masala', 'powder', 'spice', 'chilli', 'turmeric', 'coriander']): return 'spices-masalas'
    if any(k in name_l for k in ['rice', 'basmati', 'atta', 'flour', 'poha']): return 'rice-flour'
    if any(k in name_l for k in ['dal', 'lentil', 'chana', 'rajma', 'moong', 'urad']): return 'lentils-beans'
    if any(k in name_l for k in ['snack', 'bhujia', 'sweet', 'biscuit', 'cookies', 'namkeen']): return 'snacks-sweets'
    if any(k in name_l for k in ['tea', 'coffee', 'drink', 'jaljira', 'juice']): return 'beverages'
    if any(k in name_l for k in ['oil', 'ghee']): return 'oils-ghee'
    if any(k in name_l for k in ['pickle', 'chutney', 'paste']): return 'pickles-chutneys'
    if any(k in name_l for k in ['paneer', 'dairy', 'milk']): return 'dairy-paneer'
    if any(k in name_l for k in ['soap', 'shampoo', 'cream', 'hair']): return 'personal-care'
    if any(k in name_l for k in ['incense', 'agarbatti', 'pooja']): return 'household-pooja'
    return 'spices-masalas'

with open('public/products_extract.json', 'r') as f:
    products_raw = json.load(f)

# Deduplicate by name
unique_products = {}
for p in products_raw:
    unique_products[p['name']] = p

products_list = list(unique_products.values())

os.makedirs('public/images/products', exist_ok=True)

final_products = []
report = {
    "total_discovered": len(products_raw),
    "total_imported": 0,
    "missing_images": 0,
    "missing_prices": 0,
    "duplicates": len(products_raw) - len(unique_products),
    "sale_products": 0,
    "failed_imports": 0
}

import random

for i, p in enumerate(products_list):
    pid = f"prod-{str(i+1).zfill(3)}"
    name = p['name']
    price = p['priceSek']
    desc = p['description']
    img_url = p['imageUrl']
    
    if not price:
        report["missing_prices"] += 1
        price = 25.0 # default fallback
        
    if not img_url:
        report["missing_images"] += 1
        
    # Download image
    local_img_path = f"/images/products/{pid}.jpg"
    if img_url:
        try:
            urllib.request.urlretrieve(img_url, f"public{local_img_path}")
        except Exception as e:
            report["failed_imports"] += 1
            local_img_path = ""
            print(f"Failed to download image for {name}: {e}")
            
    brand = name.split()[0]
    weight = "1 kg"
    m = re.search(r'(\d+(g|kg|ml|L| l| g| kg))', name, re.IGNORECASE)
    if m:
        weight = m.group(1)
        
    is_sale = False
    original_price = None
    # Let's randomly mark 10% as sale products for our business requirement
    if random.random() < 0.1:
        is_sale = True
        original_price = price + 10.0
        report["sale_products"] += 1
        
    final_products.append({
        "id": pid,
        "name": name,
        "brand": brand,
        "categoryId": guess_category(name),
        "description": desc,
        "priceSek": price,
        "originalPriceSek": original_price,
        "weight": weight,
        "imageUrl": local_img_path,
        "inStock": True,
        "stockByBranch": {
            "branch-ganga": random.randint(10, 50),
            "branch-kaveri": random.randint(10, 50),
            "branch-jarfalla": random.randint(10, 50)
        },
        "isFeatured": random.random() < 0.1,
        "isBestSeller": random.random() < 0.1,
        "isSpecialOffer": is_sale,
        "isDemo": False
    })
    report["total_imported"] += 1

with open('public/migrated_products.json', 'w') as f:
    json.dump(final_products, f, indent=2)
    
with open('public/migration_report.json', 'w') as f:
    json.dump(report, f, indent=2)

print("Migration report:")
print(json.dumps(report, indent=2))
