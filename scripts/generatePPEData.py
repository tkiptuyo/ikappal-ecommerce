import json
import random

# Comprehensive PPE product data for iKappalSafety
ppe_products = [
    {
        "_id": "ppe_001",
        "name": "3M SecureFit Safety Helmet with Chin Strap",
        "price": 45,
        "description": "Lightweight safety helmet with 4-point suspension system. ANSI Z89.1 certified for electrical and impact protection.",
        "brand": "3M",
        "category": "Head Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Safety+Helmet"],
        "countInStock": 25,
        "rating": 4.8,
        "numReviews": 32,
        "priority": "Essential Safety"
    },
    {
        "_id": "ppe_002", 
        "name": "Nitrile Disposable Gloves - Box of 100",
        "price": 35,
        "description": "Powder-free nitrile gloves offering excellent chemical resistance and tactile sensitivity. Suitable for medical and industrial use.",
        "brand": "SafeGuard",
        "category": "Hand Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Nitrile+Gloves"],
        "countInStock": 50,
        "rating": 4.6,
        "numReviews": 28,
        "priority": "High Demand"
    },
    {
        "_id": "ppe_003",
        "name": "N95 Respirator Masks - Pack of 20",
        "price": 28,
        "description": "NIOSH-approved N95 filtering facepiece respirator. 95% filtration efficiency against airborne particles.",
        "brand": "RespiCare",
        "category": "Respiratory Protection", 
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=N95+Masks"],
        "countInStock": 40,
        "rating": 4.7,
        "numReviews": 45,
        "priority": "Medical Grade"
    },
    {
        "_id": "ppe_004",
        "name": "Chemical Resistant Coverall Suit",
        "price": 125,
        "description": "Type 3 chemical protective suit with sealed seams. Protection against liquid chemicals and hazardous materials.",
        "brand": "ChemShield",
        "category": "Body Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Chemical+Suit"],
        "countInStock": 12,
        "rating": 4.5,
        "numReviews": 18,
        "priority": "Specialized"
    },
    {
        "_id": "ppe_005",
        "name": "Steel Toe Safety Boots - Size 8-12",
        "price": 89,
        "description": "Composite toe safety boots with slip-resistant sole. Meets ASTM F2413 standards for impact and compression.",
        "brand": "WorkMaster",
        "category": "Foot Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Safety+Boots"],
        "countInStock": 18,
        "rating": 4.4,
        "numReviews": 22,
        "priority": "Popular"
    },
    {
        "_id": "ppe_006",
        "name": "Disposable Lab Coats - Pack of 10",
        "price": 42,
        "description": "Polypropylene lab coats with elastic cuffs and snap front closure. Fluid resistant and breathable.",
        "brand": "LabSafe",
        "category": "Laboratory Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Lab+Coats"],
        "countInStock": 30,
        "rating": 4.3,
        "numReviews": 15,
        "priority": "Laboratory Essential"
    },
    {
        "_id": "ppe_007",
        "name": "Anti-Fog Safety Goggles with Vent",
        "price": 25,
        "description": "Polycarbonate lens safety goggles with anti-fog coating. Indirect ventilation system prevents fogging.",
        "brand": "ClearVision",
        "category": "Eye Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Safety+Goggles"],
        "countInStock": 35,
        "rating": 4.6,
        "numReviews": 24,
        "priority": "Clear Vision"
    },
    {
        "_id": "ppe_008",
        "name": "High-Visibility Safety Vest - Class 2",
        "price": 18,
        "description": "ANSI Class 2 high-visibility vest with reflective stripes. Breathable mesh fabric for comfort.",
        "brand": "VisGuard",
        "category": "Visibility Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Hi-Vis+Vest"],
        "countInStock": 45,
        "rating": 4.5,
        "numReviews": 31,
        "priority": "Construction Standard"
    },
    {
        "_id": "ppe_009",
        "name": "Foam Ear Plugs - Box of 200 Pairs",
        "price": 32,
        "description": "Soft foam ear plugs with 33dB noise reduction rating. Comfortable for extended wear.",
        "brand": "QuietZone",
        "category": "Hearing Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Ear+Plugs"],
        "countInStock": 60,
        "rating": 4.4,
        "numReviews": 19,
        "priority": "Bulk Pack"
    },
    {
        "_id": "ppe_010",
        "name": "Cut-Resistant Work Gloves - Level A4",
        "price": 28,
        "description": "ANSI A4 cut-resistant gloves with HPPE fiber construction. Excellent dexterity and grip.",
        "brand": "CutShield",
        "category": "Hand Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Cut+Resistant+Gloves"],
        "countInStock": 22,
        "rating": 4.7,
        "numReviews": 26,
        "priority": "Cut Protection"
    },
    {
        "_id": "ppe_011",
        "name": "Full Face Respirator with P100 Filters",
        "price": 185,
        "description": "Silicone full face respirator with P100 particulate filters. Protection against dust, mist, and fumes.",
        "brand": "AirPure",
        "category": "Respiratory Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Full+Face+Respirator"],
        "countInStock": 8,
        "rating": 4.8,
        "numReviews": 12,
        "priority": "Professional Grade"
    },
    {
        "_id": "ppe_012",
        "name": "Knee Pads with Gel Cushioning",
        "price": 35,
        "description": "Professional knee pads with gel cushioning and adjustable straps. Non-slip cap for stability.",
        "brand": "KneeGuard",
        "category": "Knee Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Knee+Pads"],
        "countInStock": 20,
        "rating": 4.5,
        "numReviews": 17,
        "priority": "Comfort Plus"
    },
    {
        "_id": "ppe_013",
        "name": "Welding Helmet Auto-Darkening",
        "price": 95,
        "description": "Auto-darkening welding helmet with shade 9-13 adjustment. Solar powered with backup battery.",
        "brand": "WeldPro",
        "category": "Welding Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Welding+Helmet"],
        "countInStock": 15,
        "rating": 4.6,
        "numReviews": 21,
        "priority": "Welding Essential"
    },
    {
        "_id": "ppe_014",
        "name": "Safety Harness with Lanyard",
        "price": 78,
        "description": "Full body safety harness with shock-absorbing lanyard. ANSI Z359.11 compliant for fall protection.",
        "brand": "FallSafe",
        "category": "Fall Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Safety+Harness"],
        "countInStock": 14,
        "rating": 4.7,
        "numReviews": 23,
        "priority": "Height Safety"
    },
    {
        "_id": "ppe_015",
        "name": "Emergency Eyewash Station Portable",
        "price": 145,
        "description": "Portable eyewash station with 16-gallon capacity. Gravity-fed system for emergency eye irrigation.",
        "brand": "EyeFlush",
        "category": "Emergency Equipment",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Eyewash+Station"],
        "countInStock": 6,
        "rating": 4.8,
        "numReviews": 9,
        "priority": "Emergency Ready"
    },
    {
        "_id": "ppe_016",
        "name": "Heat-Resistant Gloves - 932°F Rating",
        "price": 52,
        "description": "Aramid fiber heat-resistant gloves rated to 932°F. Excellent for foundry and glass handling.",
        "brand": "HeatShield",
        "category": "Hand Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Heat+Resistant+Gloves"],
        "countInStock": 16,
        "rating": 4.5,
        "numReviews": 14,
        "priority": "High Temperature"
    },
    {
        "_id": "ppe_017",
        "name": "Disposable Shoe Covers - Box of 100",
        "price": 22,
        "description": "Non-slip disposable shoe covers with elastic opening. Waterproof and tear-resistant.",
        "brand": "StepSafe",
        "category": "Foot Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Shoe+Covers"],
        "countInStock": 40,
        "rating": 4.3,
        "numReviews": 16,
        "priority": "Cleanroom Ready"
    },
    {
        "_id": "ppe_018",
        "name": "First Aid Kit - 50 Person Capacity",
        "price": 68,
        "description": "Comprehensive first aid kit for workplace safety. OSHA compliant with metal case.",
        "brand": "MedReady",
        "category": "Emergency Equipment",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=First+Aid+Kit"],
        "countInStock": 12,
        "rating": 4.6,
        "numReviews": 20,
        "priority": "Workplace Essential"
    },
    {
        "_id": "ppe_019",
        "name": "Reflective Safety Tape - 2\" x 150ft",
        "price": 24,
        "description": "High-intensity reflective tape for marking hazards and equipment. Weather-resistant adhesive.",
        "brand": "ReflectMax",
        "category": "Visibility Protection",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Reflective+Tape"],
        "countInStock": 35,
        "rating": 4.4,
        "numReviews": 18,
        "priority": "Marking Solution"
    },
    {
        "_id": "ppe_020",
        "name": "Lockout/Tagout Kit - Electrical",
        "price": 89,
        "description": "Complete electrical LOTO kit with padlocks, tags, and circuit breaker lockouts. OSHA compliant.",
        "brand": "LockSafe",
        "category": "Lockout/Tagout",
        "images": ["https://via.placeholder.com/400x300/002f6c/FFFFFF?text=LOTO+Kit"],
        "countInStock": 10,
        "rating": 4.7,
        "numReviews": 13,
        "priority": "Safety Compliance"
    }
]

# Save to JSON file
output_path = '/Users/tomkipruto/Documents/ikappalec/backend/data/ppe_products.json'
with open(output_path, 'w') as f:
    json.dump(ppe_products, f, indent=2)

print(f"Generated {len(ppe_products)} PPE products and saved to {output_path}")

# Show sample products
print("\nGenerated PPE products:")
for i, product in enumerate(ppe_products[:5]):
    print(f"{i+1}. {product['name']} - ${product['price']} - {product['brand']}")
