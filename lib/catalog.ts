export interface Product {
  id: string;
  name: string;
  category: "bicycles" | "hardware" | "grocery";
  subCategory: string;
  price: number;
  mrp: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  flashSale?: boolean;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  deliveryTime: string; // e.g. "10 mins", "Same Day", "1-2 Days"
  specifications: Record<string, string | number | string[]>;
  features: string[];
  reviews: Array<{
    user: string;
    rating: number;
    comment: string;
    date: string;
  }>;
}

export const CATEGORIES = [
  { id: "bicycles", name: "Premium Bicycles", desc: "Luxury sports, city & electric cycles", icon: "Bike" },
  { id: "hardware", name: "Pro Hardware & Tools", desc: "Industrial tools, electrical & plumbing essentials", icon: "Hammer" },
  { id: "grocery", name: "Express Supermarket", desc: "Daily essentials, fresh produce & household staples", icon: "ShoppingBag" },
];

export const BICYCLE_SUBCATEGORIES = [
  "Mountain Bikes", "MTB Cycles", "Road Bikes", "City Bikes", "Electric Cycles", 
  "Gear Cycles", "Ladies Cycles", "Kids Cycles", "Cycle Spare Parts", "Accessories"
];

export const HARDWARE_SUBCATEGORIES = [
  "Power Tools", "Hand Tools", "Plumbing Items", "Electrical Items", "Paint & Accessories", 
  "Construction Materials", "Nuts & Bolts", "Safety Equipment"
];

export const GROCERY_SUBCATEGORIES = [
  "Staples & Grains", "Oils & Spices", "Snacks & Beverages", "Dairy & Bread", 
  "Fresh Fruits & Vegetables", "Dry Fruits", "Household Cleaning"
];

