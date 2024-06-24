import React from 'react';
import { SchemeDetails, Slab } from '../model';
import { Product } from '@zonofi/seller-rtk-store';

interface SchemeAddDrawerProductsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
  onBack: () => any;
}

export const SchemeAddDrawerProducts: React.FC<
  SchemeAddDrawerProductsProps
> = () => {
  return (
    <div>
      <div></div>
    </div>
  );
};
