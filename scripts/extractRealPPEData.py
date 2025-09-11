import pandas as pd
import json
import re
import os

def extract_ppe_from_kaggle():
    """Extract real PPE products from the Kaggle Flipkart dataset"""
    
    dataset_path = "/Users/tomkipruto/.cache/kagglehub/datasets/atharvjairath/flipkart-ecommerce-dataset/versions/3"
    csv_file = os.path.join(dataset_path, "flipkart_com-ecommerce_sample.csv")
    
    print("🔍 Loading full Flipkart dataset...")
    df = pd.read_csv(csv_file)
    print(f"📊 Loaded {len(df)} products")
    
    # PPE and safety-related keywords
    ppe_keywords = [
        'safety', 'protective', 'helmet', 'hard hat', 'glove', 'mask', 'goggle', 'boot', 
        'vest', 'jacket', 'suit', 'respirator', 'harness', 'guard', 'shield',
        'ear plug', 'ear muff', 'knee pad', 'elbow pad', 'hi-vis', 'high visibility',
        'reflective', 'flame resistant', 'chemical resistant', 'cut resistant',
        'anti-slip', 'steel toe', 'composite toe', 'puncture resistant',
        'latex', 'nitrile', 'vinyl', 'disposable', 'washable',
        'ppe', 'personal protective equipment', 'occupational safety',
        'industrial safety', 'construction safety', 'laboratory safety',
        'medical safety', 'surgical', 'n95', 'kn95', 'dust mask',
        'work wear', 'coverall', 'apron', 'face shield', 'safety glasses'
    ]
    
    def is_ppe_product(name, description, category):
        """Check if a product is PPE-related"""
        text = f"{name} {description} {category}".lower()
        return any(keyword in text for keyword in ppe_keywords)
    
    def clean_price(price):
        """Clean and convert price to float"""
        if pd.isna(price):
            return 0
        return float(price)
    
    def extract_image_url(image_str):
        """Extract first image URL from the image string"""
        if pd.isna(image_str):
            return "https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product"
        
        # Try to extract URL from string representation of list
        urls = re.findall(r'http[s]?://[^\s",\]]+', str(image_str))
        if urls:
            return urls[0]
        return "https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product"
    
    def clean_text(text):
        """Clean text for description"""
        if pd.isna(text):
            return ""
        text = str(text)
        # Remove extra whitespace and truncate
        text = re.sub(r'\s+', ' ', text).strip()
        return text[:300] + "..." if len(text) > 300 else text
    
    # Filter for PPE products
    print("🛡️ Filtering for PPE products...")
    ppe_products = []
    
    for idx, row in df.iterrows():
        name = str(row['product_name']) if pd.notna(row['product_name']) else ""
        description = str(row['description']) if pd.notna(row['description']) else ""
        category = str(row['product_category_tree']) if pd.notna(row['product_category_tree']) else ""
        
        if is_ppe_product(name, description, category):
            # Determine category based on keywords
            product_category = "Safety Equipment"
            if any(word in name.lower() for word in ['helmet', 'hard hat', 'head']):
                product_category = "Head Protection"
            elif any(word in name.lower() for word in ['glove', 'hand']):
                product_category = "Hand Protection"
            elif any(word in name.lower() for word in ['boot', 'shoe', 'foot']):
                product_category = "Foot Protection"
            elif any(word in name.lower() for word in ['mask', 'respirator', 'breathing']):
                product_category = "Respiratory Protection"
            elif any(word in name.lower() for word in ['goggle', 'glasses', 'eye']):
                product_category = "Eye Protection"
            elif any(word in name.lower() for word in ['vest', 'jacket', 'coverall', 'suit']):
                product_category = "Body Protection"
            elif any(word in name.lower() for word in ['ear', 'hearing']):
                product_category = "Hearing Protection"
            
            # Create product object
            product = {
                "_id": f"kaggle_{len(ppe_products) + 1}",
                "name": name,
                "price": clean_price(row.get('discounted_price', row.get('retail_price', 0))),
                "description": clean_text(description),
                "brand": str(row['brand']) if pd.notna(row['brand']) else "Professional",
                "category": product_category,
                "images": [extract_image_url(row.get('image', ''))],
                "countInStock": 25,  # Default stock
                "rating": 4.5,  # Default rating
                "numReviews": 15,  # Default reviews
                "priority": "Quality Assured",
                "original_url": str(row.get('product_url', '')),
                "retail_price": clean_price(row.get('retail_price', 0))
            }
            
            ppe_products.append(product)
            
            # Limit to reasonable number for demo
            if len(ppe_products) >= 30:
                break
    
    print(f"✅ Extracted {len(ppe_products)} PPE products from Kaggle dataset")
    
    # Save to JSON
    output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/kaggle_ppe_products.json'
    with open(output_path, 'w') as f:
        json.dump(ppe_products, f, indent=2)
    
    print(f"💾 Saved to: {output_path}")
    
    # Show sample products
    print("\n🛡️ Sample Real PPE Products from Kaggle:")
    for i, product in enumerate(ppe_products[:10]):
        print(f"{i+1}. {product['name'][:60]}... - ${product['price']:.2f} - {product['category']}")
    
    # Category breakdown
    categories = {}
    for product in ppe_products:
        cat = product['category']
        categories[cat] = categories.get(cat, 0) + 1
    
    print(f"\n📊 Category Breakdown:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count} products")
    
    return ppe_products

if __name__ == "__main__":
    products = extract_ppe_from_kaggle()
