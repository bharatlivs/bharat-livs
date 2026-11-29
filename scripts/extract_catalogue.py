import urllib.request
import xml.etree.ElementTree as ET
import json
import re
from html.parser import HTMLParser
import concurrent.futures

class ProductParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_h1 = False
        self.in_h2 = False
        self.in_desc = False
        self.in_eyebrow = False
        self.in_script = False
        self.script_content = ""
        self.name = ""
        self.price = ""
        self.description = ""
        self.eyebrow = ""
        self.image = ""
        self.og_image = ""
        self.schema_data = None

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == "h1":
            self.in_h1 = True
        elif tag == "h2":
            self.in_h2 = True
        elif tag == "span" and attrs_dict.get("class") == "eyebrow":
            self.in_eyebrow = True
        elif tag == "div" and attrs_dict.get("class") == "description":
            self.in_desc = True
        elif tag == "meta" and attrs_dict.get("property") == "og:image":
            self.og_image = attrs_dict.get("content", "")
        elif tag == "script" and attrs_dict.get("type") == "application/ld+json":
            self.in_script = True
            self.script_content = ""

    def handle_endtag(self, tag):
        if tag == "h1":
            self.in_h1 = False
        elif tag == "h2":
            self.in_h2 = False
        elif tag == "span":
            self.in_eyebrow = False
        elif tag == "div":
            self.in_desc = False
        elif tag == "script" and self.in_script:
            self.in_script = False
            try:
                data = json.loads(self.script_content)
                if data.get("@type") == "Product":
                    self.schema_data = data
            except:
                pass

    def handle_data(self, data):
        if self.in_h1:
            self.name += data
        elif self.in_h2:
            self.price += data
        elif self.in_eyebrow:
            self.eyebrow += data
        elif self.in_desc:
            self.description += data
        elif self.in_script:
            self.script_content += data

def fetch_product(url):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            parser = ProductParser()
            parser.feed(html)
            
            price_sek = None
            if parser.schema_data and "offers" in parser.schema_data:
                price_sek = parser.schema_data["offers"].get("price")
            if not price_sek and parser.price:
                # remove "Kr" and parse float
                m = re.search(r'([\d\.]+)', parser.price)
                if m:
                    price_sek = m.group(1)
            
            img_url = ""
            if parser.schema_data and "image" in parser.schema_data:
                img_url = parser.schema_data["image"]
            elif parser.og_image:
                img_url = parser.og_image
                
            return {
                "url": url,
                "name": parser.name.strip(),
                "priceSek": float(price_sek) if price_sek else None,
                "description": parser.description.strip(),
                "category": parser.eyebrow.strip(),
                "imageUrl": img_url
            }
    except Exception as e:
        print(f"Failed {url}: {e}")
        return None

def main():
    print("Fetching sitemap...")
    sitemap_url = "https://www.bharatlivs.com/sitemap.xml"
    req = urllib.request.Request(sitemap_url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        xml_data = response.read()
        
    root = ET.fromstring(xml_data)
    namespace = {'ns': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    urls = []
    for url in root.findall('ns:url/ns:loc', namespace):
        if '/product/' in url.text:
            urls.append(url.text)
            
    print(f"Found {len(urls)} products. Fetching details...")
    products = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        results = list(executor.map(fetch_product, urls))
        
    for r in results:
        if r:
            products.append(r)
            
    with open('public/products_extract.json', 'w') as f:
        json.dump(products, f, indent=2)
        
    print(f"Extracted {len(products)} products.")

if __name__ == "__main__":
    main()
