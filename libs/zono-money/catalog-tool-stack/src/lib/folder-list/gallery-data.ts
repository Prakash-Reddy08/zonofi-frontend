import { listGallery, getSignedImageUrl } from '../services/s3GalleryService';

import tshirts from './images/image-14.png';
import tshirts2 from './images/image-15.png';
import diwali from './images/image-16.png';
import diwali2 from './images/image-17.png';

import tShirt1 from './images/t-shirt-1.png';
import tShirt2 from './images/t-shirt-2.png';
import tShirt3 from './images/t-shirt-3.png';
import tShirt4 from './images/t-shirt-4.png';
import tShirt5 from './images/t-shirt-5.png';
import tShirt6 from './images/t-shirt-6.png';

export const folders = [
  { id: 'tshirts', name: 'T Shirts', date: '20/08/2025', items: 20 },
  { id: 'diwali', name: 'Diwali', date: '20/08/2025', items: 15 },
  { id: 'newyear', name: 'New Year', date: '20/08/2025', items: 10 },
  { id: 'newProducts', name: 'New Products', date: '20/08/2025', items: 10 },
];

export const images = {
  newyear: [
    {
      src: tshirts,
      name: 'Calvin Kelin T Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tshirts2,
      name: 'Zara T Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: diwali,
      name: 'Gucci T-Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: diwali2,
      name: 'Nike T-Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
  ],
  diwali: [
    {
      src: tshirts,
      name: 'Calvin Kelin T Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: diwali,
      name: 'Gucci T-Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
  ],

  newProducts: [
    {
      src: diwali2,
      name: 'Zara T Shirt',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: diwali,
      name: 'Calvin Kelin T Shir',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
  ],
  tshirts: [
    {
      src: tShirt1,
      name: 'Allen Solly',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tShirt2,
      name: 'Raymond',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tShirt3,
      name: "Levi's",
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tShirt4,
      name: 'Calvin Kelin',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tShirt5,
      name: 'Nike',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
    {
      src: tShirt6,
      name: 'H&M',
      sku: 'SKU771288219',
      price: 600,
      linkUrl:
        'https://www.pexels.com/photo/cool-man-in-t-shirt-posing-in-studio-20605798/',
    },
  ],
};
