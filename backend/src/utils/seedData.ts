import { Product } from '../models/Product';
import { Category } from '../models/Category';
import { User } from '../models/User';

export const SEED_CATEGORIES = [
  {
    name: 'Laptops',
    slug: 'laptops',
    description: 'High-performance laptops for coding, creative work, gaming, and productivity.',
    icon: 'Laptop',
    productCount: 12,
  },
  {
    name: 'Audio',
    slug: 'audio',
    description: 'Audiophile headphones, noise-canceling earbuds, and studio monitors.',
    icon: 'Headphones',
    productCount: 10,
  },
  {
    name: 'Monitors',
    slug: 'monitors',
    description: 'Color-accurate 4K displays, ultrawide productivity screens, and fast gaming monitors.',
    icon: 'Monitor',
    productCount: 8,
  },
  {
    name: 'Smartphones',
    slug: 'smartphones',
    description: 'Flagship smartphones with cutting-edge cameras, AI processors, and battery life.',
    icon: 'Smartphone',
    productCount: 8,
  },
  {
    name: 'Wearables',
    slug: 'wearables',
    description: 'Advanced smartwatches, fitness bands, and GPS multisport trackers.',
    icon: 'Watch',
    productCount: 6,
  },
];

export const SEED_PRODUCTS = [
  {
    title: 'MacBook Pro 16" M3 Max (36GB RAM, 1TB SSD)',
    brand: 'Apple',
    category: 'Laptops',
    price: 3499,
    originalPrice: 3699,
    rating: 4.9,
    reviewCount: 312,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'The ultimate powerhouse laptop engineered for extreme workflows like 8K video editing, large-scale ML model training, and professional software engineering. Featuring the groundbreaking 16-core M3 Max chip with 40-core GPU.',
    purpose: ['coding', 'programming', 'video editing', 'music production', 'design'],
    specs: {
      RAM: '36GB Unified Memory',
      Storage: '1TB Superfast SSD',
      Processor: 'Apple M3 Max (16-core CPU, 40-core GPU)',
      Display: '16.2" Liquid Retina XDR (3456x2234, 120Hz ProMotion)',
      Battery: 'Up to 22 hours',
      Weight: '2.14 kg',
    },
    features: [
      'Liquid Retina XDR display with 1600 nits peak brightness',
      'Hardware-accelerated ray tracing for 3D modeling and rendering',
      'Six-speaker sound system with force-cancelling woofers',
      'Three Thunderbolt 4 ports, HDMI port, SDXC card slot, MagSafe 3',
    ],
    tags: ['macbook', 'apple', 'm3 max', 'laptop', 'coding', 'video editing', '36gb ram', 'developer'],
  },
  {
    title: 'Dell XPS 15 (i9-13900H, 32GB RAM, RTX 4070, 1TB SSD)',
    brand: 'Dell',
    category: 'Laptops',
    price: 2399,
    originalPrice: 2699,
    rating: 4.7,
    reviewCount: 184,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'Stunning precision-crafted CNC aluminum chassis with 3.5K OLED touchscreen display. Perfect for developers who demand high performance paired with an ultra-portable profile.',
    purpose: ['coding', 'programming', 'gaming', 'video editing', 'design'],
    specs: {
      RAM: '32GB DDR5 4800MHz',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Processor: '13th Gen Intel Core i9-13900H (14 cores, up to 5.4 GHz)',
      GPU: 'NVIDIA GeForce RTX 4070 8GB GDDR6',
      Display: '15.6" 3.5K (3456 x 2160) OLED Touch Display',
      Weight: '1.92 kg',
    },
    features: [
      'InfinityEdge 4-sided ultra-thin bezel design',
      'Corning Gorilla Glass 6 touchscreen',
      'Quad-speaker studio-quality audio with Waves Nx 3D audio',
      'Dual Thunderbolt 4 ports with Power Delivery',
    ],
    tags: ['dell', 'xps', 'laptop', 'coding', 'gaming', 'rtx 4070', 'oled', '32gb ram'],
  },
  {
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    brand: 'Sony',
    category: 'Audio',
    price: 399,
    originalPrice: 429,
    rating: 4.8,
    reviewCount: 942,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'Industry-leading active noise cancellation powered by dual processors and 8 microphones. Enjoy crystal-clear hands-free calling, Speak-to-Chat, and 30 hours of continuous playback.',
    purpose: ['travel', 'office', 'music production', 'coding'],
    specs: {
      Type: 'Over-ear Wireless',
      Battery: '30 hours (ANC On), 40 hours (ANC Off)',
      Connectivity: 'Bluetooth 5.2, 3.5mm jack, LDAC',
      Weight: '250g',
      Charging: 'USB-C (3 min charge gives 3 hours playback)',
    },
    features: [
      'Integrated Processor V1 and QN1 noise cancelling processors',
      'Precise Voice Pickup technology with AI-based noise reduction',
      'Multipoint connection allows pairing with two devices simultaneously',
      'Ultra-comfortable lightweight soft fit leather headband',
    ],
    tags: ['sony', 'headphones', 'noise cancelling', 'anc', 'wireless', 'audio', 'travel'],
  },
  {
    title: 'LG UltraGear 32" 4K OLED Gaming Monitor 240Hz 0.03ms',
    brand: 'LG',
    category: 'Monitors',
    price: 1199,
    originalPrice: 1399,
    rating: 4.8,
    reviewCount: 156,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'Experience hyper-realistic visuals with 4K UHD OLED clarity, dual-mode 240Hz / 480Hz FHD capability, and an ultrafast 0.03ms GtG response time for competitive gaming and precision design.',
    purpose: ['gaming', 'video editing', 'design', 'coding'],
    specs: {
      Display: '31.5" OLED 4K UHD (3840 x 2160)',
      RefreshRate: '240Hz in 4K / 480Hz in Full HD',
      ResponseTime: '0.03ms (GtG)',
      ColorGamut: 'DCI-P3 98.5%',
      HDR: 'DisplayHDR True Black 400',
      Ports: '2x HDMI 2.1, 1x DisplayPort 1.4, USB 3.0 Hub',
    },
    features: [
      'Pixel Sound technology emits audio directly from the OLED panel',
      'NVIDIA G-SYNC Compatible & AMD FreeSync Premium Pro',
      'Anti-glare and low reflection panel coating',
      'Dual-Hz switchable display mode',
    ],
    tags: ['lg', 'ultragear', 'monitor', '4k', 'oled', '240hz', 'gaming', 'display'],
  },
  {
    title: 'Samsung Galaxy S24 Ultra (512GB, Titanium Gray)',
    brand: 'Samsung',
    category: 'Smartphones',
    price: 1299,
    originalPrice: 1419,
    rating: 4.8,
    reviewCount: 620,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'Unleash new levels of creativity and productivity with Galaxy AI, a built-in S Pen, titanium frame, and the legendary 200MP quad-telephoto camera system.',
    purpose: ['travel', 'office', 'design', 'fitness'],
    specs: {
      Storage: '512GB UFS 4.0',
      RAM: '12GB LPDDR5X',
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      Display: '6.8" Dynamic AMOLED 2X, 120Hz, 2600 nits',
      Camera: '200MP Main + 50MP 5x Periscope + 12MP Ultra-wide + 10MP 3x Telephoto',
      Battery: '5000mAh with 45W fast charging',
    },
    features: [
      'Galaxy AI Live Translate and Circle to Search',
      'Titanium exterior shell with Gorilla Armor anti-reflective glass',
      'Embedded precision S Pen for sketching and note taking',
    ],
    tags: ['samsung', 'galaxy', 's24 ultra', 'smartphone', '512gb', 'camera', 'ai'],
  },
  {
    title: 'Apple Watch Ultra 2 (GPS + Cellular, 49mm Titanium)',
    brand: 'Apple',
    category: 'Wearables',
    price: 799,
    originalPrice: 799,
    rating: 4.9,
    reviewCount: 428,
    stock: 22,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60',
    ],
    description:
      'The most rugged and capable Apple Watch ever built. Featuring precision dual-frequency GPS, 3000-nit display, up to 72 hours in Low Power Mode, and 100m water resistance.',
    purpose: ['fitness', 'travel', 'office'],
    specs: {
      Case: '49mm Aerospace-grade Titanium',
      Display: 'Always-On Retina OLED (3000 nits)',
      Battery: 'Up to 36 hours (normal), 72 hours (low power)',
      WaterResistance: '100m / EN13319 Dive Certified',
      Sensors: 'Dual GPS, ECG, Blood Oxygen, Depth Gauge, Temperature',
    },
    features: [
      'Customizable Action Button for instant workout control',
      'Precision dual-frequency GPS (L1 and L5) for extreme urban and wilderness accuracy',
      '86-decibel Emergency Siren audible up to 180 meters',
    ],
    tags: ['apple', 'apple watch', 'watch ultra 2', 'wearables', 'smartwatch', 'gps', 'fitness'],
  },
];

export const seedDatabaseIfEmpty = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('[SmartReco Seeder] Database empty. Seeding categories and products...');

      // Seed categories
      await Category.deleteMany({});
      await Category.insertMany(SEED_CATEGORIES);

      // Seed products
      await Product.deleteMany({});
      await Product.insertMany(SEED_PRODUCTS);

      // Seed default admin and demo user
      const existingAdmin = await User.findOne({ email: 'admin@smartreco.ai' });
      if (!existingAdmin) {
        await User.create({
          name: 'SmartReco Admin',
          email: 'admin@smartreco.ai',
          password: 'password123',
          role: 'admin',
          preferences: ['Laptops', 'Audio', 'Monitors'],
        });
      }

      const existingDemo = await User.findOne({ email: 'demo@smartreco.ai' });
      if (!existingDemo) {
        await User.create({
          name: 'Demo User',
          email: 'demo@smartreco.ai',
          password: 'password123',
          role: 'user',
          preferences: ['Laptops', 'Audio'],
        });
      }

      console.log('[SmartReco Seeder] Successfully seeded database with catalog and demo accounts!');
    }
  } catch (err: any) {
    console.warn('[SmartReco Seeder] Notice:', err.message);
  }
};
