export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specifications?: string[];
  useType: 'home' | 'commercial' | 'both';
  featured?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'delivered' | 'processing' | 'shipped' | 'cancelled';
  items: CartItem[];
  total: number;
  deliveryAddress: string;
}

export interface Address {
  id: string;
  title: string;
  fullAddress: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export const categories = [
  { name: 'Accessories', icon: 'Zap' },
  { name: 'Dumbbells', icon: 'Dumbbell' },
  { name: 'Weights', icon: 'Weight' },
  { name: 'Resistance Bands', icon: 'Minus' },
  { name: 'Mats', icon: 'Square' },
  { name: 'Home Gym Equipment', icon: 'Home' },
  { name: 'Commercial Gym Machines', icon: 'Building2' },
  { name: 'Cardio Equipment', icon: 'Heart' },
  { name: 'Sports Equipment', icon: 'Trophy' },
  { name: 'Heavy Equipment', icon: 'Package' },
  { name: 'Exercise Machines', icon: 'Settings' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Hex Dumbbells Set',
    category: 'Dumbbells',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1623874228601-f4193c7b1818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBkdW1iYmVsbHMlMjB3ZWlnaHRzfGVufDF8fHx8MTc3NjI3ODk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Professional-grade hex dumbbells with ergonomic grip. Perfect for both home and commercial gym use.',
    specifications: ['Weight: 5-50 lbs', 'Chrome-plated handles', 'Rubber-coated heads', 'Anti-roll design'],
    useType: 'both',
    featured: true,
    bestSeller: true,
  },
  {
    id: '2',
    name: 'Resistance Bands Set - Pro Series',
    category: 'Resistance Bands',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwcmVzaXN0YW5jZSUyMGJhbmRzfGVufDF8fHx8MTc3NjM0MjU1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Complete resistance band set with 5 different resistance levels. Ideal for strength training and flexibility.',
    specifications: ['5 resistance levels', 'Includes door anchor', 'Handles and ankle straps', 'Carrying bag included'],
    useType: 'home',
    featured: true,
  },
  {
    id: '3',
    name: 'Premium Yoga Mat',
    category: 'Mats',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1746796751590-a8c0f15d4900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWF0JTIwZXhlcmNpc2V8ZW58MXx8fHwxNzc2MjQ4OTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Extra-thick eco-friendly yoga mat with superior grip and cushioning for all types of yoga and floor exercises.',
    specifications: ['6mm thickness', 'Non-slip surface', 'Eco-friendly TPE material', 'Easy to clean'],
    useType: 'home',
    featured: true,
  },
  {
    id: '4',
    name: 'Commercial Treadmill Pro',
    category: 'Cardio Equipment',
    price: 2499.99,
    image: 'https://images.unsplash.com/photo-1761971976282-b2bb051a5474?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVhZG1pbGwlMjBjYXJkaW8lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc2MjgxODY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'High-performance commercial treadmill with advanced cushioning system and powerful motor for demanding workouts.',
    specifications: ['4.0 HP motor', '22" touchscreen display', 'Speed: 0-15 mph', 'Incline: 0-15%'],
    useType: 'commercial',
    bestSeller: true,
  },
  {
    id: '5',
    name: 'Kettlebell Set - Cast Iron',
    category: 'Weights',
    price: 189.99,
    image: 'https://images.unsplash.com/flagged/photo-1556895368-9d1eed826c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXR0bGViZWxsJTIwd29ya291dHxlbnwxfHx8fDE3NzYzMDY0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Professional cast iron kettlebell set for functional fitness and strength training.',
    specifications: ['Available: 10-50 lbs', 'Wide handle design', 'Powder-coated finish', 'Flat base'],
    useType: 'both',
    featured: true,
  },
  {
    id: '6',
    name: 'Olympic Barbell - 45lb',
    category: 'Weights',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1656774950529-44a6153521ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZWxsJTIwd2VpZ2h0JTIwbGlmdGluZ3xlbnwxfHx8fDE3NzYzNDI1NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Competition-grade Olympic barbell with precision bearings and high tensile strength steel.',
    specifications: ['45 lbs weight', '7 feet length', '1500 lb capacity', 'Knurled grip'],
    useType: 'both',
    bestSeller: true,
  },
  {
    id: '7',
    name: 'Adjustable Weight Bench',
    category: 'Home Gym Equipment',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1652363722833-509b3aac287b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBiZW5jaCUyMHByZXNzfGVufDF8fHx8MTc3NjM0MjU1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Multi-position adjustable bench perfect for a variety of exercises. Commercial-quality construction.',
    specifications: ['8 back positions', '600 lb capacity', 'Thick padding', 'Stable base'],
    useType: 'both',
  },
  {
    id: '8',
    name: 'Smart Exercise Bike',
    category: 'Cardio Equipment',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1707985287164-c84627ad6eba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVyY2lzZSUyMGJpa2UlMjBzdGF0aW9uYXJ5fGVufDF8fHx8MTc3NjI4MTg2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Interactive stationary bike with HD touchscreen and live classes. Perfect for home cardio workouts.',
    specifications: ['22" HD touchscreen', 'Magnetic resistance', 'Bluetooth connectivity', 'Adjustable seat'],
    useType: 'home',
    featured: true,
  },
  {
    id: '9',
    name: 'Pull-Up Bar Station',
    category: 'Home Gym Equipment',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWxsJTIwdXAlMjBiYXJ8ZW58MXx8fHwxNzc2MzQyNTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Multi-grip pull-up station for upper body strength training. Sturdy construction for safe workouts.',
    specifications: ['Multiple grip positions', '300 lb capacity', 'Padded grips', 'Wall-mounted'],
    useType: 'both',
  },
  {
    id: '10',
    name: 'Commercial Rowing Machine',
    category: 'Cardio Equipment',
    price: 1899.99,
    image: 'https://images.unsplash.com/photo-1467818488384-3a21f2b79959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjByb3dpbmclMjBtYWNoaW5lfGVufDF8fHx8MTc3NjM0MjU1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Professional-grade rowing machine with air resistance for total body cardio and strength training.',
    specifications: ['Air resistance', 'Performance monitor', 'Ergonomic seat', 'Foldable design'],
    useType: 'commercial',
    bestSeller: true,
  },
  {
    id: '11',
    name: 'Medicine Ball Set',
    category: 'Accessories',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1651315283904-b1407d0d35e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMGJhbGwlMjBmaXRuZXNzfGVufDF8fHx8MTc3NjM0MjU1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Versatile medicine ball set for core strength, power training, and functional fitness exercises.',
    specifications: ['6-20 lbs available', 'Textured surface', 'Durable rubber', 'Bounce-resistant'],
    useType: 'both',
  },
  {
    id: '12',
    name: 'Foam Roller - Premium',
    category: 'Accessories',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1738524108286-9a24f62813c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2FtJTIwcm9sbGVyJTIwcmVjb3Zlcnl8ZW58MXx8fHwxNzc2MzQyNTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'High-density foam roller for muscle recovery, flexibility, and myofascial release.',
    specifications: ['36" length', 'Medium-firm density', 'Lightweight', 'Water-resistant'],
    useType: 'home',
  },
  {
    id: '13',
    name: 'Weight Plates - Olympic',
    category: 'Weights',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1689514226794-beb8df907ef7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHQlMjBwbGF0ZXMlMjBiYXJiZWxsfGVufDF8fHx8MTc3NjI3NDExOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Premium Olympic weight plates with rubber coating to protect floors and reduce noise.',
    specifications: ['5-45 lbs plates', '2" Olympic hole', 'Rubber-coated', 'Color-coded'],
    useType: 'both',
  },
  {
    id: '14',
    name: 'Speed Jump Rope',
    category: 'Accessories',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1514994667787-b48ca37155f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdW1wJTIwcm9wZSUyMGZpdG5lc3N8ZW58MXx8fHwxNzc2MjkwMDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Adjustable speed jump rope for cardio, coordination, and endurance training.',
    specifications: ['Adjustable length', 'Smooth ball bearings', 'Ergonomic handles', 'Lightweight cable'],
    useType: 'home',
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001234',
    date: '2026-04-10',
    status: 'delivered',
    items: [
      { product: products[0], quantity: 1 },
      { product: products[2], quantity: 1 },
    ],
    total: 379.98,
    deliveryAddress: '123 Main St, Los Angeles, CA 90001',
  },
  {
    id: 'ORD-001235',
    date: '2026-04-14',
    status: 'processing',
    items: [
      { product: products[7], quantity: 1 },
    ],
    total: 1299.99,
    deliveryAddress: '123 Main St, Los Angeles, CA 90001',
  },
  {
    id: 'ORD-001189',
    date: '2026-03-25',
    status: 'delivered',
    items: [
      { product: products[1], quantity: 2 },
      { product: products[11], quantity: 1 },
    ],
    total: 134.97,
    deliveryAddress: '123 Main St, Los Angeles, CA 90001',
  },
];

export const mockAddresses: Address[] = [
  {
    id: '1',
    title: 'Home',
    fullAddress: '123 Main St',
    city: 'Los Angeles, CA 90001',
    postalCode: '90001',
    isDefault: true,
  },
  {
    id: '2',
    title: 'Work',
    fullAddress: '456 Business Ave',
    city: 'Los Angeles, CA 90210',
    postalCode: '90210',
    isDefault: false,
  },
];
