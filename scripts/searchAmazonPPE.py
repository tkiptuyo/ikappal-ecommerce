import pandas as pd
import json
import re
import os

def search_amazon_ppe_thoroughly():
    """Search Amazon dataset more thoroughly for any safety/PPE products"""
    
    dataset_path = "/Users/tomkipruto/.cache/kagglehub/datasets/karkavelrajaj/amazon-sales-dataset/versions/1"
    csv_file = os.path.join(dataset_path, "amazon.csv")
    
    print("🔍 Thorough Search of Amazon Dataset for PPE Products")
    print("=" * 60)
    
    # Load full dataset
    df = pd.read_csv(csv_file)
    print(f"📊 Total products in Amazon dataset: {len(df)}")
    
    # Comprehensive PPE search terms
    ppe_search_terms = [
        # Direct PPE terms
        'safety', 'protective', 'protection', 'ppe', 'personal protective equipment',
        
        # Head protection
        'helmet', 'hard hat', 'safety helmet', 'construction helmet', 'bump cap',
        
        # Hand protection  
        'gloves', 'safety gloves', 'work gloves', 'protective gloves', 'nitrile', 'latex',
        
        # Eye protection
        'goggles', 'safety glasses', 'protective eyewear', 'face shield',
        
        # Respiratory protection
        'mask', 'respirator', 'n95', 'dust mask', 'face mask', 'breathing protection',
        
        # Foot protection
        'safety boots', 'steel toe', 'work boots', 'safety shoes', 'protective footwear',
        
        # Body protection
        'coverall', 'safety vest', 'hi-vis', 'high visibility', 'reflective vest',
        
        # Hearing protection
        'ear plugs', 'ear muffs', 'hearing protection', 'noise protection',
        
        # Industrial/work terms
        'industrial', 'construction', 'work wear', 'occupational safety'
    ]
    
    def search_all_text_fields(row, terms):
        """Search across all text fields for PPE terms"""
        text_fields = ['product_name', 'category', 'about_product']
        combined_text = ""
        
        for field in text_fields:
            if pd.notna(row[field]):
                combined_text += str(row[field]).lower() + " "
        
        return any(term in combined_text for term in terms)
    
    # Search for PPE products
    print("🛡️ Searching across all text fields...")
    ppe_products = []
    
    for idx, row in df.iterrows():
        if search_all_text_fields(row, ppe_search_terms):
            # Extract price (remove currency symbols and convert)
            discounted_price = str(row['discounted_price']).replace('₹', '').replace(',', '')
            try:
                price = float(discounted_price)
            except:
                price = 0
            
            product = {
                "_id": f"amazon_ppe_{len(ppe_products) + 1}",
                "name": str(row['product_name']),
                "price": price,
                "description": str(row['about_product'])[:200] + "..." if len(str(row['about_product'])) > 200 else str(row['about_product']),
                "brand": "Amazon",
                "category": "Safety Equipment",
                "images": [str(row['img_link'])],
                "countInStock": 20,
                "rating": float(row['rating']) if pd.notna(row['rating']) else 4.0,
                "numReviews": 10,
                "priority": "Amazon Dataset",
                "original_category": str(row['category']),
                "source": "Amazon Sales Dataset",
                "amazon_link": str(row['product_link'])
            }
            
            ppe_products.append(product)
            print(f"✅ Found: {product['name'][:60]}... - ₹{product['price']:.0f}")
    
    print(f"\n📊 Search Results:")
    print(f"   Total PPE Products Found: {len(ppe_products)}")
    
    if len(ppe_products) > 0:
        # Save results
        output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/amazon_ppe_products.json'
        with open(output_path, 'w') as f:
            json.dump(ppe_products, f, indent=2)
        
        print(f"💾 Saved to: {output_path}")
        
        # Analysis
        prices = [p['price'] for p in ppe_products if p['price'] > 0]
        if prices:
            print(f"\n💰 Price Analysis (₹):")
            print(f"   Min: ₹{min(prices):.2f}")
            print(f"   Max: ₹{max(prices):.2f}")
            print(f"   Average: ₹{sum(prices)/len(prices):.2f}")
        
        # Show all found products
        print(f"\n🛡️ All Found PPE Products:")
        for i, product in enumerate(ppe_products):
            print(f"   {i+1}. {product['name']}")
            print(f"      Category: {product['original_category']}")
            print(f"      Price: ₹{product['price']:.0f}")
            print()
    
    else:
        print("❌ No PPE products found in Amazon dataset")
        print("\n📋 This dataset appears to focus on:")
        categories = df['category'].value_counts().head(10)
        for cat, count in categories.items():
            print(f"   • {cat}: {count} products")
    
    return ppe_products

if __name__ == "__main__":
    products = search_amazon_ppe_thoroughly()
