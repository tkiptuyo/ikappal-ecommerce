import kagglehub
import pandas as pd
import json
import re
import os

# Download latest version
print("Downloading Flipkart e-commerce dataset...")
path = kagglehub.dataset_download("atharvjairath/flipkart-ecommerce-dataset")
print("Path to dataset files:", path)

# Find CSV files in the downloaded path
csv_files = []
for root, dirs, files in os.walk(path):
    for file in files:
        if file.endswith('.csv'):
            csv_files.append(os.path.join(root, file))

print(f"Found CSV files: {csv_files}")

# PPE and safety-related keywords
ppe_keywords = [
    'safety', 'protective', 'helmet', 'glove', 'mask', 'goggle', 'boot', 
    'vest', 'jacket', 'suit', 'respirator', 'harness', 'guard', 'shield',
    'ear plug', 'ear muff', 'knee pad', 'elbow pad', 'hard hat', 'hi-vis',
    'reflective', 'flame resistant', 'chemical resistant', 'cut resistant',
    'anti-slip', 'steel toe', 'composite toe', 'metatarsal', 'puncture',
    'latex', 'nitrile', 'vinyl', 'disposable', 'reusable', 'washable',
    'ppe', 'personal protective equipment', 'occupational safety',
    'industrial safety', 'construction safety', 'laboratory safety',
    'medical safety', 'surgical', 'n95', 'kn95', 'ffp', 'dust mask'
]

def is_ppe_product(product_name, description=""):
    """Check if a product is PPE-related based on keywords"""
    text = f"{product_name} {description}".lower()
    return any(keyword in text for keyword in ppe_keywords)

def clean_price(price_str):
    """Extract numeric price from string"""
    if pd.isna(price_str):
        return None
    price_str = str(price_str)
    # Remove currency symbols and extract numbers
    numbers = re.findall(r'\d+\.?\d*', price_str.replace(',', ''))
    if numbers:
        return float(numbers[0])
    return None

def process_dataset():
    ppe_products = []
    
    for csv_file in csv_files:
        try:
            print(f"Processing {csv_file}...")
            df = pd.read_csv(csv_file)
            
            # Print column names to understand structure
            print(f"Columns in {csv_file}: {list(df.columns)}")
            
            # Look for common column names
            name_col = None
            price_col = None
            desc_col = None
            image_col = None
            rating_col = None
            brand_col = None
            
            for col in df.columns:
                col_lower = col.lower()
                if 'name' in col_lower or 'title' in col_lower or 'product' in col_lower:
                    name_col = col
                elif 'price' in col_lower or 'cost' in col_lower:
                    price_col = col
                elif 'desc' in col_lower or 'detail' in col_lower:
                    desc_col = col
                elif 'image' in col_lower or 'img' in col_lower or 'photo' in col_lower:
                    image_col = col
                elif 'rating' in col_lower or 'star' in col_lower:
                    rating_col = col
                elif 'brand' in col_lower or 'manufacturer' in col_lower:
                    brand_col = col
            
            if not name_col:
                print(f"No product name column found in {csv_file}")
                continue
                
            # Filter for PPE products
            for idx, row in df.iterrows():
                product_name = str(row[name_col]) if pd.notna(row[name_col]) else ""
                description = str(row[desc_col]) if desc_col and pd.notna(row[desc_col]) else ""
                
                if is_ppe_product(product_name, description):
                    # Extract product data
                    product = {
                        '_id': f"ppe_{len(ppe_products) + 1}",
                        'name': product_name,
                        'price': clean_price(row[price_col]) if price_col else 0,
                        'description': description[:500] if description else f"Professional {product_name} for workplace safety",
                        'brand': str(row[brand_col]) if brand_col and pd.notna(row[brand_col]) else "Professional",
                        'category': 'Safety Equipment',
                        'images': [
                            str(row[image_col]) if image_col and pd.notna(row[image_col]) else 'https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product'
                        ],
                        'countInStock': 25,
                        'rating': float(row[rating_col]) if rating_col and pd.notna(row[rating_col]) else 4.5,
                        'numReviews': 15,
                        'priority': 'High Quality'
                    }
                    ppe_products.append(product)
                    
                    # Limit to reasonable number for demo
                    if len(ppe_products) >= 50:
                        break
                        
            if len(ppe_products) >= 50:
                break
                
        except Exception as e:
            print(f"Error processing {csv_file}: {e}")
            continue
    
    return ppe_products

# Process the dataset
ppe_products = process_dataset()

print(f"Found {len(ppe_products)} PPE products")

if ppe_products:
    # Save to JSON file
    output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/ppe_products.json'
    with open(output_path, 'w') as f:
        json.dump(ppe_products, f, indent=2)
    
    print(f"PPE products saved to {output_path}")
    
    # Show sample products
    print("\nSample PPE products found:")
    for i, product in enumerate(ppe_products[:5]):
        print(f"{i+1}. {product['name']} - {product['brand']}")
else:
    print("No PPE products found in the dataset")
