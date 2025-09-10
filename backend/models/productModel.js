const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: true,
    },
    category: { 
      type: String, 
      required: true,
      enum: [
        'Eye Protection', 
        'Hand Protection', 
        'Respiratory Protection', 
        'Hearing Protection', 
        'Foot Protection', 
        'Disposable', 
        'Chemical Suits', 
        'Fire Protection', 
        'Environment & Spill Protection', 
        'Face Protection', 
        'Body Protection', 
        'Gas Detection', 
        'Safety Knives', 
        'Medical Rescue Equipment', 
        'Signage', 
        'Loto Solutions', 
        'Waste Management', 
        'Adhesives', 
        'Cleaning Equipment', 
        'Flammable Cabinets', 
        'Ladders', 
        'Electrical Safety', 
        'Machinery Equipment', 
        'Hand & Pneumatic Tools', 
        'Lifting & Lashing', 
        'Self Contained Breathing Apparatus'
      ]
    },
    priority: {
      type: String,
      enum: ['high', 'secondary', 'low'],
      default: 'low'
    },
    images: [String],
    brand: {
      type: String,
      required: true,
    },
    manufacturer: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: true,
    },
    features: [String],
    specifications: {
      type: Map,
      of: String
    },
    certifications: [String],
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    bulkPricing: [{
      quantity: Number,
      price: Number
    }],
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },
    weight: Number,
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: 'cm' }
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
