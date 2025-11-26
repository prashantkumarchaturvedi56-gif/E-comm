import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/error/600/400';

export const products: Product[] = [
  {
    id: 'drone-x1',
    name: 'AeroGlide X1 Drone',
    description: 'Capture stunning aerial footage with the AeroGlide X1. Features a 4K camera, 30-minute flight time, and advanced obstacle avoidance.',
    price: 499.99,
    category: 'Drones',
    image: findImage('drone'),
    specifications: {
      'Camera': '4K HDR',
      'Flight Time': '30 minutes',
      'Range': '5 km',
      'Weight': '570g'
    }
  },
  {
    id: 'smartwatch-v2',
    name: 'ChronoPulse V2',
    description: 'Stay connected and track your fitness with the ChronoPulse V2. A sleek design with a vibrant AMOLED display and long-lasting battery.',
    price: 249.99,
    category: 'Wearables',
    image: findImage('smartwatch'),
    specifications: {
      'Display': '1.4" AMOLED',
      'Battery Life': '14 days',
      'Water Resistance': '5 ATM',
      'Sensors': 'Heart Rate, SpO2, GPS'
    }
  },
  {
    id: 'vr-pro',
    name: 'NexusVR Pro Headset',
    description: 'Immerse yourself in virtual worlds with the NexusVR Pro. High-resolution displays and intuitive controllers for an unparalleled VR experience.',
    price: 399.99,
    category: 'Gaming',
    image: findImage('vr-headset'),
    specifications: {
      'Resolution': '2160x2160 per eye',
      'Refresh Rate': '120Hz',
      'Field of View': '110 degrees',
      'Tracking': 'Inside-out'
    }
  },
  {
    id: 'earbuds-air',
    name: 'SoundSphere Air',
    description: 'Experience pure, uninterrupted audio with SoundSphere Air. Active noise cancellation and a compact design for on-the-go listening.',
    price: 179.99,
    category: 'Audio',
    image: findImage('wireless-earbuds'),
    specifications: {
      'Noise Cancellation': 'Active Noise Cancellation',
      'Playtime': '6 hours (24 hours with case)',
      'Connectivity': 'Bluetooth 5.2',
      'Drivers': '10mm Dynamic'
    }
  },
  {
    id: 'console-z',
    name: 'Odyssey Console Z',
    description: 'The next generation of gaming is here. The Odyssey Console Z delivers lightning-fast load times, 8K graphics, and a revolutionary new controller.',
    price: 599.99,
    category: 'Gaming',
    image: findImage('gaming-console'),
    specifications: {
      'CPU': '8-core Zen 4',
      'GPU': 'RDNA 3 Graphics',
      'Storage': '1TB NVMe SSD',
      'Output': 'Up to 8K 60fps'
    }
  },
  {
    id: 'speaker-go',
    name: 'AmpliFi Go Speaker',
    description: 'Take the party with you. The AmpliFi Go delivers powerful sound in a rugged, waterproof package.',
    price: 99.99,
    category: 'Audio',
    image: findImage('portable-speaker'),
    specifications: {
      'Power': '20W RMS',
      'Battery': '12 hours',
      'Waterproof': 'IPX7',
      'Connectivity': 'Bluetooth 5.0'
    }
  },
  {
    id: 'laptop-pro',
    name: 'ZenithBook Pro 14',
    description: 'Unleash your creativity with the ZenithBook Pro 14. A stunning OLED display and powerful internals in an ultra-thin chassis.',
    price: 1499.99,
    category: 'Computers',
    image: findImage('laptop'),
    specifications: {
      'Processor': 'Intel Core i7-1360P',
      'RAM': '16GB LPDDR5',
      'Storage': '1TB NVMe SSD',
      'Display': '14" 2.8K OLED'
    }
  },
  {
    id: 'phone-galaxy',
    name: 'StellarPhone Galaxy',
    description: 'The universe in your pocket. A pro-grade camera system, intelligent battery, and our most vivid display ever.',
    price: 1199.99,
    category: 'Smartphones',
    image: findImage('smartphone'),
    specifications: {
      'Display': '6.8" Dynamic AMOLED 2X',
      'Camera': '200MP Wide, 12MP Ultra-Wide, 10MP Telephoto',
      'Processor': 'Snapdragon 9 Gen 2',
      'Battery': '5000mAh'
    }
  },
  {
    id: 'camera-r7',
    name: 'Lumina R7 Camera',
    description: 'Professional full-frame mirrorless camera for enthusiasts and professionals. Unmatched image quality and speed.',
    price: 2499.00,
    category: 'Cameras',
    image: findImage('camera'),
    specifications: {
      'Sensor': '45MP Full-Frame CMOS',
      'Video': '8K RAW',
      'Autofocus': 'Dual Pixel CMOS AF II',
      'Stabilization': '5-axis In-Body IS'
    }
  },
  {
    id: 'tablet-pad-air',
    name: 'OrionPad Air',
    description: 'Light meets might. The OrionPad Air is an incredibly versatile tablet with a beautiful Liquid Retina display and the powerful M2 chip.',
    price: 599.00,
    category: 'Computers',
    image: findImage('tablet'),
    specifications: {
      'Chip': 'Orion M2',
      'Display': '10.9" Liquid Retina',
      'Storage': '256GB',
      'Camera': '12MP Wide'
    }
  },
  {
    id: 'headphones-quiet',
    name: 'AuraQuiet Pro Headphones',
    description: 'World-class noise cancellation, high-fidelity audio, and a comfortable design for all-day wear.',
    price: 349.00,
    category: 'Audio',
    image: findImage('headphones'),
    specifications: {
      'Type': 'Over-ear, wireless',
      'Noise Cancellation': 'Adaptive ANC',
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.3, Multipoint'
    }
  },
  {
    id: 'thermostat-gen4',
    name: 'EcoSmart Thermostat Gen 4',
    description: 'Save energy without thinking about it. The EcoSmart Thermostat learns your schedule and programs itself.',
    price: 129.99,
    category: 'Smart Home',
    image: findImage('smart-thermostat'),
    specifications: {
      'Display': '2.5" Color LCD',
      'Compatibility': '95% of heating and cooling systems',
      'Control': 'App, Voice Assistant',
      'Features': 'Learns schedule, remote control'
    }
  }
];
