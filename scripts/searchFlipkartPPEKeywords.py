import pandas as pd
import json
import re
import os

def search_flipkart_ppe_keywords():
    """Search Kaggle Flipkart dataset using specific PPE keywords from live Flipkart safety page"""
    
    dataset_path = "/Users/tomkipruto/.cache/kagglehub/datasets/atharvjairath/flipkart-ecommerce-dataset/versions/3"
    csv_file = os.path.join(dataset_path, "flipkart_com-ecommerce_sample.csv")
    
    print("🔍 Searching Flipkart Dataset with Live Safety Product Keywords")
    print("=" * 60)
    
    # Load dataset
    df = pd.read_csv(csv_file)
    print(f"📊 Total products in dataset: {len(df)}")
    
    # Specific PPE keywords from Flipkart safety products page
    flipkart_ppe_keywords = {
        'Safety Shoes': ['safety shoes', 'safety boot', 'steel toe', 'work boot', 'industrial shoe'],
        'Safety Gloves': ['safety gloves', 'work gloves', 'protective gloves', 'industrial gloves', 'nitrile gloves', 'latex gloves', 'rubber gloves'],
        'Safety Masks and Respirators': ['safety mask', 'respirator', 'n95', 'dust mask', 'face mask', 'breathing protection', 'air purifying'],
        'Industrial & Scientific Supplies': ['industrial supply', 'scientific equipment', 'laboratory equipment', 'industrial tool'],
        'Safety Shoe Covers': ['shoe cover', 'boot cover', 'disposable shoe', 'protective shoe cover'],
        'Safety Caps': ['safety cap', 'bump cap', 'baseball cap safety', 'protective cap'],
        'Safety Helmets': ['safety helmet', 'hard hat', 'construction helmet', 'industrial helmet', 'protective helmet'],
        'PPE Kits': ['ppe kit', 'personal protective equipment', 'safety kit', 'protection kit'],
        'Safety Ear Plugs': ['ear plug', 'hearing protection', 'noise protection', 'ear muff'],
        'Safety Signs': ['safety sign', 'warning sign', 'hazard sign', 'safety signage', 'industrial sign']
    }
    
    def search_category_keywords(text, category_keywords):
        """Check if text contains any keywords from a category"""
        text_lower = text.lower()
        return any(keyword in text_lower for keyword in category_keywords)
    
    def extract_image_url(image_str):
        """Extract first image URL from the image string"""
        if pd.isna(image_str):
            return "https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product"
        
        urls = re.findall(r'http[s]?://[^\s",\]]+', str(image_str))
        return urls[0] if urls else "https://via.placeholder.com/400x300/002f6c/FFFFFF?text=PPE+Product"
    
    # Search for products matching each category
    found_products = []
    category_counts = {}
    
    for category, keywords in flipkart_ppe_keywords.items():
        print(f"\n🔍 Searching for: {category}")
        print(f"   Keywords: {', '.join(keywords[:3])}...")
        
        category_products = []
        
        for idx, row in df.iterrows():
            name = str(row['product_name']) if pd.notna(row['product_name']) else ""
            description = str(row['description']) if pd.notna(row['description']) else ""
            category_tree = str(row['product_category_tree']) if pd.notna(row['product_category_tree']) else ""
            
            # Combine all text for search
            full_text = f"{name} {description} {category_tree}"
            
            if search_category_keywords(full_text, keywords):
                # Extract price
                price = row.get('discounted_price', row.get('retail_price', 0))
                if pd.isna(price):
                    price = 0
                
                # Create product object
                product = {
                    "_id": f"flipkart_{category.lower().replace(' ', '_')}_{len(category_products) + 1}",
                    "name": name,
                    "price": float(price),
                    "description": str(description)[:200] + "..." if len(str(description)) > 200 else str(description),
                    "brand": str(row['brand']) if pd.notna(row['brand']) else "Professional",
                    "category": category,
                    "images": [extract_image_url(row.get('image', ''))],
                    "countInStock": 25,
                    "rating": 4.4,
                    "numReviews": 15,
                    "priority": "Live Flipkart",
                    "original_category": category_tree,
                    "source": "Flipkart Live Keywords",
                    "flipkart_url": str(row.get('product_url', ''))
                }
                
                category_products.append(product)
                found_products.append(product)
                
                # Limit per category for manageable dataset
                if len(category_products) >= 5:
                    break
        
        category_counts[category] = len(category_products)
        print(f"   ✅ Found: {len(category_products)} products")
        
        # Show sample products
        for i, product in enumerate(category_products[:3]):
            print(f"      {i+1}. {product['name'][:50]}... - ${product['price']:.0f}")
    
    print(f"\n📊 Search Results Summary:")
    print(f"   Total Products Found: {len(found_products)}")
    
    for category, count in category_counts.items():
        print(f"   {category}: {count} products")
    
    # Save results
    if found_products:
        output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/flipkart_live_ppe_products.json'
        with open(output_path, 'w') as f:
            json.dump(found_products, f, indent=2)
        
        print(f"\n💾 Saved {len(found_products)} products to: {output_path}")
        
        # Price analysis
        prices = [p['price'] for p in found_products if p['price'] > 0]
        if prices:
            print(f"\n💰 Price Analysis:")
            print(f"   Min: ${min(prices):.2f}")
            print(f"   Max: ${max(prices):.2f}")
            print(f"   Average: ${sum(prices)/len(prices):.2f}")
        
        # Brand analysis
        brands = {}
        for product in found_products:
            brand = product['brand']
            brands[brand] = brands.get(brand, 0) + 1
        
        print(f"\n🏷️ Top Brands:")
        for brand, count in sorted(brands.items(), key=lambda x: x[1], reverse=True)[:5]:
            print(f"   {brand}: {count} products")
    
    else:
        print("❌ No products found with the specified keywords")
    
    return found_products

if __name__ == "__main__":
    products = search_flipkart_ppe_keywords()
