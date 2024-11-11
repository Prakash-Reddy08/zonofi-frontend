import { CategoryChildren } from '@zonofi/seller-rtk-store';
import React from 'react';
import { SelectCategoryItem } from './type';
import { View } from 'react-native';
import { CheckBox } from '@zonofi/zono-app';

const categories = [
  {
    id: 252,
    name: 'Dairy',
    categoryCode: 'DRY',
    description: 'Dairy',
    parentId: 219,
    productsCount: 12,
    children: [
      {
        id: 253,
        name: 'Oil',
        categoryCode: 'OIL',
        description: 'OIL',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
    ],
  },
  {
    id: 250,
    name: 'Others',
    categoryCode: 'OTHERS',
    description: 'Others',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 251,
        name: 'Misc',
        categoryCode: 'MISC',
        description: 'Misc',
        parentId: 250,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 248,
    name: 'Masala',
    categoryCode: 'MASALA',
    description: 'Masala',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 249,
        name: 'Garam masala',
        categoryCode: 'GARAM-MASALA',
        description: 'Garam masala',
        parentId: 248,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 221,
    name: 'Vegetables ',
    categoryCode: 'VEG01',
    description: 'All Vegetables',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 246,
        name: 'Leafy',
        categoryCode: 'LFY',
        description: 'veg',
        parentId: 221,
        productsCount: 5,
        children: [],
      },
    ],
  },
  {
    id: 220,
    name: 'Crops',
    categoryCode: 'Crop',
    description: 'Crops',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 247,
        name: 'Seasonal',
        categoryCode: 'Seasonal',
        description: 'Seasonal',
        parentId: 220,
        productsCount: 5,
        children: [],
      },
    ],
  },
];

interface Props {
  item: SelectCategoryItem;
}

export const MultilevelCheckboxItem: React.FC<Props> = ({ item }) => {
  return <View></View>;
};
