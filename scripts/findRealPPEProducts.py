import pandas as pd
import json
import re
import os

def find_real_ppe_products():
    """Find genuine PPE products from the Kaggle Flipkart dataset using strict filtering"""
    
    dataset_path = "/Users/tomkipruto/.cache/kagglehub/datasets/atharvjairath/flipkart-ecommerce-dataset/versions/3"
    csv_file = os.path.join(dataset_path, "flipkart_com-ecommerce_sample.csv")
    
    print("🔍 Loading Flipkart dataset for genuine PPE products...")
    df = pd.read_csv(csv_file)
    print(f"📊 Total products: {len(df)}")
    
    # Strict PPE keywords - must be very specific to avoid false positives
    strict_ppe_keywords = {
        'safety_helmet': ['safety helmet', 'hard hat', 'construction helmet', 'industrial helmet'],
        'safety_gloves': ['safety gloves', 'work gloves', 'protective gloves', 'industrial gloves', 'nitrile gloves', 'latex gloves'],
        'safety_boots': ['safety boots', 'steel toe boots', 'work boots', 'industrial boots', 'protective footwear'],
        'safety_glasses': ['safety glasses', 'protective eyewear', 'safety goggles', 'industrial glasses'],
        'respirator': ['respirator', 'dust mask', 'n95 mask', 'safety mask', 'breathing protection'],
        'safety_vest': ['safety vest', 'high visibility vest', 'reflective vest', 'hi-vis vest'],
        'ear_protection': ['ear plugs', 'ear muffs', 'hearing protection', 'noise protection'],
        'fall_protection': ['safety harness', 'fall protection', 'climbing harness'],
        'face_shield': ['face shield', 'protective shield', 'safety shield'],
        'coveralls': ['coveralls', 'protective suit', 'hazmat suit', 'chemical suit']
    }
    
    def is_genuine_ppe(name, description, category):
        """Check if product is genuine PPE using strict criteria"""
        text = f"{name} {description} {category}".lower()
        
        # Must contain specific PPE terms
        for category_name, keywords in strict_ppe_keywords.items():
            if any(keyword in text for keyword in keywords):
                # Additional validation - exclude obvious non-PPE items
                exclude_terms = [
                    'women\'s', 'ladies', 'fashion', 'casual', 'party', 'ethnic',
                    'cycling shorts', 'swimsuit', 'sofa', 'furniture', 'pet',
                    'shampoo', 'paper weight', 'bottle', 'bellies', 'ballerinas'
                ]
                
                if not any(exclude in text for exclude in exclude_terms):
                    return category_name
        return None
    
    def categorize_ppe(ppe_type):
        """Map PPE type to our category structure"""
        category_map = {
            'safety_helmet': 'Head Protection',
            'safety_gloves': 'Hand Protection', 
            'safety_boots': 'Foot Protection',
            'safety_glasses': 'Eye Protection',
            'respirator': 'Respiratory Protection',
            'safety_vest': 'Body Protection',
            'ear_protection': 'Hearing Protection',
            'fall_protection': 'Fall Protection',
            'face_shield': 'Face Protection',
            'coveralls': 'Body Protection'
        }
        return category_map.get(ppe_type, 'Safety Equipment')
    
    # Search through dataset
    print("🛡️ Searching for genuine PPE products...")
    genuine_ppe = []
    
    for idx, row in df.iterrows():
        name = str(row['product_name']) if pd.notna(row['product_name']) else ""
        description = str(row['description']) if pd.notna(row['description']) else ""
        category_tree = str(row['product_category_tree']) if pd.notna(row['product_category_tree']) else ""
        
        ppe_type = is_genuine_ppe(name, description, category_tree)
        
        if ppe_type:
            # Extract price
            price = row.get('discounted_price', row.get('retail_price', 0))
            if pd.isna(price):
                price = 0
            
            # Extract image URL
            image_str = str(row.get('image', ''))
            image_urls = re.findall(r'http[s]?://[^\s",\]]+', image_str)
            image_url = image_urls[0] if image_urls else "https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product"
            
            # Clean description
            clean_desc = str(description)[:200] + "..." if len(str(description)) > 200 else str(description)
            
            product = {
                "_id": f"real_ppe_{len(genuine_ppe) + 1}",
                "name": name,
                "price": float(price),
                "description": clean_desc,
                "brand": str(row['brand']) if pd.notna(row['brand']) else "Professional",
                "category": categorize_ppe(ppe_type),
                "images": [image_url],
                "countInStock": 20,
                "rating": 4.3,
                "numReviews": 12,
                "priority": "Industrial Grade",
                "ppe_type": ppe_type,
                "original_category": category_tree,
                "source": "Flipkart Dataset"
            }
            
            genuine_ppe.append(product)
            print(f"✅ Found: {name[:50]}... - ${price:.2f} - {categorize_ppe(ppe_type)}")
    
    print(f"\n🎯 Found {len(genuine_ppe)} genuine PPE products")
    
    if len(genuine_ppe) == 0:
        print("❌ No genuine PPE products found with strict criteria")
        print("📋 Let's examine some potential matches manually...")
        
        # Manual search for common PPE terms
        search_terms = ['helmet', 'glove', 'boot', 'mask', 'goggle', 'vest']
        for term in search_terms:
            matches = df[df['product_name'].str.contains(term, case=False, na=False)]
            if len(matches) > 0:
                print(f"\n🔍 Products containing '{term}':")
                for i, (idx, product) in enumerate(matches.head(3).iterrows()):
                    print(f"  {i+1}. {product['product_name']}")
                    print(f"     Category: {product['product_category_tree']}")
                    print(f"     Price: ${product.get('discounted_price', 0):.2f}")
        
        return []
    
    # Save results
    output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/genuine_ppe_products.json'
    with open(output_path, 'w') as f:
        json.dump(genuine_ppe, f, indent=2)
    
    print(f"💾 Saved genuine PPE products to: {output_path}")
    
    # Category breakdown
    categories = {}
    for product in genuine_ppe:
        cat = product['category']
        categories[cat] = categories.get(cat, 0) + 1
    
    print(f"\n📊 PPE Category Distribution:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count} products")
    
    # Price analysis
    prices = [p['price'] for p in genuine_ppe if p['price'] > 0]
    if prices:
        print(f"\n💰 Price Analysis:")
        print(f"  Min: ${min(prices):.2f}")
        print(f"  Max: ${max(prices):.2f}")
        print(f"  Average: ${sum(prices)/len(prices):.2f}")
    
    return genuine_ppe

if __name__ == "__main__":
    products = find_real_ppe_products()
