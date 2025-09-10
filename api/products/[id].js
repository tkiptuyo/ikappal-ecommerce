// Vercel Serverless Function for Individual Product API
const ppeProducts = [
  // Eye Protection
  {
    _id: "1",
    name: "3M SecureFit Safety Glasses - Clear Lens",
    price: 12.99,
    description: "Lightweight safety glasses with pressure diffusion temple technology for secure fit. Clear polycarbonate lens provides 99.9% UV protection.",
    image: "/images/3m-safety-glasses.jpg",
    brand: "3M",
    category: "Eye Protection",
    countInStock: 150,
    rating: 4.7,
    numReviews: 89,
    features: ["UV Protection", "Anti-Scratch", "Lightweight", "ANSI Z87.1+"],
    reviews: [
      {
        _id: "1",
        name: "John Smith",
        rating: 5,
        comment: "Excellent quality safety glasses. Very comfortable for all-day wear.",
        createdAt: "2024-01-15T10:30:00.000Z"
      },
      {
        _id: "2", 
        name: "Sarah Johnson",
        rating: 4,
        comment: "Good protection and clear vision. Lightweight design is great.",
        createdAt: "2024-01-10T14:20:00.000Z"
      }
    ]
  },
  {
    _id: "2",
    name: "Uvex Genesis Safety Goggles - Anti-Fog",
    price: 24.50,
    description: "Premium safety goggles with indirect ventilation and anti-fog coating. Ideal for chemical splash protection.",
    image: "/images/uvex-goggles.jpg",
    brand: "Uvex",
    category: "Eye Protection",
    countInStock: 75,
    rating: 4.8,
    numReviews: 156,
    features: ["Anti-Fog", "Chemical Resistant", "Indirect Ventilation", "ANSI Z87.1"],
    reviews: []
  },
  {
    _id: "3",
    name: "Pyramex Capstone Safety Glasses - Smoke Lens",
    price: 8.75,
    description: "Economical safety glasses with smoke-tinted lens for outdoor use. Wraparound design for maximum coverage.",
    image: "/images/pyramex-safety-glasses.jpg",
    brand: "Pyramex",
    category: "Eye Protection",
    countInStock: 200,
    rating: 4.3,
    numReviews: 67,
    features: ["Smoke Tint", "Wraparound", "Impact Resistant", "ANSI Z87.1"],
    reviews: []
  },
  // Hand Protection
  {
    _id: "4",
    name: "Ansell PowerFlex Nitrile Gloves - Size L (Box of 100)",
    price: 45.99,
    description: "Premium nitrile examination gloves with textured fingertips. Powder-free, latex-free, and chemical resistant.",
    image: "/images/ansell-nitrile-gloves.jpg",
    brand: "Ansell",
    category: "Hand Protection",
    countInStock: 80,
    rating: 4.9,
    numReviews: 234,
    features: ["Powder-Free", "Latex-Free", "Chemical Resistant", "Textured Grip"],
    reviews: []
  },
  {
    _id: "5",
    name: "Mechanix Wear Original Work Gloves",
    price: 18.95,
    description: "Durable synthetic leather palm gloves with reinforced fingertips. Perfect for general maintenance and assembly work.",
    image: "/images/mechanix-gloves.jpg",
    brand: "Mechanix Wear",
    category: "Hand Protection",
    countInStock: 120,
    rating: 4.6,
    numReviews: 178,
    features: ["Synthetic Leather", "Reinforced Fingertips", "Machine Washable", "Secure Fit"],
    reviews: []
  },
  {
    _id: "6",
    name: "Showa Atlas 370 Nitrile Coated Gloves",
    price: 3.25,
    description: "Lightweight nitrile-coated work gloves with seamless knit liner. Excellent dexterity and grip in dry conditions.",
    image: "/images/showa-atlas-gloves.jpg",
    brand: "Showa",
    category: "Hand Protection",
    countInStock: 300,
    rating: 4.4,
    numReviews: 92,
    features: ["Nitrile Coated", "Seamless Knit", "Excellent Dexterity", "Machine Washable"],
    reviews: []
  },
  // Respiratory Protection
  {
    _id: "7",
    name: "3M N95 Particulate Respirator 8210 (Box of 20)",
    price: 32.50,
    description: "NIOSH-approved N95 respirator masks with adjustable nose clip and two-strap design for secure seal.",
    image: "/images/3m-n95-masks.jpg",
    brand: "3M",
    category: "Respiratory Protection",
    countInStock: 500,
    rating: 4.8,
    numReviews: 445,
    features: ["NIOSH Approved", "N95 Filtration", "Adjustable Nose Clip", "Two-Strap Design"],
    reviews: []
  },
  {
    _id: "8",
    name: "Honeywell P100 Half-Face Respirator Kit",
    price: 89.99,
    description: "Reusable half-face respirator with P100 cartridges. Provides protection against oil and non-oil based particles.",
    image: "/images/honeywell-respirator.jpg",
    brand: "Honeywell",
    category: "Respiratory Protection",
    countInStock: 45,
    rating: 4.7,
    numReviews: 123,
    features: ["P100 Filtration", "Reusable", "Oil/Non-Oil Particles", "Comfortable Fit"],
    reviews: []
  },
  {
    _id: "9",
    name: "Moldex 2400 N95 Respirator (Box of 10)",
    price: 18.75,
    description: "Lightweight N95 respirator with HandyStrap and Dura-Mesh shell for durability and comfort.",
    image: "/images/moldex-n95.jpg",
    brand: "Moldex",
    category: "Respiratory Protection",
    countInStock: 250,
    rating: 4.5,
    numReviews: 87,
    features: ["HandyStrap", "Dura-Mesh Shell", "Lightweight", "NIOSH Approved"],
    reviews: []
  },
  // Head Protection
  {
    _id: "10",
    name: "MSA V-Gard Hard Hat - White",
    price: 28.99,
    description: "Classic cap-style hard hat with 4-point suspension system. ANSI Z89.1 Type I compliant.",
    image: "/images/msa-hard-hat.jpg",
    brand: "MSA",
    category: "Head Protection",
    countInStock: 85,
    rating: 4.6,
    numReviews: 156,
    features: ["4-Point Suspension", "ANSI Z89.1", "Adjustable", "Impact Resistant"],
    reviews: []
  },
  {
    _id: "11",
    name: "Bullard Classic Full Brim Hard Hat",
    price: 35.50,
    description: "Full brim hard hat with rain trough and 6-point suspension. Excellent sun and rain protection.",
    image: "/images/bullard-hard-hat.jpg",
    brand: "Bullard",
    category: "Head Protection",
    countInStock: 60,
    rating: 4.8,
    numReviews: 94,
    features: ["Full Brim", "Rain Trough", "6-Point Suspension", "Sun Protection"],
    reviews: []
  },
  // Foot Protection
  {
    _id: "12",
    name: "Timberland PRO Steel Toe Work Boots",
    price: 129.99,
    description: "Premium leather work boots with steel toe protection and anti-fatigue technology. Slip-resistant outsole.",
    image: "/images/timberland-steel-toe.jpg",
    brand: "Timberland PRO",
    category: "Foot Protection",
    countInStock: 40,
    rating: 4.7,
    numReviews: 203,
    features: ["Steel Toe", "Anti-Fatigue", "Slip-Resistant", "Premium Leather"],
    reviews: []
  },
  {
    _id: "13",
    name: "Red Wing Iron Ranger Safety Boots",
    price: 189.95,
    description: "Heavy-duty safety boots with composite toe and electrical hazard protection. Oil-resistant sole.",
    image: "/images/redwing-safety-boots.jpg",
    brand: "Red Wing",
    category: "Foot Protection",
    countInStock: 25,
    rating: 4.9,
    numReviews: 167,
    features: ["Composite Toe", "Electrical Hazard", "Oil-Resistant", "Heavy-Duty"],
    reviews: []
  },
  {
    _id: "14",
    name: "Skechers Work Relaxed Fit Steel Toe Shoes",
    price: 79.99,
    description: "Comfortable steel toe work shoes with memory foam insole and slip-resistant outsole.",
    image: "/images/skechers-steel-toe.jpg",
    brand: "Skechers",
    category: "Foot Protection",
    countInStock: 70,
    rating: 4.4,
    numReviews: 145,
    features: ["Memory Foam", "Steel Toe", "Slip-Resistant", "Relaxed Fit"],
    reviews: []
  },
  // Body Protection
  {
    _id: "15",
    name: "DuPont Tyvek Disposable Coveralls - Size XL",
    price: 12.50,
    description: "Lightweight disposable coveralls with hood and elastic wrists/ankles. Protection against dry particles.",
    image: "/images/tyvek-coveralls.jpg",
    brand: "DuPont",
    category: "Body Protection",
    countInStock: 100,
    rating: 4.5,
    numReviews: 78,
    features: ["Disposable", "Hood Included", "Elastic Closures", "Particle Protection"],
    reviews: []
  },
  {
    _id: "16",
    name: "Lakeland ChemMax Chemical Suit",
    price: 145.00,
    description: "Chemical protective suit with taped seams and attached hood. Level B protection against chemicals.",
    image: "/images/chemmax-suit.jpg",
    brand: "Lakeland",
    category: "Body Protection",
    countInStock: 15,
    rating: 4.8,
    numReviews: 34,
    features: ["Chemical Resistant", "Taped Seams", "Attached Hood", "Level B Protection"],
    reviews: []
  },
  {
    _id: "17",
    name: "Carhartt High-Visibility Safety Vest",
    price: 24.99,
    description: "Class 2 high-visibility safety vest with reflective tape. Meets ANSI/ISEA 107-2015 standards.",
    image: "/images/carhartt-safety-vest.jpg",
    brand: "Carhartt",
    category: "Body Protection",
    countInStock: 150,
    rating: 4.6,
    numReviews: 112,
    features: ["Class 2 Hi-Vis", "Reflective Tape", "ANSI Compliant", "Adjustable"],
    reviews: []
  },
  // Hearing Protection
  {
    _id: "18",
    name: "3M Peltor X5A Over-the-Head Earmuffs",
    price: 42.95,
    description: "Premium hearing protection with NRR 31dB. Comfortable headband and soft ear cushions.",
    image: "/images/3m-peltor-earmuffs.jpg",
    brand: "3M Peltor",
    category: "Hearing Protection",
    countInStock: 90,
    rating: 4.7,
    numReviews: 156,
    features: ["NRR 31dB", "Comfortable Headband", "Soft Cushions", "Adjustable"],
    reviews: []
  },
  {
    _id: "19",
    name: "Howard Leight Laser Lite Foam Earplugs (Box of 200)",
    price: 28.50,
    description: "Soft foam earplugs with tapered design for comfortable fit. NRR 32dB noise reduction.",
    image: "/images/howard-leight-earplugs.jpg",
    brand: "Howard Leight",
    category: "Hearing Protection",
    countInStock: 200,
    rating: 4.4,
    numReviews: 89,
    features: ["NRR 32dB", "Soft Foam", "Tapered Design", "Comfortable Fit"],
    reviews: []
  },
  // Fall Protection
  {
    _id: "20",
    name: "Miller Titan Full Body Safety Harness",
    price: 89.99,
    description: "Full body safety harness with quick-connect buckles and padding. ANSI Z359.11 compliant.",
    image: "/images/miller-safety-harness.jpg",
    brand: "Miller",
    category: "Fall Protection",
    countInStock: 35,
    rating: 4.8,
    numReviews: 67,
    features: ["Full Body", "Quick-Connect", "Padded", "ANSI Compliant"],
    reviews: []
  },
  {
    _id: "21",
    name: "3M DBI-SALA Retractable Lifeline",
    price: 245.00,
    description: "Self-retracting lifeline with 20ft galvanized cable. Automatic locking system for fall arrest.",
    image: "/images/3m-retractable-lifeline.jpg",
    brand: "3M DBI-SALA",
    category: "Fall Protection",
    countInStock: 20,
    rating: 4.9,
    numReviews: 45,
    features: ["20ft Cable", "Automatic Locking", "Fall Arrest", "Self-Retracting"],
    reviews: []
  },
  // First Aid & Emergency
  {
    _id: "22",
    name: "Johnson & Johnson First Aid Kit - 100 Piece",
    price: 35.99,
    description: "Comprehensive first aid kit with bandages, antiseptic wipes, and emergency supplies for workplace injuries.",
    image: "/images/jj-first-aid-kit.jpg",
    brand: "Johnson & Johnson",
    category: "First Aid",
    countInStock: 60,
    rating: 4.5,
    numReviews: 123,
    features: ["100 Pieces", "Workplace Ready", "Antiseptic Included", "Portable Case"],
    reviews: []
  },
  {
    _id: "23",
    name: "Honeywell Eyewash Station - Portable",
    price: 125.50,
    description: "Portable eyewash station with 16-gallon capacity. Gravity-fed system for emergency eye irrigation.",
    image: "/images/honeywell-eyewash.jpg",
    brand: "Honeywell",
    category: "First Aid",
    countInStock: 12,
    rating: 4.7,
    numReviews: 28,
    features: ["16-Gallon Capacity", "Gravity-Fed", "Portable", "Emergency Ready"],
    reviews: []
  },
  // Laboratory Equipment
  {
    _id: "24",
    name: "Kimberly-Clark KleenGuard Lab Coats (Pack of 10)",
    price: 42.99,
    description: "Disposable lab coats with snap front closure and elastic wrists. Fluid-resistant material.",
    image: "/images/kleenguard-lab-coats.jpg",
    brand: "Kimberly-Clark",
    category: "Laboratory Equipment",
    countInStock: 80,
    rating: 4.3,
    numReviews: 95,
    features: ["Disposable", "Snap Front", "Elastic Wrists", "Fluid-Resistant"],
    reviews: []
  },
  {
    _id: "25",
    name: "VWR Nitrile Examination Gloves - Powder Free (Box of 100)",
    price: 38.75,
    description: "Medical-grade nitrile gloves with textured fingertips. Ambidextrous design for laboratory use.",
    image: "/images/vwr-nitrile-gloves.jpg",
    brand: "VWR",
    category: "Laboratory Equipment",
    countInStock: 120,
    rating: 4.6,
    numReviews: 187,
    features: ["Medical Grade", "Powder-Free", "Textured", "Ambidextrous"],
    reviews: []
  }
];

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'GET') {
      const { id } = req.query;
      
      const product = ppeProducts.find(p => p._id === id);
      if (product) {
        res.json(product);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } else {
      res.status(405).json({ message: 'Method not allowed' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
