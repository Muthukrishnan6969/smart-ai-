import { Category, Product, User, UserInterestProfile, PurchaseIntentData, AIInsight, Order } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Laptops & Computers',
    slug: 'laptops',
    description: 'High-performance laptops for coding, gaming, creators, and business.',
    icon: 'Laptop',
    productCount: 14,
  },
  {
    id: 'cat-2',
    name: 'Smartphones & Tablets',
    slug: 'smartphones',
    description: 'Flagship & budget smartphones with premium cameras and fast chipsets.',
    icon: 'Smartphone',
    productCount: 10,
  },
  {
    id: 'cat-3',
    name: 'Audio & Headphones',
    slug: 'audio',
    description: 'Noise-cancelling wireless headphones, earbuds, and studio monitors.',
    icon: 'Headphones',
    productCount: 12,
  },
  {
    id: 'cat-4',
    name: 'Monitors & Displays',
    slug: 'monitors',
    description: '4K IPS, Ultrawide, and high-refresh OLED gaming and productivity monitors.',
    icon: 'Monitor',
    productCount: 8,
  },
  {
    id: 'cat-5',
    name: 'Smart Wearables',
    slug: 'wearables',
    description: 'Smartwatches and fitness trackers with health & sleep monitoring.',
    icon: 'Watch',
    productCount: 6,
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'MacBook Pro 14" M3 Pro',
    brand: 'Apple',
    category: 'laptops',
    categoryId: 'cat-1',
    price: 1999,
    originalPrice: 2199,
    rating: 4.9,
    reviewCount: 412,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The ultimate powerhouse laptop featuring Apple M3 Pro 12-core CPU, 18-core GPU, Liquid Retina XDR 120Hz display, and 18-hour battery life. Perfect for software engineering, video editing, and ML tasks.',
    purpose: ['coding', 'video editing', 'machine learning', 'creators', 'productivity'],
    specs: {
      cpu: 'Apple M3 Pro (12-Core)',
      ram: '18GB Unified Memory',
      storage: '512GB NVMe SSD',
      display: '14.2" Liquid Retina XDR (3024x1964, 120Hz ProMotion)',
      battery: 'Up to 18 hours',
      weight: '1.61 kg',
      connectivity: 'Wi-Fi 6E, Bluetooth 5.3, 3x Thunderbolt 4, HDMI, SDXC'
    },
    features: ['Liquid Retina XDR Display', 'MagSafe 3 Fast Charge', 'Studio-quality 3-mic array', 'Touch ID'],
    tags: ['apple', 'm3', 'pro', 'laptop', 'developer', 'coding', 'premium'],
    matchScore: 98,
    matchExplanation: {
      primaryReason: 'Direct match for software engineering and heavy multitasking with M3 Pro chip.',
      matchFactors: ['18GB Unified RAM exceeds development minimum', '18h Battery life for portability', 'Exceptional Unix terminal ecosystem'],
      budgetFit: 'EXACT',
      purposeFit: 'Industry standard for developers & data scientists.'
    }
  },
  {
    id: 'prod-2',
    title: 'Dell XPS 15 (Intel Core i7-13700H / RTX 4060)',
    brand: 'Dell',
    category: 'laptops',
    categoryId: 'cat-1',
    price: 1699,
    originalPrice: 1899,
    rating: 4.7,
    reviewCount: 289,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Premium InfinityEdge 3.5K OLED touchscreen with 13th Gen Intel Core i7, NVIDIA GeForce RTX 4060, and sleek machined aluminum chassis.',
    purpose: ['coding', 'gaming', 'video editing', 'office work'],
    specs: {
      cpu: 'Intel Core i7-13700H (14 cores, 5.0 GHz)',
      ram: '32GB DDR5 4800MHz',
      storage: '1TB M.2 PCIe NVMe SSD',
      gpu: 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      display: '15.6" 3.5K (3456x2160) OLED Touch 400-nit',
      battery: '86Whr',
      weight: '1.92 kg'
    },
    features: ['3.5K OLED InfinityEdge Display', 'Quad-speaker design with Waves Nx', 'CNC Machined Aluminum'],
    tags: ['dell', 'xps', 'oled', 'rtx4060', 'windows', 'coding', 'gaming'],
    matchScore: 92,
    matchExplanation: {
      primaryReason: 'High RAM capacity (32GB) combined with dedicated RTX 4060 GPU handles both programming and graphics rendering.',
      matchFactors: ['Dedicated RTX 4060 GPU', '32GB fast DDR5 RAM', 'Stunning 3.5K OLED Display'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Ideal hybrid work & creative workstation.'
    }
  },
  {
    id: 'prod-3',
    title: 'Lenovo Legion Pro 5 Gen 8 (AMD Ryzen 7 7745HX / RTX 4070)',
    brand: 'Lenovo',
    category: 'laptops',
    categoryId: 'cat-1',
    price: 1399,
    originalPrice: 1599,
    rating: 4.8,
    reviewCount: 340,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'AI-tuned competitive gaming laptop featuring AMD Ryzen 7 7745HX, RTX 4070 8GB (140W TGP), and 16" WQXGA 240Hz PureSight Gaming display.',
    purpose: ['gaming', 'streaming', '3d modeling', 'coding'],
    specs: {
      cpu: 'AMD Ryzen 7 7745HX (8 cores, 16 threads)',
      ram: '16GB DDR5 5200MHz',
      storage: '1TB NVMe PCIe 4.0 SSD',
      gpu: 'NVIDIA GeForce RTX 4070 8GB (140W)',
      display: '16" WQXGA (2560x1600) IPS 240Hz 500 nits HDR400',
      battery: '80Whr with Super Rapid Charge Pro',
      weight: '2.5 kg'
    },
    features: ['Legion Coldfront 5.0 Cooling', 'Lenovo LA1 AI Chip', 'TrueStrike Keyboard with 4-zone RGB'],
    tags: ['lenovo', 'gaming', 'rtx4070', '240hz', 'ryzen', 'performance'],
    matchScore: 89,
    matchExplanation: {
      primaryReason: 'Best price-to-performance ratio for dedicated gaming and heavy compute workflows.',
      matchFactors: ['Full-power 140W RTX 4070 GPU', 'High-refresh 240Hz screen', 'Advanced vapor chamber cooling'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Optimized for high-FPS gaming and heavy compiler loads.'
    }
  },
  {
    id: 'prod-4',
    title: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
    brand: 'Sony',
    category: 'audio',
    categoryId: 'cat-3',
    price: 349,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 1240,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Industry-leading Active Noise Cancellation with two processors and 8 microphones. Hi-Res Audio wireless, crystal-clear hands-free calling, and 30-hour battery life with quick charge.',
    purpose: ['focus', 'music', 'travel', 'calls', 'office work'],
    specs: {
      battery: '30 Hours (ANC On) / 40 Hours (ANC Off)',
      connectivity: 'Bluetooth 5.2, LDAC, AAC, SBC, 3.5mm jack',
      weight: '250 grams',
      color: 'Black / Silver'
    },
    features: ['Auto NC Optimizer', 'Multipoint Connection (2 devices)', 'Speak-to-Chat', 'Integrated Processor V1'],
    tags: ['sony', 'anc', 'headphones', 'audio', 'wireless', 'focus'],
    matchScore: 95,
    matchExplanation: {
      primaryReason: 'Top-tier active noise cancellation for deep work focus and crystal-clear voice calls.',
      matchFactors: ['Industry benchmark ANC', '30-hour battery life', 'Dual device multipoint pairing'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Essential for focused coding and remote meetings.'
    }
  },
  {
    id: 'prod-5',
    title: 'Samsung Galaxy S24 Ultra 5G (AI Edition)',
    brand: 'Samsung',
    category: 'smartphones',
    categoryId: 'cat-2',
    price: 1199,
    originalPrice: 1299,
    rating: 4.9,
    reviewCount: 780,
    stock: 14,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Titanium frame flagship smartphone with built-in Galaxy AI, 200MP Quad Telephoto camera, Snapdragon 8 Gen 3 for Galaxy, and embedded S-Pen stylus.',
    purpose: ['photography', 'productivity', 'gaming', 'business'],
    specs: {
      cpu: 'Qualcomm Snapdragon 8 Gen 3 for Galaxy',
      ram: '12GB LPDDR5X',
      storage: '256GB / 512GB UFS 4.0',
      display: '6.8" Dynamic AMOLED 2X QHD+ 120Hz (2600 nits peak)',
      battery: '5000 mAh with 45W Fast Charging',
      weight: '232 grams'
    },
    features: ['Galaxy AI (Live Translate, Circle to Search)', '200MP Pro-grade Camera', 'Integrated S Pen', 'Titanium Shield'],
    tags: ['samsung', 'flagship', 'ai', 'camera', 'spen', '5g'],
    matchScore: 91,
    matchExplanation: {
      primaryReason: 'Flagship productivity device with on-device AI tools and best-in-class camera zoom.',
      matchFactors: ['Circle to search & AI live summary', 'Brightest outdoor display (2600 nits)', 'Built-in stylus for precision notes'],
      budgetFit: 'EXACT',
      purposeFit: 'Power-user phone for productivity & media creation.'
    }
  },
  {
    id: 'prod-6',
    title: 'LG UltraGear 27" QHD Nano IPS 180Hz Monitor',
    brand: 'LG',
    category: 'monitors',
    categoryId: 'cat-4',
    price: 329,
    originalPrice: 399,
    rating: 4.7,
    reviewCount: 512,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    description: '27-inch QHD (2560x1440) Nano IPS gaming monitor with 1ms GtG response time, 180Hz overclocked refresh rate, and NVIDIA G-SYNC & AMD FreeSync Premium support.',
    purpose: ['gaming', 'coding', 'productivity', 'design'],
    specs: {
      display: '27" QHD (2560 x 1440) Nano IPS',
      refreshRate: '180Hz (O/C)',
      responseTime: '1ms (GtG)',
      colorGamut: 'DCI-P3 98% (CIE1976)',
      connectivity: '2x HDMI 2.0, 1x DisplayPort 1.4, Headphone Out'
    },
    features: ['Nano IPS 1ms Display', 'VESA DisplayHDR 400', 'Ergonomic Stand (Tilt, Height, Pivot)'],
    tags: ['lg', 'monitor', 'qhd', '180hz', 'ips', 'gaming', 'desk-setup'],
    matchScore: 94,
    matchExplanation: {
      primaryReason: 'Sharp 1440p text crispness and smooth 180Hz motion ideal for dual-monitor workstation.',
      matchFactors: ['98% DCI-P3 color accuracy', 'Fluid 180Hz refresh rate', 'Pivot mode for vertical code viewing'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Superior ergonomics & color accuracy for long coding sessions.'
    }
  },
  {
    id: 'prod-7',
    title: 'Apple Watch Ultra 2 (GPS + Cellular, 49mm Titanium)',
    brand: 'Apple',
    category: 'wearables',
    categoryId: 'cat-5',
    price: 799,
    originalPrice: 799,
    rating: 4.9,
    reviewCount: 310,
    stock: 9,
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Rugged and capable 49mm aerospace-grade titanium smartwatch with S9 SiP chip, precision dual-frequency GPS, 3000-nit Always-On Retina display, and 36-hour normal battery life.',
    purpose: ['fitness', 'outdoors', 'health', 'travel'],
    specs: {
      display: '49mm Always-On Retina OLED (3000 nits)',
      battery: '36 hours normal / 72 hours low power mode',
      waterResistance: '100m water resistant / 40m recreational dive',
      connectivity: 'LTE and UMTS, Wi-Fi 4, Bluetooth 5.3, UWB 2nd Gen'
    },
    features: ['Customizable Action Button', 'Precision Dual-Frequency GPS', 'ECG & Blood Oxygen Sensors', '86dB Emergency Siren'],
    tags: ['apple', 'watch', 'ultra2', 'fitness', 'titanium', 'wearables'],
    matchScore: 88,
    matchExplanation: {
      primaryReason: 'Unmatched durability and health telemetry tracking for active users.',
      matchFactors: ['3000-nit display legible in bright sunlight', 'Multi-day battery longevity', 'Action button shortcuts'],
      budgetFit: 'EXACT',
      purposeFit: 'Rugged companion for fitness enthusiasts.'
    }
  },
  {
    id: 'prod-8',
    title: 'ASUS ROG Zephyrus G14 (AMD Ryzen 9 / RTX 4060 OLED)',
    brand: 'ASUS',
    category: 'laptops',
    categoryId: 'cat-1',
    price: 1599,
    originalPrice: 1799,
    rating: 4.8,
    reviewCount: 195,
    stock: 11,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-portable 14-inch 3K OLED 120Hz gaming and creator laptop with AMD Ryzen 9 8945HS with Ryzen AI, RTX 4060 graphics, and sleek all-aluminum CNC chassis.',
    purpose: ['coding', 'gaming', 'college', 'portability', 'ai development'],
    specs: {
      cpu: 'AMD Ryzen 9 8945HS with Ryzen AI (up to 39 TOPS)',
      ram: '16GB LPDDR5X 6400MHz',
      storage: '1TB PCIe 4.0 NVMe M.2 SSD',
      gpu: 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      display: '14" 3K (2880 x 1800) OLED 120Hz 0.2ms HDR True Black 500',
      weight: '1.50 kg'
    },
    features: ['Slash Lighting on lid', 'ROG Intelligent Cooling with Liquid Metal', '6-speaker audio system with Dolby Atmos'],
    tags: ['asus', 'rog', 'zephyrus', 'oled', 'lightweight', 'ryzen9', 'rtx4060'],
    matchScore: 96,
    matchExplanation: {
      primaryReason: 'Incredible blend of ultra-portability (1.5kg), OLED screen, and dedicated RTX power.',
      matchFactors: ['Ryzen AI engine for local LLMs', '14" 3K OLED gorgeous display', 'Lightweight compact build'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Perfect college & dev laptop that also plays AAA games.'
    }
  }
];

export const MOCK_USER: User = {
  id: 'usr-101',
  name: 'Alex Chen',
  email: 'alex.chen@example.com',
  role: 'user',
  createdAt: '2026-01-15T08:00:00Z',
};

export const MOCK_ADMIN_USER: User = {
  id: 'adm-001',
  name: 'Sarah Connor (Admin)',
  email: 'admin@smartreco.ai',
  role: 'admin',
  createdAt: '2025-11-01T10:00:00Z',
};

export const MOCK_USER_INTEREST: UserInterestProfile = {
  userId: 'usr-101',
  categoryAffinities: [
    { categoryId: 'cat-1', categoryName: 'Laptops & Computers', score: 88, interactionCount: 34 },
    { categoryId: 'cat-3', categoryName: 'Audio & Headphones', score: 65, interactionCount: 18 },
    { categoryId: 'cat-4', categoryName: 'Monitors & Displays', score: 52, interactionCount: 11 },
    { categoryId: 'cat-2', categoryName: 'Smartphones & Tablets', score: 30, interactionCount: 5 },
    { categoryId: 'cat-5', categoryName: 'Smart Wearables', score: 15, interactionCount: 2 },
  ],
  brandPreferences: [
    { brand: 'Apple', score: 90 },
    { brand: 'Sony', score: 75 },
    { brand: 'ASUS', score: 70 },
    { brand: 'Dell', score: 60 },
  ],
  preferredBudgetRange: { min: 400, max: 2000 },
  topPurposes: ['coding', 'focus', 'video editing', 'gaming'],
  lastUpdated: new Date().toISOString(),
};

export const MOCK_PURCHASE_INTENT: PurchaseIntentData = {
  userId: 'usr-101',
  intentScore: 0.84,
  intentLevel: 'HIGH',
  features: {
    searchCount: 14,
    viewCount: 26,
    avgDurationSecs: 78,
    wishlistCount: 4,
    cartCount: 2,
    purchaseCount: 3,
    repeatSearchCount: 6,
    categoryInteractions: 42,
  },
  calculatedAt: new Date().toISOString(),
};

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  {
    id: 'ins-1',
    title: 'Surge in Developer & High-RAM Laptop Inquiries',
    category: 'TREND',
    description: 'Natural language searches mentioning "32GB RAM", "coding", and "Docker" increased by 64% over the last 14 days.',
    metric: '+64% Search Volume',
    impact: 'HIGH',
    confidence: 0.94,
    suggestedAction: 'Increase inventory of 32GB MacBook Pro and Dell XPS configurations.',
  },
  {
    id: 'ins-2',
    title: 'Audio Bundle Conversion Opportunity',
    category: 'OPPORTUNITY',
    description: 'Users viewing laptops priced >$1,500 have a 48% cross-affinity score with Sony ANC headphones.',
    metric: '48% Cross-Affinity',
    impact: 'HIGH',
    confidence: 0.89,
    suggestedAction: 'Display "Complete your developer setup" bundle recommendation cards on laptop detail pages.',
  },
  {
    id: 'ins-3',
    title: 'Cart Abandonment Drop Among High-Intent Users',
    category: 'PERFORMANCE',
    description: 'Explainable match badges reduced checkout hesitation by 22% compared to standard catalog browsing.',
    metric: '-22% Cart Drop-off',
    impact: 'POSITIVE',
    confidence: 0.91,
    suggestedAction: 'Expand AI match factor bullets to search result cards.',
  },
  {
    id: 'ins-4',
    title: 'OLED Display Preference Rising in Monitor Category',
    category: 'BEHAVIOR',
    description: 'Queries specifically filtering for OLED panels converted 2.8x faster than standard IPS queries.',
    metric: '2.8x Conversion Rate',
    impact: 'MEDIUM',
    confidence: 0.87,
    suggestedAction: 'Highlight OLED and Mini-LED specifications prominently in product filters.',
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-8821',
    userId: 'usr-101',
    items: [
      {
        productId: 'prod-4',
        title: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
        price: 349,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
      }
    ],
    totalAmount: 349,
    status: 'DELIVERED',
    shippingAddress: {
      fullName: 'Alex Chen',
      address: '742 Evergreen Terrace',
      city: 'San Francisco',
      postalCode: '94107',
      country: 'United States'
    },
    createdAt: '2026-02-01T14:32:00Z'
  }
];
