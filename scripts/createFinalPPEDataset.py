import json
import random

def create_final_ppe_dataset():
    """Create final comprehensive PPE dataset combining all sources"""
    
    print("🔄 Creating Final Comprehensive PPE Dataset")
    print("=" * 50)
    
    # Load all datasets
    datasets = {}
    
    # Load Flipkart live keywords data
    try:
        with open('/Users/tomkipruto/Documents/ikappalec/backend/data/flipkart_live_ppe_products.json', 'r') as f:
            datasets['flipkart_live'] = json.load(f)
        print(f"✅ Flipkart Live Keywords: {len(datasets['flipkart_live'])} products")
    except:
        datasets['flipkart_live'] = []
        print("❌ Flipkart Live Keywords data not found")
    
    # Load genuine PPE data
    try:
        with open('/Users/tomkipruto/Documents/ikappalec/backend/data/genuine_ppe_products.json', 'r') as f:
            datasets['genuine'] = json.load(f)
        print(f"✅ Genuine PPE Dataset: {len(datasets['genuine'])} products")
    except:
        datasets['genuine'] = []
        print("❌ Genuine PPE data not found")
    
    # Load generated PPE data
    try:
        with open('/Users/tomkipruto/Documents/ikappalec/backend/data/ppe_products.json', 'r') as f:
            datasets['generated'] = json.load(f)
        print(f"✅ Generated PPE Dataset: {len(datasets['generated'])} products")
    except:
        datasets['generated'] = []
        print("❌ Generated PPE data not found")
    
    # Combine all datasets with priority to real Flipkart data
    final_products = []
    
    # 1. Start with Flipkart live keywords (highest priority - real current products)
    for product in datasets['flipkart_live']:
        product['priority'] = 'Live Flipkart'
        product['source'] = 'Flipkart Live Keywords'
        final_products.append(product)
    
    # 2. Add genuine PPE products from Kaggle (real but older data)
    existing_names = set(p['name'].lower() for p in final_products)
    for product in datasets['genuine']:
        # Avoid duplicates
        if product['name'].lower() not in existing_names:
            product['priority'] = 'Industrial Grade'
            product['source'] = 'Flipkart Dataset'
            final_products.append(product)
            existing_names.add(product['name'].lower())
    
    # 3. Fill gaps with generated products for missing categories
    flipkart_categories = set(p['category'] for p in final_products)
    
    print(f"\n📂 Current categories from real data: {', '.join(sorted(flipkart_categories))}")
    
    # Categories to fill from generated data
    important_categories = [
        'Eye Protection', 'Respiratory Protection', 'Body Protection', 
        'Foot Protection', 'Hearing Protection', 'Fall Protection',
        'Emergency Equipment', 'Visibility Protection'
    ]
    
    for product in datasets['generated']:
        category = product['category']
        
        # Add if category is missing or underrepresented
        if (category not in flipkart_categories or 
            len([p for p in final_products if p['category'] == category]) < 2):
            
            # Adjust pricing to be more realistic
            if category in ['Safety Shoes', 'Foot Protection']:
                product['price'] = random.randint(1500, 3000)
            elif category in ['Safety Gloves', 'Hand Protection']:
                product['price'] = random.randint(250, 500)
            elif category in ['Safety Helmets', 'Head Protection']:
                product['price'] = random.randint(150, 400)
            elif category in ['Safety Masks and Respirators', 'Respiratory Protection']:
                product['price'] = random.randint(25, 200)
            else:
                product['price'] = random.randint(50, 300)
            
            product['priority'] = 'Category Fill'
            product['source'] = 'Generated - Gap Fill'
            final_products.append(product)
            flipkart_categories.add(category)
            
            print(f"✅ Added {category}: {product['name'][:40]}... - ${product['price']}")
    
    # Update IDs to be sequential
    for i, product in enumerate(final_products):
        product['_id'] = f"ppe_{i+1:03d}"
    
    # Sort by priority and category
    priority_order = {'Live Flipkart': 1, 'Industrial Grade': 2, 'Category Fill': 3}
    final_products.sort(key=lambda x: (priority_order.get(x['priority'], 4), x['category'], x['price']))
    
    print(f"\n📊 Final Dataset Summary:")
    print(f"  Total Products: {len(final_products)}")
    
    # Category breakdown
    categories = {}
    sources = {}
    for product in final_products:
        cat = product['category']
        categories[cat] = categories.get(cat, 0) + 1
        
        source = product.get('source', 'Unknown')
        sources[source] = sources.get(source, 0) + 1
    
    print(f"\n📂 Final Category Distribution:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count} products")
    
    print(f"\n📍 Source Distribution:")
    for source, count in sorted(sources.items()):
        print(f"  {source}: {count} products")
    
    # Price analysis
    prices = [p['price'] for p in final_products if p['price'] > 0]
    print(f"\n💰 Final Price Range:")
    print(f"  Min: ${min(prices):.2f}")
    print(f"  Max: ${max(prices):.2f}")
    print(f"  Average: ${sum(prices)/len(prices):.2f}")
    
    # Save final dataset
    output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/final_ppe_products.json'
    with open(output_path, 'w') as f:
        json.dump(final_products, f, indent=2)
    
    print(f"\n💾 Saved final comprehensive dataset to: {output_path}")
    
    # Show sample products by priority
    print(f"\n🔍 Sample Final Products by Priority:")
    
    live_products = [p for p in final_products if p['priority'] == 'Live Flipkart'][:3]
    if live_products:
        print(f"\n🏪 Live Flipkart Products:")
        for i, product in enumerate(live_products):
            print(f"  {i+1}. {product['name'][:45]}... - ${product['price']:.0f} - {product['category']}")
    
    genuine_products = [p for p in final_products if p['priority'] == 'Industrial Grade'][:3]
    if genuine_products:
        print(f"\n🔧 Industrial Grade Products:")
        for i, product in enumerate(genuine_products):
            print(f"  {i+1}. {product['name'][:45]}... - ${product['price']:.0f} - {product['category']}")
    
    fill_products = [p for p in final_products if p['priority'] == 'Category Fill'][:3]
    if fill_products:
        print(f"\n📦 Category Fill Products:")
        for i, product in enumerate(fill_products):
            print(f"  {i+1}. {product['name'][:45]}... - ${product['price']:.0f} - {product['category']}")
    
    return final_products

if __name__ == "__main__":
    final_data = create_final_ppe_dataset()