export const INITIAL_PRODUCTS: Product[] = [
  // ================= BICYCLES =================
  {
    id: "bike-apex-e1",
    name: "Apex Ultra carbon-frame Electric Cycle",
    category: "bicycles",
    subCategory: "Electric Cycles",
    price: 89999,
    mrp: 120000,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://picsum.photos/seed/apex_e1/800/600",
    description: "Experience the future of urban commuting and trail-riding with the Apex Ultra. Built with an aerospace-grade ultra-lightweight carbon fiber frame, seamless integrated 250W brushless motor, and a high-capacity smart battery delivering up to 100km of pedal-assisted riding on a single charge.",
    isTrending: true,
    isBestSeller: true,
    stockStatus: "in_stock",
    deliveryTime: "1-2 Days",
    features: [
      "Carbon Fiber Monocoque frame for ultimate lightness and structural strength",
      "Dynamic Pedal Assist System with 5 digital ride modes & LCD color dashboard",
      "Hydraulic Shimano dual-disc brakes for pin-point stopping safety in all weather",
      "Integrated front and rear smart safety LED headlights and laser guidelines"
    ],
    specifications: {
      "Frame Size": "Medium (17.5\") & Large (19\")",
      "Wheel Size": "29 inches",
      "Gear Count": "9-Speed Shimano Altus",
      "Brake Type": "Shimano Hydraulic Disc",
      "Suspension": "Front RockShox Air Suspension (100mm travel)",
      "Weight": "16.8 kg (including battery)",
      "Suitable Height": "165cm - 190cm",
      "Age Recommendation": "15+ Years",
      "Assembly Information": "95% Assembled. Toolkit and instructions manual included.",
      "Service Availability": "Free 1st-year service at any Singh Certified Hub",
      "Warranty": "2 Years on Motor & Battery, Lifetime on Frame"
    },
    reviews: [
      { user: "Rajesh K.", rating: 5, comment: "Absolutely incredible! The pedal assist is so smooth, it feels like having super-legs on steep climbs. Worth every rupee.", date: "2026-06-15" },
      { user: "Sneha Sharma", rating: 5, comment: "Premium build, very lightweight, and look is purely futuristic. Delivery was quick and came perfectly packaged.", date: "2026-07-01" }
    ]
  },
  {
    id: "bike-trailblazer",
    name: "TrailBlazer 29T Pro Mountain Gear Cycle",
    category: "bicycles",
    subCategory: "Mountain Bikes",
    price: 32499,
    mrp: 45000,
    rating: 4.8,
    reviewsCount: 210,
    image: "https://picsum.photos/seed/trailblazer/800/600",
    description: "The ultimate off-road conqueror. Engineered with double-walled aluminum alloy rims, microshift 21-speed gears, locking front suspension, and aggressive multi-terrain tires. Designed to maintain high speeds over rugged rocks, loose soil, and muddy mountain paths.",
    isTrending: true,
    stockStatus: "in_stock",
    deliveryTime: "Same Day",
    features: [
      "6061 Lightweight Aircraft Aluminum Alloy Frame",
      "21-speed Shimano Tourney gear system with trigger shifters",
      "Dual mechanical disc brakes with 160mm rotors",
      "Wide block-pattern terrain tires for maximum grip"
    ],
    specifications: {
      "Frame Size": "18.5 inches",
      "Wheel Size": "29 inches",
      "Gear Count": "21-Speed",
      "Brake Type": "Mechanical Disc",
      "Suspension": "Front suspension with mechanical lockout",
      "Weight": "14.5 kg",
      "Suitable Height": "170cm - 195cm",
      "Age Recommendation": "14+ Years",
      "Assembly Information": "85% Assembled. Home assembly service available in select PIN codes.",
      "Service Availability": "Singh Cycle door-step service available"
    },
    reviews: [
      { user: "Amit S.", rating: 5, comment: "Excellent build quality. Gears shift flawlessly. Perfect for weekend trail rides.", date: "2026-05-20" }
    ]
  },
  {
    id: "bike-citycruise",
    name: "CityCruise-7 Hybrid City Bicycle",
    category: "bicycles",
    subCategory: "City Bikes",
    price: 18999,
    mrp: 24000,
    rating: 4.7,
    reviewsCount: 89,
    image: "https://picsum.photos/seed/citycruise/800/600",
    description: "Elegant, ergonomic, and extremely agile. The CityCruise-7 is customized for daily fitness runs and office commutes. Featuring a low step-over frame, cruiser-style wide handlebars, integrated steel mudguards, and a rear sturdy cargo carrier.",
    isNewArrival: true,
    stockStatus: "in_stock",
    deliveryTime: "Same Day",
    features: [
      "Low standover frame for easy mount and dismount",
      "Plush comfort saddle with spring suspension",
      "7-speed Shimano TY300 rear derailleur",
      "Full-coverage chain guards and mudguards to keep clothes clean"
    ],
    specifications: {
      "Frame Size": "17 inches",
      "Wheel Size": "27.5 inches",
      "Gear Count": "7-Speed",
      "Brake Type": "Front & Rear V-Brakes",
      "Suspension": "Rigid Fork with Comfort Spring Seatpost",
      "Weight": "13.8 kg",
      "Suitable Height": "155cm - 180cm",
      "Age Recommendation": "12+ Years",
      "Assembly Information": "Easy assembly. Complete manual and tools included."
    },
    reviews: [
      { user: "Preeti Goyal", rating: 4, comment: "Very elegant and highly comfortable. Best purchase for my daily evening rides in the colony.", date: "2026-06-10" }
    ]
  },
  {
    id: "bike-kids-spark",
    name: "Spark-16 Kids Training Bicycle",
    category: "bicycles",
    subCategory: "Kids Cycles",
    price: 5499,
    mrp: 7500,
    rating: 4.6,
    reviewsCount: 45,
    image: "https://picsum.photos/seed/kidsspark/800/600",
    description: "The perfect companion for your child's first cycling adventures. Features an ultra-durable steel frame, high-impact training wheels, full chain guard protection, and calliper brakes that are scaled down for smaller hands.",
    stockStatus: "in_stock",
    deliveryTime: "Same Day",
    features: [
      "Heavy-duty training wheels with silent rubber tires",
      "Enclosed chain guard to avoid clothing catching or greasy fingers",
      "Aesthetic water bottle holder and cute front handlebar basket",
      "Stripe reflective decals for enhanced child safety"
    ],
    specifications: {
      "Frame Size": "10 inches",
      "Wheel Size": "16 inches",
      "Gear Count": "Single Speed",
      "Brake Type": "Caliper Brakes",
      "Suspension": "None (Rigid)",
      "Weight": "9.2 kg",
      "Suitable Height": "100cm - 125cm",
      "Age Recommendation": "4 - 7 Years",
      "Assembly Information": "90% assembled. Only handlebars and pedals need fixing."
    },
    reviews: [
      { user: "Vikram Rathore", rating: 5, comment: "My son absolutely loves it. The support training wheels are extremely sturdy.", date: "2026-07-10" }
    ]
  },
  {
    id: "bike-parts-lock",
    name: "Singh Heavy-Duty 5-Digit Combo Chain Lock",
    category: "bicycles",
    subCategory: "Accessories",
    price: 999,
    mrp: 1499,
    rating: 4.8,
    reviewsCount: 312,
    image: "https://picsum.photos/seed/chainlock/800/600",
    description: "Protect your premium ride with Singh Security. This heavy-duty hardened steel chain lock is wrapped in a protective weather-proof fabric sleeve to avoid paint scratches. Features a personalized 5-digit resettable combination lock with over 100,000 possibilities.",
    isBestSeller: true,
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "8mm thick cut-resistant hardened steel chain links",
      "Resettable 5-digit security system with easy dials",
      "Premium canvas sheath protects frames from scratching",
      "Compactly wraps around seat-post during travel"
    ],
    specifications: {
      "Material": "Hardened Alloy Steel & Heavy-Duty Canvas",
      "Brand": "Singh Security",
      "Length": "100 cm",
      "Weight": "720 g"
    },
    reviews: [
      { user: "Nikhil T.", rating: 5, comment: "Very heavy and feels impossible to cut. The resettable code is great, no key to lose!", date: "2026-05-18" }
    ]
  },

  // ================= HARDWARE =================
  {
    id: "hard-drill-20v",
    name: "Singh Brushless 20V Cordless Power Drill Kit",
    category: "hardware",
    subCategory: "Power Tools",
    price: 4899,
    mrp: 7500,
    rating: 4.9,
    reviewsCount: 340,
    image: "https://picsum.photos/seed/powerdrill/800/600",
    description: "A professional-grade powerhouse. Experience superior performance with our brushless motor technology, giving 50% more runtime and 20% more torque power. Features 25 torque position adjustments, a high-performance variable speed trigger, and an integrated LED work-light.",
    isTrending: true,
    isBestSeller: true,
    flashSale: true,
    stockStatus: "in_stock",
    deliveryTime: "Same Day",
    features: [
      "Brushless motor technology runs cooler and delivers up to 60Nm torque",
      "Includes two 2.0Ah lithium-ion battery packs and a 1-hour fast charger",
      "Comprehensive 32-piece drill and screwdriver driver bit set included",
      "Rugged heavy-duty injection-molded carrying case"
    ],
    specifications: {
      "Material": "Carbon Reinforced Polymer & Stainless Steel",
      "Brand": "Singh Hardware Pro",
      "Voltage": "20V",
      "No Load Speed": "0-450 / 0-1750 RPM",
      "Chuck Size": "13mm (1/2\") Keyless Chuck",
      "Weight": "1.4 kg (with battery)",
      "Safety Instructions": "Wear safety goggles and gloves. Check wall layout using sensor before drilling.",
      "Warranty": "1 Year Brand Replacement Warranty"
    },
    reviews: [
      { user: "Gurmeet Singh", rating: 5, comment: "Excellent power drill. Drills through concrete like butter. The extra battery is extremely helpful for bulk site work.", date: "2026-06-11" }
    ]
  },
  {
    id: "hard-wrench-set",
    name: "Chrome Vanadium Steel 12-Piece Spanner Set",
    category: "hardware",
    subCategory: "Hand Tools",
    price: 1299,
    mrp: 1999,
    rating: 4.7,
    reviewsCount: 128,
    image: "https://picsum.photos/seed/spanners/800/600",
    description: "An essential set of industrial wrenches crafted from drop-forged high-strength Chrome Vanadium Steel. Features a corrosion-resistant satin-chrome finish, anti-slip 12-point box ends, and a heavy-duty wall-mountable roll-up pouch.",
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "Made of forged high-durability Chrome Vanadium (Cr-V) steel",
      "Sizes range from 6mm up to 22mm metrics",
      "Precision 15-degree offset ring ends provide tight clearance reach",
      "Meets and exceeds ANSI hardware durability standards"
    ],
    specifications: {
      "Material": "Chrome Vanadium Steel",
      "Brand": "Singh Handtools",
      "Finish": "Satin Chrome",
      "Sizes": "6, 8, 10, 11, 12, 13, 14, 15, 17, 19, 21, 22 mm",
      "Weight": "1.6 kg"
    },
    reviews: [
      { user: "Harish P.", rating: 5, comment: "Heavy-duty spanners. No slippage. The roll-up pouch is robust and keeps everything organized.", date: "2026-07-15" }
    ]
  },
  {
    id: "hard-plumb-seal",
    name: "Singh AquaShield Thread Seal Tape (Pack of 5)",
    category: "hardware",
    subCategory: "Plumbing Items",
    price: 149,
    mrp: 250,
    rating: 4.8,
    reviewsCount: 412,
    image: "https://picsum.photos/seed/teflontape/800/600",
    description: "The professional plumbing standard. High-density PTFE thread seal tape designed to provide a 100% leak-proof airtight seal on standard threaded pipes, water taps, shower heads, and brass fittings. Suitable for both hot and cold water pipelines.",
    isBestSeller: true,
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "Professional-grade high-density Teflon formulation",
      "Excellent resistance to high pressure, tearing, and chemical weathering",
      "Flexible, non-adhesive, and extremely easy to apply and wrap",
      "Width 12mm, Length 10 meters per roll"
    ],
    specifications: {
      "Material": "PTFE (Polytetrafluoroethylene)",
      "Brand": "Singh Plumbing Aqua",
      "Width": "12 mm",
      "Thickness": "0.075 mm",
      "Operating Temperature": "-190°C to +260°C"
    },
    reviews: [
      { user: "Mohammad R.", rating: 5, comment: "High quality tape, doesn't tear easily. Seals the shower pipe perfectly.", date: "2026-07-20" }
    ]
  },

  // ================= GROCERY =================
  {
    id: "groc-basmati",
    name: "Singh Gold Premium Extra Long Basmati Rice",
    category: "grocery",
    subCategory: "Staples & Grains",
    price: 110,
    mrp: 145,
    rating: 4.9,
    reviewsCount: 620,
    image: "https://picsum.photos/seed/basmatirice/800/600",
    description: "The king of aroma and taste. Singh Gold Basmati Rice is sourced directly from fertile Himalayan foothills. Aged naturally for over 2 years, the grains cook to double their size, fluffing beautifully without sticking. Ideal for luxury biryanis, pulaos, and daily meals.",
    isTrending: true,
    isBestSeller: true,
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "Naturally aged for 24 months for maximum aroma and non-sticky cooking",
      "Average cooked grain length exceeds 18mm",
      "100% sortex-cleaned pure long grain basmati rice",
      "Resealable air-safe premium packaging to lock in freshness"
    ],
    specifications: {
      "Weight/Quantity": "1 kg (Also available in 5kg, 10kg)",
      "Expiry Date": "24 Months from packaging date",
      "Nutritional Information": "Per 100g: Energy 350 kcal, Protein 8.5g, Carbohydrates 78g, Fat 0.5g",
      "Ingredients": "100% Premium Basmati Grains",
      "Storage Instructions": "Store in a cool, dry, and insect-proof airtight container.",
      "Manufacturer Details": "Singh Agro Industries, Punjab, India"
    },
    reviews: [
      { user: "Karan S.", rating: 5, comment: "Incredible fragrance! Each grain cooks up so long and separate. Best basmati rice available.", date: "2026-06-25" },
      { user: "Ananya Mishra", rating: 5, comment: "Highly premium quality. My family loves the flavor. Sells out fast so buy bulk!", date: "2026-07-08" }
    ]
  },
  {
    id: "groc-butter",
    name: "Singh Dairy Pure Country Salted Butter",
    category: "grocery",
    subCategory: "Dairy & Bread",
    price: 265,
    mrp: 295,
    rating: 4.9,
    reviewsCount: 512,
    image: "https://picsum.photos/seed/countrybutter/800/600",
    description: "Churned fresh daily from pure cream sourced from local Punjab grass-fed cows. Deliciously rich, creamy, and golden. Free from synthetic chemicals, artificial coloring, or preservatives. Perfect for toasted bread, paranthas, and gourmet baking.",
    isTrending: true,
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "100% Natural cow milk cream with optimal pinch of iodized salt",
      "Sourced daily from sustainable local rural co-operative dairies",
      "Rich golden texture packed with fat-soluble vitamins A, D, and E",
      "No artificial emulsifiers, colorants, or heavy trans-fats"
    ],
    specifications: {
      "Weight/Quantity": "500 g",
      "Expiry Date": "6 months from packaging (Keep refrigerated)",
      "Nutritional Information": "Per 100g: Fat 81g, Saturated Fat 51g, Energy 730 kcal, Sodium 800mg",
      "Storage Instructions": "Store refrigerated below 4°C. Defrost 10 mins before spreading."
    },
    reviews: [
      { user: "Balwinder Singh", rating: 5, comment: "This is real butter! Very rich and golden, just like homemade white butter. Delivered super chilled inside a cold pack.", date: "2026-07-22" }
    ]
  },
  {
    id: "groc-cashew",
    name: "Singh Organics Premium W240 Whole Cashews",
    category: "grocery",
    subCategory: "Dry Fruits",
    price: 449,
    mrp: 599,
    rating: 4.8,
    reviewsCount: 195,
    image: "https://picsum.photos/seed/cashews/800/600",
    description: "Premium large whole cashews of the premium W240 grade. Naturally crisp, creamy, and highly nutritious. Perfectly hand-sorted to guarantee uniform size, light ivory color, and zero blemishes. A perfect healthy snack loaded with plant protein, minerals, and healthy fats.",
    stockStatus: "in_stock",
    deliveryTime: "10 mins",
    features: [
      "Grade W240 (Whole Cashews) representing large, uniform size",
      "100% natural, unroasted, unsalted, and raw raw nuts",
      "Rich in iron, magnesium, zinc, and heart-healthy monounsaturated fats",
      "Packaged in nitrogen-flushed zipper pouches for long-term crunchiness"
    ],
    specifications: {
      "Weight/Quantity": "500 g",
      "Expiry Date": "9 Months from packaging date",
      "Nutritional Information": "Per 100g: Energy 582 kcal, Protein 18.2g, Fats 44g, Fiber 3.3g",
      "Storage Instructions": "Store in a cool, dry place. Re-seal zipper pouch to avoid moisture absorption."
    },
    reviews: [
      { user: "Rajesh V.", rating: 5, comment: "Crisp, sweet, and perfectly whole. Zero broken cashews in the entire packet. Top class!", date: "2026-07-14" }
    ]
  }
];
