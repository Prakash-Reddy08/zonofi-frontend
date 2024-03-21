import React from 'react';
import { EditLineData, Product } from '@zonofi/seller-rtk-store';
import { ProductSearchLine } from './product-search-line';

interface Props {
  customerId: string;
  productData: Product[];
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => void;
  editlines: EditLineData[];
}
export const ProductSearchCard: React.FC<Props> = ({
  updateEditableData,
  editlines,
  productData,
}) => {
  return (
    <div className={'product-search-card'}>
      {productData.map((product, index) => (
        <ProductSearchLine
          key={index}
          product={product}
          updateEditableData={updateEditableData}
          editlines={editlines}
          currentIndex={index}
          linesCount={productData.length}
        />
      ))}
    </div>
  );
};
