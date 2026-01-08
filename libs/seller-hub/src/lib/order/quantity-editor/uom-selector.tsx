import { OrderProduct } from '@zonofi/zono-money-store';
import React, { useMemo } from 'react';
import { ReactComponent as ArrowIconDown } from '@zonofi/svg-icons/arrow_down.svg';

interface UomSelectorProps {
  quantity: number;
  openUomModal?: () => void;
  product: OrderProduct;
}

export const UomSelector: React.FC<UomSelectorProps> = ({
  openUomModal,
  quantity,
  product,
}) => {
  const displayValue = useMemo(() => {
    const { additionalUOM, baseUOM, packSize } = product;
    if (!additionalUOM) return baseUOM || 'PCS';
    if (quantity < packSize) return baseUOM || 'PCS';
    return `${Math.ceil(quantity / packSize)} ${additionalUOM}`;
  }, [product]);

  return (
    <div
      onClick={() => {
        product.additionalUOM && openUomModal?.();
      }}
      className="product-uom-dropdown"
    >
      <span className="product-uom-dropdown-content font-regular">
        {displayValue}
      </span>
      {product.additionalUOM && (
        <span className="product-uom-dropdown-icon">
          <ArrowIconDown />
        </span>
      )}
    </div>
  );
};
