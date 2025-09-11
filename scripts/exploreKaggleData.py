import kagglehub
import pandas as pd
import os
import json

def explore_kaggle_dataset():
    """Download and explore the Flipkart e-commerce dataset"""
    
    print("🔍 Exploring Kaggle Flipkart E-commerce Dataset")
    print("=" * 50)
    
    try:
        # Download the dataset
        print("📥 Downloading dataset...")
        path = kagglehub.dataset_download("atharvjairath/flipkart-ecommerce-dataset")
        print(f"✅ Dataset downloaded to: {path}")
        
        # Find all files in the dataset
        print("\n📂 Dataset Contents:")
        all_files = []
        for root, dirs, files in os.walk(path):
            for file in files:
                file_path = os.path.join(root, file)
                file_size = os.path.getsize(file_path)
                all_files.append({
                    'name': file,
                    'path': file_path,
                    'size_mb': round(file_size / (1024*1024), 2)
                })
                print(f"  📄 {file} ({round(file_size / (1024*1024), 2)} MB)")
        
        # Process CSV files
        csv_files = [f for f in all_files if f['name'].endswith('.csv')]
        
        if not csv_files:
            print("❌ No CSV files found in dataset")
            return
            
        print(f"\n📊 Found {len(csv_files)} CSV file(s)")
        
        for csv_info in csv_files:
            print(f"\n🔍 Analyzing: {csv_info['name']}")
            print("-" * 40)
            
            try:
                # Load CSV with sample
                df = pd.read_csv(csv_info['path'], nrows=1000)  # Load first 1000 rows for exploration
                
                print(f"📏 Shape: {df.shape[0]} rows × {df.shape[1]} columns (sample)")
                print(f"📋 Columns: {list(df.columns)}")
                
                # Show data types
                print(f"\n📊 Data Types:")
                for col, dtype in df.dtypes.items():
                    non_null = df[col].notna().sum()
                    print(f"  {col}: {dtype} ({non_null}/{len(df)} non-null)")
                
                # Show sample data
                print(f"\n🔍 Sample Data (first 3 rows):")
                for i, row in df.head(3).iterrows():
                    print(f"\nRow {i+1}:")
                    for col in df.columns:
                        value = str(row[col])[:100]  # Truncate long values
                        if len(str(row[col])) > 100:
                            value += "..."
                        print(f"  {col}: {value}")
                
                # Look for PPE-related products
                print(f"\n🛡️ Searching for PPE/Safety Products...")
                ppe_keywords = [
                    'safety', 'helmet', 'glove', 'mask', 'goggle', 'boot', 
                    'vest', 'protective', 'respirator', 'harness', 'guard'
                ]
                
                # Find product name column
                name_cols = [col for col in df.columns if 'name' in col.lower() or 'title' in col.lower() or 'product' in col.lower()]
                
                if name_cols:
                    name_col = name_cols[0]
                    print(f"Using column '{name_col}' for product names")
                    
                    # Search for PPE products
                    ppe_mask = df[name_col].str.contains('|'.join(ppe_keywords), case=False, na=False)
                    ppe_products = df[ppe_mask]
                    
                    print(f"🎯 Found {len(ppe_products)} potential PPE products out of {len(df)} total")
                    
                    if len(ppe_products) > 0:
                        print(f"\n🛡️ Sample PPE Products:")
                        for i, (idx, product) in enumerate(ppe_products.head(5).iterrows()):
                            print(f"  {i+1}. {product[name_col]}")
                            
                        # Save PPE products sample
                        ppe_sample_path = f"/Users/tomkipruto/Documents/ikappalec/data/kaggle_ppe_sample_{csv_info['name']}"
                        ppe_products.head(20).to_csv(ppe_sample_path, index=False)
                        print(f"💾 Saved PPE sample to: {ppe_sample_path}")
                
                # Look for categories
                cat_cols = [col for col in df.columns if 'categ' in col.lower() or 'type' in col.lower()]
                if cat_cols:
                    cat_col = cat_cols[0]
                    print(f"\n📂 Product Categories (from '{cat_col}'):")
                    categories = df[cat_col].value_counts().head(10)
                    for cat, count in categories.items():
                        print(f"  {cat}: {count} products")
                
                # Look for pricing
                price_cols = [col for col in df.columns if 'price' in col.lower() or 'cost' in col.lower()]
                if price_cols:
                    price_col = price_cols[0]
                    print(f"\n💰 Price Analysis (from '{price_col}'):")
                    prices = pd.to_numeric(df[price_col], errors='coerce').dropna()
                    if len(prices) > 0:
                        print(f"  Min: ${prices.min():.2f}")
                        print(f"  Max: ${prices.max():.2f}")
                        print(f"  Mean: ${prices.mean():.2f}")
                        print(f"  Median: ${prices.median():.2f}")
                
            except Exception as e:
                print(f"❌ Error processing {csv_info['name']}: {e}")
                continue
                
        print(f"\n✅ Dataset exploration complete!")
        print(f"📍 Dataset location: {path}")
        
        return path
        
    except Exception as e:
        print(f"❌ Error downloading dataset: {e}")
        return None

if __name__ == "__main__":
    dataset_path = explore_kaggle_dataset()
