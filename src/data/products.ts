import type { Product } from '../types/ecommerce';

export const products: Product[] = [
  {
    id: 'prod-01',
    name: 'Aura SoundPro Wireless Noise-Canceling Headphones',
    slug: 'aura-soundpro-wireless-headphones',
    category: 'Electronics & Tech',
    categorySlug: 'electronics-tech',
    description: 'Experience deep immersive sound with active noise cancellation, custom 40mm beryllium drivers, 45-hour battery life, and ultra-soft memory foam ear cushions.',
    shortDescription: 'Active noise-canceling wireless headphones with 45-hour battery life and spatial audio.',
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    rating: 4.9,
    reviewCount: 328,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 24,
    tags: ['wireless', 'audio', 'headphones', 'noise-canceling', 'bluetooth'],
    featured: true,
    bestSeller: true,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Bluetooth Version': '5.3',
      'Battery Life': 'Up to 45 hours',
      'Driver Size': '40mm Beryllium',
      'Weight': '250g',
      'Charging Time': '1.5 hours (Fast charge 10m = 4h)'
    },
    reviews: [
      {
        id: 'rev-1',
        author: 'Marcus Vance',
        rating: 5,
        date: '2026-08-10',
        comment: 'The noise cancellation is on par with $300+ headphones! Extremely comfortable for long study sessions.',
        verified: true
      },
      {
        id: 'rev-2',
        author: 'Sophia Chen',
        rating: 5,
        date: '2026-08-02',
        comment: 'Sleek design, amazing bass clarity, fast delivery in 2 days. Highly recommended!',
        verified: true
      }
    ]
  },
  {
    id: 'prod-02',
    name: 'Minimalist Minimal Chronograph Men Watch',
    slug: 'minimalist-chronograph-men-watch',
    category: 'Fashion & Accessories',
    categorySlug: 'fashion-accessories',
    description: 'Crafted with surgical-grade 316L stainless steel, sapphire crystal glass, and Japanese quartz movement. Water-resistant up to 50 meters.',
    shortDescription: 'Sleek stainless steel timepiece with genuine Italian leather strap.',
    price: 89.99,
    originalPrice: 129.99,
    discount: 30,
    rating: 4.8,
    reviewCount: 215,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 18,
    tags: ['watch', 'fashion', 'accessories', 'luxury', 'timepiece'],
    featured: true,
    bestSeller: true,
    trending: false,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Case Diameter': '40mm',
      'Strap Material': 'Italian Full-Grain Leather',
      'Glass': 'Scratch-resistant Sapphire',
      'Water Resistance': '5 ATM / 50 meters'
    }
  },
  {
    id: 'prod-03',
    name: 'Luminary Ambient Sunset Mood Lamp',
    slug: 'luminary-ambient-sunset-mood-lamp',
    category: 'Home & Living',
    categorySlug: 'home-living',
    description: 'Transform your bedroom or studio with 16 color hues, warm golden hour warmth, remote control, app integration, and 180-degree rotation.',
    shortDescription: 'RGB smart sunset projection lamp with remote & mobile app sync.',
    price: 34.99,
    originalPrice: 49.99,
    discount: 30,
    rating: 4.7,
    reviewCount: 184,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 45,
    tags: ['lighting', 'home decor', 'sunset lamp', 'aesthetic', 'ambient'],
    featured: true,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Power Source': 'USB Powered (5V)',
      'Colors': '16 RGB presets',
      'Material': 'Aluminum alloy head + iron base',
      'Rotation': '180 Degrees flexible lens'
    }
  },
  {
    id: 'prod-04',
    name: 'BaristaTouch Espresso & Cold Brew Maker',
    slug: 'baristatouch-espresso-cold-brew-maker',
    category: 'Kitchen & Dining',
    categorySlug: 'kitchen-dining',
    description: '19-bar Italian pump pressure, PID temperature control, integrated micro-foam milk frother, and rapid cold brew extraction in 3 minutes.',
    shortDescription: 'Professional 19-bar home espresso machine with steam wand & rapid cold brew.',
    price: 219.99,
    originalPrice: 279.99,
    discount: 21,
    rating: 4.9,
    reviewCount: 412,
    images: [
      'https://images.unsplash.com/photo-1517668808822-9eaa03afd497?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 12,
    tags: ['coffee', 'espresso', 'kitchen', 'appliances', 'barista'],
    featured: true,
    bestSeller: true,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Pump Pressure': '19 Bar',
      'Water Tank Capacity': '1.8 Liters',
      'Heating System': 'Thermo-block rapid heat up (25 sec)',
      'Milk Frother': 'Commercial style 360-degree steam wand'
    }
  },
  {
    id: 'prod-05',
    name: 'GlowHydra Vitamin C Facial Serum & Roller Set',
    slug: 'glowhydra-vitamin-c-facial-serum-roller',
    category: 'Beauty & Personal Care',
    categorySlug: 'beauty-care',
    description: 'Dermatologist tested formula with 20% L-Ascorbic Acid, Hyaluronic Acid, and Vitamin E. Includes authentic Rose Quartz facial roller.',
    shortDescription: 'Brightening facial serum with pure Vitamin C and Rose Quartz roller.',
    price: 29.99,
    originalPrice: 42.00,
    discount: 28,
    rating: 4.8,
    reviewCount: 167,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 30,
    tags: ['skincare', 'serum', 'beauty', 'vitamin-c', 'glow'],
    featured: false,
    bestSeller: true,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Volume': '50ml / 1.7 fl oz',
      'Key Ingredients': '20% Vitamin C, Ferulic Acid, Hyaluronic Acid',
      'Skin Type': 'All skin types (Non-comedogenic)'
    }
  },
  {
    id: 'prod-06',
    name: 'HydroPulse Smart Hydration Stainless Steel Bottle',
    slug: 'hydropulse-smart-hydration-bottle',
    category: 'Sports & Fitness',
    categorySlug: 'sports-fitness',
    description: 'Built-in UV-C water purification lid, digital OLED temperature display, and hourly LED hydration reminder ring. Keeps drinks cold for 24h or hot for 12h.',
    shortDescription: 'Smart UV purifying water bottle with OLED touch screen lid.',
    price: 44.99,
    originalPrice: 59.99,
    discount: 25,
    rating: 4.6,
    reviewCount: 94,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 22,
    tags: ['fitness', 'water bottle', 'smart', 'hydration', 'sports'],
    featured: false,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: true,
    specifications: {
      'Capacity': '650 ml / 22 oz',
      'Insulation': 'Double-wall Vacuum Stainless Steel',
      'Battery': 'Rechargeable USB-C (lasts 30 days)'
    }
  },
  {
    id: 'prod-07',
    name: 'Velox Dynamic Smart Watch & Fitness Tracker',
    slug: 'velox-dynamic-smart-watch',
    category: 'Electronics & Tech',
    categorySlug: 'electronics-tech',
    description: '1.43" AMOLED HD screen, continuous Heart Rate, SpO2 monitoring, 100+ sport tracking modes, IP68 water resistance, and 12-day battery power.',
    shortDescription: 'AMOLED Smartwatch with heart rate monitor, GPS sync, and 12-day battery.',
    price: 79.99,
    originalPrice: 119.99,
    discount: 33,
    rating: 4.7,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 15,
    tags: ['smartwatch', 'tech', 'fitness', 'wearable', 'health'],
    featured: true,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: true,
    specifications: {
      'Display': '1.43" AMOLED 466x466',
      'Sensors': 'Optical Heart Rate, Blood Oxygen, 3-Axis Accelerometer',
      'Waterproof Rating': 'IP68 Swim-proof'
    }
  },
  {
    id: 'prod-08',
    name: 'Artisan Crafted Full Grain Leather Messenger Bag',
    slug: 'artisan-crafted-leather-messenger-bag',
    category: 'Fashion & Accessories',
    categorySlug: 'fashion-accessories',
    description: 'Handstitched from premium full-grain saddle leather. Padded compartment fits up to 16" laptops with antique brass hardware and adjustable shoulder strap.',
    shortDescription: 'Handcrafted full-grain leather bag with padded 16" laptop sleeve.',
    price: 159.99,
    originalPrice: 220.00,
    discount: 27,
    rating: 4.9,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 10,
    tags: ['leather', 'bag', 'fashion', 'laptop bag', 'artisan'],
    featured: true,
    bestSeller: true,
    trending: false,
    newArrival: false,
    flashSale: false,
    specifications: {
      'Material': '100% Full Grain Leather',
      'Dimensions': '16.5" x 11.5" x 4.2"',
      'Laptop Slot': 'Fits up to 16" MacBook Pro / PC'
    }
  },
  {
    id: 'prod-09',
    name: 'ChefPrecision Digital Kitchen Scale & Timer',
    slug: 'chefprecision-digital-kitchen-scale-timer',
    category: 'Kitchen & Dining',
    categorySlug: 'kitchen-dining',
    description: 'High precision sensors accurate to 0.1g up to 3kg. Backlit LCD display, silicone heat mat, tare function, and integrated brewing timer.',
    shortDescription: 'Ultra-precise 0.1g kitchen scale with built-in coffee timer.',
    price: 24.99,
    originalPrice: 34.99,
    discount: 28,
    rating: 4.8,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1590794056226-77ef3a6c4743?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 50,
    tags: ['kitchen', 'scale', 'coffee', 'baking', 'gadgets'],
    featured: false,
    bestSeller: true,
    trending: false,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Precision': '0.1g',
      'Max Weight': '3000g / 6.6 lbs',
      'Units': 'g, oz, ml',
      'Power': 'Type-C USB rechargeable'
    }
  },
  {
    id: 'prod-10',
    name: 'ZenDiffuser Ultrasonic Essential Oil Diffuser',
    slug: 'zendiffuser-ultrasonic-essential-oil-diffuser',
    category: 'Home & Living',
    categorySlug: 'home-living',
    description: 'Real ceramic housing, whisper-quiet ultrasonic atomization, 7 ambient mood lights, auto shut-off safety, and 500ml water capacity.',
    shortDescription: '500ml ceramic essential oil aromatherapy diffuser with LED light.',
    price: 39.99,
    originalPrice: 54.99,
    discount: 27,
    rating: 4.7,
    reviewCount: 203,
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 28,
    tags: ['aromatherapy', 'diffuser', 'home', 'wellness', 'relaxation'],
    featured: false,
    bestSeller: false,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Capacity': '500 ml',
      'Coverage': 'Up to 350 sq ft',
      'Timer': '1h / 3h / 6h / Continuous'
    }
  },
  {
    id: 'prod-11',
    name: 'SonicClean Ultra Electric Toothbrush with UV Sanitizer',
    slug: 'sonicclean-ultra-electric-toothbrush',
    category: 'Beauty & Personal Care',
    categorySlug: 'beauty-care',
    description: '48,000 vibrations per minute, 5 customized cleaning modes, travel charging case with built-in UV toothbrush head sanitizer.',
    shortDescription: 'Sonic electric toothbrush with 5 modes & UV travel sanitizer case.',
    price: 69.99,
    originalPrice: 99.99,
    discount: 30,
    rating: 4.8,
    reviewCount: 276,
    images: [
      'https://images.unsplash.com/photo-1559671982-8ab9d458c6e3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 19,
    tags: ['oral care', 'toothbrush', 'sonic', 'health', 'beauty'],
    featured: true,
    bestSeller: true,
    trending: false,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Frequency': '48,000 VPM',
      'Modes': 'Clean, White, Polish, Massage, Sensitive',
      'Battery Life': 'Up to 60 days per charge'
    }
  },
  {
    id: 'prod-12',
    name: 'FlexiGrip Heavy Duty Resistance Bands Set',
    slug: 'flexigrip-resistance-bands-set',
    category: 'Sports & Fitness',
    categorySlug: 'sports-fitness',
    description: '100% natural Malaysian latex bands with 5 resistance levels (10lbs to 50lbs total 150lbs stackable), padded handles, door anchor, and carrying pouch.',
    shortDescription: 'Complete 11-piece workout resistance band set with handles & door anchor.',
    price: 29.99,
    originalPrice: 45.99,
    discount: 34,
    rating: 4.6,
    reviewCount: 118,
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 35,
    tags: ['fitness', 'workout', 'resistance bands', 'home gym', 'sports'],
    featured: false,
    bestSeller: false,
    trending: false,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Material': '100% Natural Latex',
      'Resistance Range': '10 to 150 lbs total stackable',
      'Includes': '5 Bands, 2 Handles, 2 Ankle Straps, 1 Door Anchor, Travel Bag'
    }
  },
  {
    id: 'prod-13',
    name: 'CrystalGlow Luxury LED Vanity Mirror',
    slug: 'crystalglow-luxury-led-vanity-mirror',
    category: 'Beauty & Personal Care',
    categorySlug: 'beauty-care',
    description: 'Dimmable tri-fold makeup mirror with 3 light temperatures (Cool, Warm, Natural daylight), 1X/2X/3X magnification, and 360-degree swivel.',
    shortDescription: 'Tri-fold LED makeup mirror with 3 color light modes & 3X magnification.',
    price: 38.99,
    originalPrice: 52.00,
    discount: 25,
    rating: 4.7,
    reviewCount: 153,
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 14,
    tags: ['mirror', 'beauty', 'vanity', 'makeup', 'lighting'],
    featured: false,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: true,
    specifications: {
      'LED Lights': '72 High CRI Beads',
      'Magnification': '1X, 2X, 3X, 10X spot mirror',
      'Power': 'AA Batteries or USB Cable'
    }
  },
  {
    id: 'prod-14',
    name: 'ThermoFlask Smart Temperature Vacuum Mug',
    slug: 'thermoflask-smart-temperature-vacuum-mug',
    category: 'Gifts & Gadgets',
    categorySlug: 'gifts-gadgets',
    description: 'Leakproof travel mug with real-time temperature display touch screen, copper-lined insulation, and ceramic internal coating for true coffee flavor.',
    shortDescription: 'Smart coffee mug with real-time lid temperature display & leakproof seal.',
    price: 32.99,
    originalPrice: 45.00,
    discount: 26,
    rating: 4.8,
    reviewCount: 221,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 40,
    tags: ['mug', 'gift', 'gadget', 'coffee', 'thermos'],
    featured: true,
    bestSeller: true,
    trending: true,
    newArrival: false,
    flashSale: false,
    specifications: {
      'Capacity': '450 ml',
      'Insulation': '8-layer vacuum thermal seal',
      'Coating': 'Food-grade ceramic interior'
    }
  },
  {
    id: 'prod-15',
    name: 'AeroGlide Ultra-Light Bluetooth Mechanical Keyboard',
    slug: 'aeroglide-ultra-light-mechanical-keyboard',
    category: 'Electronics & Tech',
    categorySlug: 'electronics-tech',
    description: '75% compact wireless keyboard with hot-swappable tactile switches, RGB per-key backlighting, aluminum top plate, and multi-device bluetooth connectivity.',
    shortDescription: 'Wireless 75% hot-swappable mechanical keyboard with RGB backlighting.',
    price: 109.99,
    originalPrice: 149.99,
    discount: 26,
    rating: 4.9,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 16,
    tags: ['keyboard', 'mechanical', 'tech', 'setup', 'gaming'],
    featured: true,
    bestSeller: true,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Layout': '75% (84 Keys)',
      'Connectivity': 'Bluetooth 5.1 / 2.4GHz / USB-C wired',
      'Battery': '4000mAh (Up to 200 hours without RGB)'
    }
  },
  {
    id: 'prod-16',
    name: 'PureAir HEPA True Quiet Room Air Purifier',
    slug: 'pureair-hepa-true-quiet-air-purifier',
    category: 'Trending & Smart Home',
    categorySlug: 'trending-smarthome',
    description: '3-stage filtration system with H13 True HEPA filter capturing 99.97% of airborne particles. Quiet 22dB sleep mode and air quality sensor.',
    shortDescription: 'H13 True HEPA air purifier with real-time air quality sensor & silent sleep mode.',
    price: 119.99,
    originalPrice: 169.99,
    discount: 29,
    rating: 4.8,
    reviewCount: 189,
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 11,
    tags: ['air purifier', 'home', 'hepa', 'health', 'smart home'],
    featured: true,
    bestSeller: false,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'CADR Rate': '220 m³/h',
      'Noise Level': '22dB - 50dB',
      'Filter Life': '6-8 Months'
    }
  },
  {
    id: 'prod-17',
    name: 'Nordic Ceramic Minimalist Vase Set',
    slug: 'nordic-ceramic-minimalist-vase-set',
    category: 'Home & Living',
    categorySlug: 'home-living',
    description: 'Handcrafted matte white donut and arch ceramic vases. Ideal for pampas grass, dried botanicals, or modern bookshelf accents.',
    shortDescription: 'Set of 2 handcrafted matte ceramic geometric vases.',
    price: 36.99,
    originalPrice: 48.00,
    discount: 22,
    rating: 4.9,
    reviewCount: 77,
    images: [
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 25,
    tags: ['decor', 'nordic', 'ceramic', 'vase', 'home decor'],
    featured: false,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Material': 'Unglazed Matte Porcelain Ceramic',
      'Dimensions': 'Vase A: 8.5" x 7", Vase B: 6" x 5.5"',
      'Finish': 'Textured Chalk White'
    }
  },
  {
    id: 'prod-18',
    name: 'ProCook Non-Stick Diamond Nonstick Frying Pan',
    slug: 'procook-non-stick-diamond-frying-pan',
    category: 'Kitchen & Dining',
    categorySlug: 'kitchen-dining',
    description: 'PFOA-free diamond-reinforced nonstick coating, heavy-gauge forged aluminum body, and stay-cool ergonomic stainless steel handle.',
    shortDescription: '10-inch diamond nonstick skillet for oil-free cooking.',
    price: 49.99,
    originalPrice: 69.99,
    discount: 28,
    rating: 4.8,
    reviewCount: 195,
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 20,
    tags: ['cookware', 'kitchen', 'pan', 'nonstick', 'chef'],
    featured: false,
    bestSeller: true,
    trending: false,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Size': '10 Inch / 26cm',
      'Oven Safe': 'Up to 500°F (260°C)',
      'Induction Ready': 'Yes (All stovetops)'
    }
  },
  {
    id: 'prod-19',
    name: 'UrbanPolar Polarized Retro Sunglasses',
    slug: 'urbanpolar-polarized-retro-sunglasses',
    category: 'Fashion & Accessories',
    categorySlug: 'fashion-accessories',
    description: 'UV400 protection TAC polarized lenses, ultra-light hand-polished acetate frame, anti-glare coating, and protective leather case.',
    shortDescription: 'Classic polarized UV400 square frame sunglasses with leather case.',
    price: 35.99,
    originalPrice: 49.99,
    discount: 28,
    rating: 4.7,
    reviewCount: 139,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 33,
    tags: ['sunglasses', 'eyewear', 'fashion', 'accessories', 'polarized'],
    featured: false,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Lens Technology': 'TAC 7-layer Polarized Filter',
      'Protection': '100% UV400 Protection',
      'Frame Material': 'Italian Cellulose Acetate'
    }
  },
  {
    id: 'prod-20',
    name: 'ThermaRelief Deep Tissue Muscle Massage Gun',
    slug: 'thermarelief-deep-tissue-massage-gun',
    category: 'Sports & Fitness',
    categorySlug: 'sports-fitness',
    description: 'High-torque brushless motor delivering 3200 RPM, 6 interchangeable massage heads, 30 speed levels, and whisper quiet operation (<40dB).',
    shortDescription: '30-speed deep muscle percussion massager with 6 attachment heads.',
    price: 64.99,
    originalPrice: 99.99,
    discount: 35,
    rating: 4.9,
    reviewCount: 384,
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 17,
    tags: ['massage gun', 'recovery', 'fitness', 'sports', 'health'],
    featured: true,
    bestSeller: true,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Motor': '25W Brushless Motor',
      'Speeds': '30 Adjustable Levels (1200 - 3200 RPM)',
      'Battery': '2600mAh (6 hours continuous runtime)'
    }
  },
  {
    id: 'prod-21',
    name: 'Magnetic MagSafe Wireless Power Bank 10000mAh',
    slug: 'magsafe-wireless-power-bank-10000mah',
    category: 'Gifts & Gadgets',
    categorySlug: 'gifts-gadgets',
    description: 'Strong magnetic alignment, 15W fast wireless charging + 20W PD Type-C fast charging. Built-in kickstand for hands-free video watching.',
    shortDescription: '10,000mAh magnetic power bank with foldable kickstand.',
    price: 42.99,
    originalPrice: 59.99,
    discount: 28,
    rating: 4.7,
    reviewCount: 162,
    images: [
      'https://images.unsplash.com/photo-1609592424109-dd9892f1b177?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 26,
    tags: ['power bank', 'magsafe', 'gadget', 'tech', 'wireless charger'],
    featured: false,
    bestSeller: true,
    trending: true,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Capacity': '10,000 mAh',
      'Wireless Output': '15W / 10W / 7.5W',
      'PD Output': '20W Fast Charge Type-C'
    }
  },
  {
    id: 'prod-22',
    name: 'Smart Lock Fingerprint & Keyless Entry Deadbolt',
    slug: 'smart-lock-fingerprint-keyless-entry',
    category: 'Trending & Smart Home',
    categorySlug: 'trending-smarthome',
    description: '0.3s fast biometric fingerprint reader, anti-peep keypad, Bluetooth app unlock, emergency USB power backup, and auto-locking feature.',
    shortDescription: '5-in-1 keyless biometric fingerprint smart deadbolt lock.',
    price: 129.99,
    originalPrice: 179.99,
    discount: 28,
    rating: 4.8,
    reviewCount: 148,
    images: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 9,
    tags: ['smart lock', 'home security', 'fingerprint', 'smart home', 'tech'],
    featured: true,
    bestSeller: false,
    trending: true,
    newArrival: false,
    flashSale: true,
    specifications: {
      'Unlock Methods': 'Fingerprint, PIN, App, IC Card, Physical Key',
      'Fingerprint Capacity': '100 Fingerprints',
      'Battery': '4x AA Alkaline (lasts 1 year)'
    }
  },
  {
    id: 'prod-23',
    name: 'Elegance Handcrafted Leather Wallet & Keychain Combo',
    slug: 'handcrafted-leather-wallet-keychain-combo',
    category: 'Gifts & Gadgets',
    categorySlug: 'gifts-gadgets',
    description: 'RFID blocking bifold leather wallet with quick card ejector mechanism and matching braided leather key ring. Packaged in a premium gift box.',
    shortDescription: 'RFID blocking leather wallet and keychain gift set.',
    price: 34.99,
    originalPrice: 49.99,
    discount: 30,
    rating: 4.9,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 31,
    tags: ['wallet', 'gift set', 'leather', 'accessories', 'rfid'],
    featured: false,
    bestSeller: true,
    trending: false,
    newArrival: true,
    flashSale: false,
    specifications: {
      'Material': 'Top-grain Crazy Horse Leather',
      'Card Slots': 'Holds up to 10 cards + Cash clip',
      'Protection': '13.56 MHz RFID Shielding'
    }
  },
  {
    id: 'prod-24',
    name: 'AromaFresh Cold Press Slow Masticating Juicer',
    slug: 'aromafresh-cold-press-slow-juicer',
    category: 'Kitchen & Dining',
    categorySlug: 'kitchen-dining',
    description: 'Low-speed 80 RPM cold press extraction preserves up to 95% nutrients. Extra wide 3-inch feed chute for whole fruits and easy dishwasher-safe cleaning.',
    shortDescription: 'Quiet 80 RPM masticating cold press juicer with wide chute.',
    price: 139.99,
    originalPrice: 189.99,
    discount: 26,
    rating: 4.8,
    reviewCount: 175,
    images: [
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 14,
    tags: ['juicer', 'cold press', 'kitchen', 'appliances', 'healthy'],
    featured: true,
    bestSeller: false,
    trending: true,
    newArrival: true,
    flashSale: true,
    specifications: {
      'Speed': '80 RPM Low-Speed Masticating',
      'Chute Diameter': '3.2 Inch Wide Feed',
      'Noise': '< 60dB Quiet Operation'
    }
  }
];
