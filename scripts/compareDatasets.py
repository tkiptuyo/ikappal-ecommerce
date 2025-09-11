import json
import pandas as pd

def compare_datasets():
    """Compare the generated PPE data with the real Kaggle PPE data"""
    
    print("📊 Comparing PPE Datasets")
    print("=" * 50)
    
    # Load generated data
    with open('/Users/tomkipruto/Documents/ikappalec/backend/data/ppe_products.json', 'r') as f:
        generated_data = json.load(f)
    
    # Load Kaggle data
    with open('/Users/tomkipruto/Documents/ikappalec/backend/data/genuine_ppe_products.json', 'r') as f:
        kaggle_data = json.load(f)
    
    print(f"📦 Generated Dataset: {len(generated_data)} products")
    print(f"🏪 Kaggle Dataset: {len(kaggle_data)} products")
    
    # Category comparison
    print(f"\n📂 Category Comparison:")
    
    gen_categories = {}
    for product in generated_data:
        cat = product['category']
        gen_categories[cat] = gen_categories.get(cat, 0) + 1
    
    kaggle_categories = {}
    for product in kaggle_data:
        cat = product['category']
        kaggle_categories[cat] = kaggle_categories.get(cat, 0) + 1
    
    print(f"\n🔧 Generated Categories:")
    for cat, count in sorted(gen_categories.items()):
        print(f"  {cat}: {count} products")
    
    print(f"\n🏪 Kaggle Categories:")
    for cat, count in sorted(kaggle_categories.items()):
        print(f"  {cat}: {count} products")
    
    # Price comparison
    gen_prices = [p['price'] for p in generated_data if p['price'] > 0]
    kaggle_prices = [p['price'] for p in kaggle_data if p['price'] > 0]
    
    print(f"\n💰 Price Analysis:")
    print(f"\n🔧 Generated Data Prices:")
    print(f"  Min: ${min(gen_prices):.2f}")
    print(f"  Max: ${max(gen_prices):.2f}")
    print(f"  Average: ${sum(gen_prices)/len(gen_prices):.2f}")
    
    print(f"\n🏪 Kaggle Data Prices:")
    print(f"  Min: ${min(kaggle_prices):.2f}")
    print(f"  Max: ${max(kaggle_prices):.2f}")
    print(f"  Average: ${sum(kaggle_prices)/len(kaggle_prices):.2f}")
    
    # Brand comparison
    gen_brands = set(p['brand'] for p in generated_data)
    kaggle_brands = set(p['brand'] for p in kaggle_data)
    
    print(f"\n🏷️ Brand Analysis:")
    print(f"  Generated Brands: {len(gen_brands)} unique")
    print(f"  Kaggle Brands: {len(kaggle_brands)} unique")
    print(f"  Generated: {', '.join(sorted(gen_brands))}")
    print(f"  Kaggle: {', '.join(sorted(kaggle_brands))}")
    
    # Sample products
    print(f"\n🔍 Sample Product Comparison:")
    print(f"\n🔧 Generated Sample:")
    for i, product in enumerate(generated_data[:3]):
        print(f"  {i+1}. {product['name']} - ${product['price']} - {product['brand']}")
    
    print(f"\n🏪 Kaggle Sample:")
    for i, product in enumerate(kaggle_data[:3]):
        print(f"  {i+1}. {product['name']} - ${product['price']:.0f} - {product['brand']}")
    
    # Recommendations
    print(f"\n💡 Dataset Analysis:")
    print(f"  ✅ Kaggle data has real product names and authentic pricing")
    print(f"  ✅ Generated data has more diverse categories")
    print(f"  ✅ Kaggle data focuses heavily on head protection (helmets)")
    print(f"  ✅ Generated data has more balanced category distribution")
    print(f"  💭 Recommendation: Combine both datasets for comprehensive coverage")
    
    return {
        'generated': generated_data,
        'kaggle': kaggle_data,
        'gen_categories': gen_categories,
        'kaggle_categories': kaggle_categories
    }

if __name__ == "__main__":
    comparison = compare_datasets()
