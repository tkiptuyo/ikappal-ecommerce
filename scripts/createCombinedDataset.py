import json
import random

def create_combined_ppe_dataset():
    """Combine Kaggle real PPE data with generated PPE data for comprehensive coverage"""
    
    print("🔄 Creating Combined PPE Dataset")
    print("=" * 50)
    
    # Load both datasets
    with open('/Users/tomkipruto/Documents/ikappalec/backend/data/ppe_products.json', 'r') as f:
        generated_data = json.load(f)
    
    with open('/Users/tomkipruto/Documents/ikappalec/backend/data/genuine_ppe_products.json', 'r') as f:
        kaggle_data = json.load(f)
    
    print(f"📦 Generated Dataset: {len(generated_data)} products")
    print(f"🏪 Kaggle Dataset: {len(kaggle_data)} products")
    
    # Start with all Kaggle data (real products)
    combined_products = kaggle_data.copy()
    
    # Add generated products that fill category gaps
    kaggle_categories = set(p['category'] for p in kaggle_data)
    
    print(f"\n📂 Kaggle categories: {', '.join(sorted(kaggle_categories))}")
    
    # Add generated products from categories not well represented in Kaggle
    for product in generated_data:
        category = product['category']
        
        # Add products from categories missing or underrepresented in Kaggle
        if category not in kaggle_categories or len([p for p in kaggle_data if p['category'] == category]) < 3:
            # Adjust pricing to be more realistic based on Kaggle data
            if category == "Head Protection":
                # Kaggle head protection ranges $165-$328
                product['price'] = random.randint(150, 350)
            elif category == "Hand Protection":
                # Kaggle hand protection around $299-$399
                product['price'] = random.randint(250, 450)
            elif category == "Respiratory Protection":
                # Keep reasonable pricing for masks/respirators
                product['price'] = random.randint(25, 150)
            else:
                # Adjust other categories to reasonable industrial pricing
                product['price'] = random.randint(30, 200)
            
            # Update ID to avoid conflicts
            product['_id'] = f"combined_{len(combined_products) + 1}"
            
            # Add source indicator
            product['source'] = "Generated - Category Fill"
            
            combined_products.append(product)
            print(f"✅ Added {category}: {product['name'][:50]}... - ${product['price']}")
    
    # Sort by category and then by price
    combined_products.sort(key=lambda x: (x['category'], x['price']))
    
    # Update IDs to be sequential
    for i, product in enumerate(combined_products):
        product['_id'] = f"ppe_{i+1:03d}"
    
    print(f"\n📊 Combined Dataset Summary:")
    print(f"  Total Products: {len(combined_products)}")
    
    # Category breakdown
    categories = {}
    sources = {}
    for product in combined_products:
        cat = product['category']
        categories[cat] = categories.get(cat, 0) + 1
        
        source = product.get('source', 'Generated')
        sources[source] = sources.get(source, 0) + 1
    
    print(f"\n📂 Category Distribution:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count} products")
    
    print(f"\n📍 Source Distribution:")
    for source, count in sorted(sources.items()):
        print(f"  {source}: {count} products")
    
    # Price analysis
    prices = [p['price'] for p in combined_products if p['price'] > 0]
    print(f"\n💰 Combined Price Range:")
    print(f"  Min: ${min(prices):.2f}")
    print(f"  Max: ${max(prices):.2f}")
    print(f"  Average: ${sum(prices)/len(prices):.2f}")
    
    # Save combined dataset
    output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/combined_ppe_products.json'
    with open(output_path, 'w') as f:
        json.dump(combined_products, f, indent=2)
    
    print(f"\n💾 Saved combined dataset to: {output_path}")
    
    # Show sample products
    print(f"\n🔍 Sample Combined Products:")
    for i, product in enumerate(combined_products[:8]):
        source_indicator = "🏪" if "Flipkart" in product.get('source', '') else "🔧"
        print(f"  {i+1}. {source_indicator} {product['name'][:45]}... - ${product['price']:.0f} - {product['category']}")
    
    return combined_products

if __name__ == "__main__":
    combined_data = create_combined_ppe_dataset()
