import { UOM } from '@zonofi/zono-money-store';
import React, { useMemo } from 'react';
import { ReactComponent as ArrowIconDown } from '@zonofi/svg-icons/arrow_down.svg';

interface UomSelectorProps {
  quantity: number;
  openUomModal?: () => void;
  baseUom?: UOM;
  additionalUom?: UOM;
}

export const UomSelector: React.FC<UomSelectorProps> = ({
  openUomModal,
  baseUom,
  additionalUom,
  quantity,
}) => {
  const displayValue = useMemo(() => {
    if (!additionalUom) return baseUom?.uom || 'PCS';
    if (quantity < additionalUom.packSize) return baseUom?.uom || 'PCS';
    return `${Math.ceil(quantity / additionalUom.packSize)} ${additionalUom?.uom}`;
  }, [baseUom, additionalUom]);

  return (
    <div
      onClick={() => {
        openUomModal?.();
      }}
      className="product-uom-dropdown"
    >
      <span className="product-uom-dropdown-content font-regular">
        {displayValue}
      </span>
      {additionalUom && (
        <span className="product-uom-dropdown-icon">
          <ArrowIconDown />
        </span>
      )}
    </div>
  );
};
