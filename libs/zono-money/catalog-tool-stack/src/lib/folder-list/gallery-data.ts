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
    { src: tshirts, width: 3, height: 4 },
    { src: tshirts2, width: 3, height: 4 },
    { src: diwali, width: 3, height: 4 },
    { src: diwali2, width: 3, height: 4 },
  ],
  diwali: [
    { src: tshirts, width: 3, height: 4 },
    { src: diwali, width: 3, height: 4 },
  ],
  newProducts: [
    { src: diwali2, width: 3, height: 4 },
    { src: diwali, width: 3, height: 4 },
  ],
  tshirts: [
    { src: tShirt1, width: 3, height: 4 },
    { src: tShirt2, width: 3, height: 4 },
    { src: tShirt3, width: 3, height: 4 },
    { src: tShirt4, width: 3, height: 4 },
    { src: tShirt5, width: 3, height: 4 },
    { src: tShirt6, width: 3, height: 4 },
  ],
};
