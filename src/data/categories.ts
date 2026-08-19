import type { Category } from '../types/ecommerce';

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Elevate your space with elegant decor, cozy bedding, and modern home essentials.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    itemCount: 42,
    iconName: 'Home'
  },
  {
    id: 'cat-2',
    name: 'Kitchen & Dining',
    slug: 'kitchen-dining',
    description: 'Smart appliances, premium cookware, and aesthetic dining accessories.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    itemCount: 35,
    iconName: 'Utensils'
  },
  {
    id: 'cat-3',
    name: 'Electronics & Tech',
    slug: 'electronics-tech',
    description: 'High-tech gadgets, audio gear, smart accessories, and daily electronics.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    itemCount: 58,
    iconName: 'Smartphone'
  },
  {
    id: 'cat-4',
    name: 'Beauty & Personal Care',
    slug: 'beauty-care',
    description: 'Organic skincare, wellness products, grooming tools, and fragrance items.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    itemCount: 29,
    iconName: 'Sparkles'
  },
  {
    id: 'cat-5',
    name: 'Fashion & Accessories',
    slug: 'fashion-accessories',
    description: 'Timeless watches, sunglasses, handcrafted leather bags, and minimal jewelry.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    itemCount: 64,
    iconName: 'ShoppingBag'
  },
  {
    id: 'cat-6',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Smart water bottles, resistance gear, yoga equipment, and recovery tools.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    itemCount: 21,
    iconName: 'Activity'
  },
  {
    id: 'cat-7',
    name: 'Gifts & Gadgets',
    slug: 'gifts-gadgets',
    description: 'Curated gift hampers, unique novelty gadgets, and memorable keepsakes.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    itemCount: 38,
    iconName: 'Gift'
  },
  {
    id: 'cat-8',
    name: 'Trending & Smart Home',
    slug: 'trending-smarthome',
    description: 'Viral social media finds, ambient lighting, and automated home helpers.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    itemCount: 45,
    iconName: 'Zap'
  }
];
