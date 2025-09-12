# Product Images Directory

This folder contains product images for the iKappal PPE e-commerce platform.

## Folder Structure

```
/frontend/public/images/
├── products/           # Main product images
│   ├── safety-goggles.jpg
│   ├── nitrile-gloves.jpg
│   ├── n95-masks.jpg
│   └── ...
├── categories/         # Category banner images
├── logos/             # Brand logos
└── placeholders/      # Placeholder images
```

## Image Guidelines

### File Naming Convention
- Use lowercase with hyphens: `safety-goggles.jpg`
- Include product type: `3m-safety-helmet.jpg`
- Keep names descriptive but concise

### Image Specifications
- **Format**: JPG or PNG
- **Size**: 400x300px (4:3 aspect ratio)
- **File Size**: Under 200KB for optimal loading
- **Quality**: High resolution for product details

### Categories
- **Eye Protection**: safety-goggles.jpg, face-shield.jpg
- **Hand Protection**: nitrile-gloves.jpg, cut-gloves.jpg
- **Respiratory Protection**: n95-masks.jpg, respirator.jpg
- **Head Protection**: hard-hat.jpg, safety-helmet.jpg
- **Foot Protection**: safety-boots.jpg, steel-toe-boots.jpg
- **Body Protection**: chemical-suit.jpg, fire-jacket.jpg

## Usage in Code

Images are referenced as:
```javascript
image: '/images/products/safety-goggles.jpg'
```

## Upload Instructions

1. **For Admin Dashboard**: Upload via Excel with image URLs
2. **For Direct Upload**: Place files in `/frontend/public/images/products/`
3. **For Development**: Use placeholder images during testing
