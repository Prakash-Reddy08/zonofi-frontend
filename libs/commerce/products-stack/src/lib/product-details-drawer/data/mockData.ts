import { ProductDetails, CFA, ProductImage } from '../types/ProductTypes';

export const productDetails: ProductDetails = {
  sku: '998181444513',
  name: 'Catch Chat Masala Powder Sprinkler, 100g Can',
  price: 180.4,
  image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
  description:
    'Spice up your salads, snacks and fruits by sprinkling a pinch of Catch Chat Masala Sprinkler. The ingredients of Catch Chat Masala are sourced from the prime spice growing locations in India giving you high-quality spices.',
  tags: ['Masala', 'Chaat'],
  hsnCode: '2399283749',
  pricing: {
    sellingPrice: 180.4,
    mrp: 90,
    taxCategory: 'GST-18%',
  },
  packInfo: {
    baseUom: 'CAN',
    packSize: 19,
    boxQuantity: 10,
  },
};

export const cfaList: CFA[] = [
  {
    id: '1',
    name: 'Hyd-Malakpet-3883',
    phone: '+91 6397224372',
    moq: 10,
    stock: 500,
    avatarColor: 'blue',
  },
  {
    id: '2',
    name: 'Hyd-Hitch City-2938',
    phone: '+91 8766923430',
    moq: 12,
    stock: 274,
    avatarColor: 'green',
  },
  {
    id: '3',
    name: 'Hyd-ECIL-2938',
    phone: '+91 8766923430',
    moq: 10,
    stock: 482,
    avatarColor: 'orange',
  },
];

export const productImages: ProductImage[] = [
  {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600',
    alt: 'Product front view',
  },
  {
    url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600',
    alt: 'Product features',
  },
];
