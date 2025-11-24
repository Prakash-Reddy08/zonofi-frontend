import React from 'react';
import './view-selected-share.scss';
import {
  getSelectedProducts,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductCard } from '../product-card/product-card';
import { SVGS } from '../../assets';

interface ViewShareSelectedProps {}

export const ViewSelectedShare: React.FC<ViewShareSelectedProps> = () => {
  const selectedProducts = useAppSelector(getSelectedProducts);
  console.log('View selected Share : ', selectedProducts);
  return (
    <div className="view-selected-share">
      <div className="view-selected-share-header">
        <img src={SVGS.Products} alt="products-icon" />
        <span className="view-selected-share-header-text font-bold">
          {selectedProducts?.length} items
        </span>
      </div>
      <div className="view-selected-share-wrapper">
        <div className="view-selected-share-wrapper-content">
          {selectedProducts?.map((product) => {
            return (
              <ProductCard
                key={product.id}
                variant={ProductCardVariant.VIEW_PRODUCT}
                product={product}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
