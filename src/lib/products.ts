import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/error/600/400';

const discounts = [500, 1000, 2000];
const createPrices = (basePrice: number) => {
    const discount = discounts[Math.floor(Math.random() * discounts.length)];
    return {
        originalPrice: basePrice,
        price: basePrice - discount,
    }
}

export const products: Product[] = [
  {
    id: 'drone-x1',
    name: 'AeroGlide X1 Drone',
    description: 'Capture stunning aerial footage with the AeroGlide X1. Features a 4K camera, 30-minute flight time, and advanced obstacle avoidance.',
    ...createPrices(41999),
    category: 'Drones',
    image: findImage('drone'),
    specifications: {
      'Camera': '4K HDR',
      'Flight Time': '30 minutes',
      'Range': '5 km',
      'Weight': '570g'
    },
    colors: ['Black', 'White'],
    warranty: '1 Year Manufacturer Warranty',
    guarantee: '30-Day Money Back Guarantee',
    origin: 'Made in Germany',
    bankOffer: '10% off with HDFC Bank Credit Card',
    reviews: [
      { id: 1, author: 'Rajesh K.', rating: 5, title: 'Best drone for the price!', comment: "Incredible stability and video quality. The obstacle avoidance works like a charm. Highly recommended for beginners and pros alike.", date: '2023-08-15' },
      { id: 2, author: 'Priya S.', rating: 4, title: 'Great but battery could be better', comment: "Love this drone, it's very easy to fly. My only complaint is that I wish the battery lasted a bit longer than 30 minutes.", date: '2023-08-10' },
    ]
  },
  {
    id: 'smartwatch-v2',
    name: 'ChronoPulse V2',
    description: 'Stay connected and track your fitness with the ChronoPulse V2. A sleek design with a vibrant AMOLED display and long-lasting battery.',
    ...createPrices(21999),
    category: 'Wearables',
    image: findImage('smartwatch'),
    specifications: {
      'Display': '1.4" AMOLED',
      'Battery Life': '14 days',
      'Water Resistance': '5 ATM',
      'Sensors': 'Heart Rate, SpO2, GPS'
    },
    colors: ['Midnight Gray', 'Rose Gold', 'Silver'],
    warranty: '2 Year Warranty',
    guarantee: '60-Day Satisfaction Guarantee',
    origin: 'Designed in California',
    bankOffer: 'No Cost EMI available on all major credit cards',
    reviews: [
      { id: 1, author: 'Amit P.', rating: 5, title: 'Finally a stylish smartwatch', comment: "Looks great, works perfectly. The battery life is insane, I only charge it every two weeks. Tracks my workouts accurately.", date: '2023-09-01' },
    ]
  },
  {
    id: 'vr-pro',
    name: 'NexusVR Pro Headset',
    description: 'Immerse yourself in virtual worlds with the NexusVR Pro. High-resolution displays and intuitive controllers for an unparalleled VR experience.',
    ...createPrices(34999),
    category: 'Gaming',
    image: findImage('vr-headset'),
    specifications: {
      'Resolution': '2160x2160 per eye',
      'Refresh Rate': '120Hz',
      'Field of View': '110 degrees',
      'Tracking': 'Inside-out'
    },
    colors: ['Obsidian Black'],
    warranty: '1 Year Limited Warranty',
    guarantee: '14-Day Return Policy',
    origin: 'Made in Taiwan',
    bankOffer: 'Get a free game with your purchase!',
    reviews: [
      { id: 1, author: 'GamerGod69', rating: 5, title: 'Mind-blowing VR', comment: "The clarity is next level. No screen door effect at all. Comfortable for long sessions. This is the future of gaming.", date: '2023-07-20' },
      { id: 2, author: 'CasualVR', rating: 4, title: 'Awesome but needs more games', comment: "The hardware is fantastic, but I'm waiting for more exclusive titles to really make it shine.", date: '2023-07-25' },
    ]
  },
  {
    id: 'earbuds-air',
    name: 'SoundSphere Air',
    description: 'Experience pure, uninterrupted audio with SoundSphere Air. Active noise cancellation and a compact design for on-the-go listening.',
    ...createPrices(15999),
    category: 'Audio',
    image: findImage('wireless-earbuds'),
    specifications: {
      'Noise Cancellation': 'Active Noise Cancellation',
      'Playtime': '6 hours (24 hours with case)',
      'Connectivity': 'Bluetooth 5.2',
      'Drivers': '10mm Dynamic'
    },
    colors: ['White', 'Black', 'Blue'],
    warranty: '1 Year Warranty',
    guarantee: '30-Day Money Back Guarantee',
    origin: 'Made in Vietnam',
    bankOffer: '15% cashback with SBI Credit Card',
    reviews: [
        { id: 1, author: 'MusicLover', rating: 5, title: 'Sounds amazing!', comment: 'The noise cancellation is top-notch. I can finally enjoy my music in peace on my commute. The fit is also very comfortable.', date: '2023-09-05' },
        { id: 2, author: 'Commuter', rating: 4, title: 'Good sound, average mic', comment: 'Great for listening to music, but my friends say the microphone is just okay for calls.', date: '2023-09-02' }
    ]
  },
  {
    id: 'console-z',
    name: 'Odyssey Console Z',
    description: 'The next generation of gaming is here. The Odyssey Console Z delivers lightning-fast load times, 8K graphics, and a revolutionary new controller.',
    ...createPrices(49999),
    category: 'Gaming',
    image: findImage('gaming-console'),
    specifications: {
      'CPU': '8-core Zen 4',
      'GPU': 'RDNA 3 Graphics',
      'Storage': '1TB NVMe SSD',
      'Output': 'Up to 8K 60fps'
    },
    warranty: '1 Year Manufacturer Warranty',
    guarantee: '14-Day Return Policy',
    origin: 'Made in Japan',
    bankOffer: 'Free shipping on all console orders',
    reviews: []
  },
  {
    id: 'speaker-go',
    name: 'AmpliFi Go Speaker',
    description: 'Take the party with you. The AmpliFi Go delivers powerful sound in a rugged, waterproof package.',
    ...createPrices(8999),
    category: 'Audio',
    image: findImage('portable-speaker'),
    specifications: {
      'Power': '20W RMS',
      'Battery': '12 hours',
      'Waterproof': 'IPX7',
      'Connectivity': 'Bluetooth 5.0'
    },
    colors: ['Red', 'Blue', 'Black'],
    warranty: '2 Year Warranty',
    guarantee: '30-Day Money Back Guarantee',
    origin: 'Made in China',
    bankOffer: 'Buy 2 and get 10% off',
    reviews: [
        { id: 1, author: 'BeachBum', rating: 5, title: 'Perfect for the outdoors', comment: 'Loud, clear, and survived a splash in the pool. The battery lasts all day. What more could you ask for?', date: '2023-06-15' }
    ]
  },
  {
    id: 'laptop-pro',
    name: 'ZenithBook Pro 14',
    description: 'Unleash your creativity with the ZenithBook Pro 14. A stunning OLED display and powerful internals in an ultra-thin chassis.',
    ...createPrices(129999),
    category: 'Computers',
    image: findImage('laptop'),
    specifications: {
      'Processor': 'Intel Core i7-1360P',
      'RAM': '16GB LPDDR5',
      'Storage': '1TB NVMe SSD',
      'Display': '14" 2.8K OLED'
    },
    colors: ['Space Gray'],
    warranty: '1 Year International Warranty',
    guarantee: '14-Day Return Policy',
    origin: 'Made in China',
    bankOffer: 'Additional ₹5000 off on exchange',
    reviews: [
        { id: 1, author: 'DeveloperDen', rating: 5, title: 'Absolute beast', comment: 'Compiles code in a flash, the screen is gorgeous, and it\'s so light. My new favorite laptop for work and travel.', date: '2023-08-20' },
        { id: 2, author: 'DesignerDiva', rating: 5, title: 'Color accuracy is insane', comment: 'The OLED screen is a game changer for my design work. Finally, what I see is what I get.', date: '2023-08-22' }
    ]
  },
  {
    id: 'phone-galaxy',
    name: 'StellarPhone Galaxy',
    description: 'The universe in your pocket. A pro-grade camera system, intelligent battery, and our most vivid display ever.',
    ...createPrices(99999),
    category: 'Smartphones',
    image: findImage('smartphone'),
    specifications: {
      'Display': '6.8" Dynamic AMOLED 2X',
      'Camera': '200MP Wide, 12MP Ultra-Wide, 10MP Telephoto',
      'Processor': 'Snapdragon 9 Gen 2',
      'Battery': '5000mAh'
    },
    colors: ['Phantom Black', 'Cream', 'Green', 'Lavender'],
    warranty: '1 Year Manufacturer Warranty',
    guarantee: '14-Day Return Policy',
    origin: 'Made in South Korea',
    bankOffer: 'Upgrade bonus of ₹8000 on old phones',
    reviews: [
        { id: 1, author: 'PhotoFanatic', rating: 5, title: 'The camera is just... wow', comment: 'The 200MP camera is not a gimmick. The level of detail is incredible. The zoom is also amazing for a phone.', date: '2023-09-10' }
    ]
  },
  {
    id: 'camera-r7',
    name: 'Lumina R7 Camera',
    description: 'Professional full-frame mirrorless camera for enthusiasts and professionals. Unmatched image quality and speed.',
    ...createPrices(219999),
    category: 'Cameras',
    image: findImage('camera'),
    specifications: {
      'Sensor': '45MP Full-Frame CMOS',
      'Video': '8K RAW',
      'Autofocus': 'Dual Pixel CMOS AF II',
      'Stabilization': '5-axis In-Body IS'
    },
    warranty: '2 Year Professional Warranty',
    guarantee: 'N/A',
    origin: 'Made in Japan',
    bankOffer: 'Free premium camera bag with purchase',
    reviews: []
  },
  {
    id: 'tablet-pad-air',
    name: 'OrionPad Air',
    description: 'Light meets might. The OrionPad Air is an incredibly versatile tablet with a beautiful Liquid Retina display and the powerful M2 chip.',
    ...createPrices(52999),
    category: 'Computers',
    image: findImage('tablet'),
    specifications: {
      'Chip': 'Orion M2',
      'Display': '10.9" Liquid Retina',
      'Storage': '256GB',
      'Camera': '12MP Wide'
    },
    colors: ['Space Gray', 'Starlight', 'Pink', 'Purple', 'Blue'],
    warranty: '1 Year Limited Warranty',
    guarantee: '14-Day Return Policy',
    origin: 'Made in China',
    bankOffer: '₹2000 off on Apple Pencil',
    reviews: []
  },
  {
    id: 'headphones-quiet',
    name: 'AuraQuiet Pro Headphones',
    description: 'World-class noise cancellation, high-fidelity audio, and a comfortable design for all-day wear.',
    ...createPrices(29999),
    category: 'Audio',
    image: findImage('headphones'),
    specifications: {
      'Type': 'Over-ear, wireless',
      'Noise Cancellation': 'Adaptive ANC',
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.3, Multipoint'
    },
    colors: ['Black', 'Silver', 'Midnight Blue'],
    warranty: '1 Year Warranty',
    guarantee: '30-Day Satisfaction Guarantee',
    origin: 'Made in Malaysia',
    bankOffer: '6-month free subscription to music streaming service',
    reviews: []
  },
  {
    id: 'thermostat-gen4',
    name: 'EcoSmart Thermostat Gen 4',
    description: 'Save energy without thinking about it. The EcoSmart Thermostat learns your schedule and programs itself.',
    ...createPrices(11999),
    category: 'Smart Home',
    image: findImage('smart-thermostat'),
    specifications: {
      'Display': '2.5" Color LCD',
      'Compatibility': '95% of heating and cooling systems',
      'Control': 'App, Voice Assistant',
      'Features': 'Learns schedule, remote control'
    },
    warranty: '3 Year Limited Warranty',
    guarantee: '30-Day Money Back Guarantee',
    origin: 'Assembled in USA',
    bankOffer: 'Get it installed for just ₹299',
    reviews: []
  },
  {
    id: 'keyboard-mech',
    name: 'Typist-X Mechanical Keyboard',
    description: 'Elevate your typing experience. A customizable mechanical keyboard with RGB backlighting and hot-swappable switches.',
    ...createPrices(14999),
    category: 'Accessories',
    image: 'https://picsum.photos/seed/keyboard/600/400',
    specifications: {
      'Switches': 'Gateron Brown (Hot-swappable)',
      'Layout': '75%',
      'Backlighting': 'Per-key RGB',
      'Connectivity': 'USB-C, Bluetooth'
    },
    warranty: '1 Year Warranty',
    guarantee: 'N/A',
    origin: 'Made in China',
    bankOffer: 'Free custom keycap set with purchase',
    reviews: []
  },
  {
    id: 'webcam-4k',
    name: 'ClarityCam 4K Pro',
    description: 'Look your best on video calls with the ClarityCam 4K Pro. Crystal-clear video, AI-powered framing, and dual microphones.',
    ...createPrices(17999),
    category: 'Accessories',
    image: 'https://picsum.photos/seed/webcam/600/400',
    specifications: {
      'Resolution': '4K 30fps / 1080p 60fps',
      'Field of View': '90 degrees',
      'Focus': 'Autofocus',
      'Microphone': 'Dual omnidirectional with noise reduction'
    },
    warranty: '2 Year Limited Warranty',
    guarantee: '30-Day Satisfaction Guarantee',
    origin: 'Made in Taiwan',
    bankOffer: '10% off with any laptop purchase',
    reviews: []
  },
  {
    id: 'router-wifi6',
    name: 'AeroConnect WiFi 6 Router',
    description: 'Upgrade your home network to blazing-fast WiFi 6 speeds. Perfect for streaming, gaming, and a house full of smart devices.',
    ...createPrices(19999),
    category: 'Networking',
    image: 'https://picsum.photos/seed/router/600/400',
    specifications: {
      'Standard': 'Wi-Fi 6 (802.11ax)',
      'Speed': 'AX6000 (Up to 6 Gbps)',
      'Coverage': 'Up to 2,500 sq ft',
      'Ports': '1x 2.5G WAN, 4x 1G LAN'
    },
    warranty: '2 Year Warranty',
    guarantee: 'N/A',
    origin: 'Made in Vietnam',
    bankOffer: 'Free setup assistance',
    reviews: []
  },
  {
    id: 'projector-mini',
    name: 'CineBeam Mini Projector',
    description: 'Your personal cinema, anywhere. A compact and portable projector with a built-in battery and smart TV capabilities.',
    ...createPrices(25999),
    category: 'Home Entertainment',
    image: 'https://picsum.photos/seed/projector/600/400',
    specifications: {
      'Resolution': '1080p Full HD',
      'Brightness': '500 ANSI Lumens',
      'Battery Life': '2.5 hours',
      'OS': 'Android TV 11'
    },
    warranty: '1 Year Warranty',
    guarantee: '30-Day Money Back Guarantee',
    origin: 'Made in China',
    bankOffer: 'Free portable screen with purchase',
    reviews: []
  }
];
