import React, { useState } from 'react';
import './quantity-editor.scss';
import { isUndefined } from 'lodash';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { View, Text, TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import { ReactComponent as AddIcon } from '@zonofi/svg-icons/add-plus-icon.svg';
import { ReactComponent as MinusIcon } from '@zonofi/svg-icons/minus-icon.svg';
import { ReactComponent as ArrowIconUp } from '@zonofi/svg-icons/arrow_up.svg';
import { ReactComponent as ArrowIconDown } from '@zonofi/svg-icons/arrow_down.svg';
import { POLine } from '@zonofi/zono-money-store';

interface QuantityEditorCardProps {
  quantity: number;
  price?: string;
  onQuantityChange?: (value: number) => void;
  onInputBlur?: () => void;
  onMinusPress?: () => void;
  onPlusPress?: () => void;
  onRemovePress?: () => void;
  disable?: boolean;
  showRemoveLine?: boolean;
  hideQuantity?: boolean;
  baseUOM?: string;
  additionalUOM?: string;
  packSize?: number;
  setSelectedLine?: () => void;
}

export const QuantityEditorCard: React.FC<QuantityEditorCardProps> = ({
  quantity,
  price,
  onQuantityChange,
  onInputBlur,
  onMinusPress,
  onPlusPress,
  onRemovePress,
  disable,
  showRemoveLine = true,
  hideQuantity = false,
  baseUOM,
  additionalUOM,
  packSize,
  setSelectedLine,
}) => {
  const [selectedUom, setSelectedUom] = useState<string | undefined>(baseUOM);
  const [openUomDropdown, setOpenUomDropdown] = useState<boolean>(false);

  return (
    <div className="quantity-editor-card">
      {!isUndefined(price) && (
        <span className="quantity-editor-container-text font-medium">
          {`${getFormattedAmount((quantity ?? 1) * Number(price))}`}
        </span>
      )}
      <div className="quantity-editor-container">
        {!hideQuantity && (
          // <div className="quantity-editor-controls">
          //   <TouchableOpacity
          //     className="quantity-editor-minus"
          //     onPress={onMinusPress}
          //     disabled={disable}
          //   >
          //     <img src={SVGS.MinusIcon} />
          //   </TouchableOpacity>

          //   <input
          //     type="text"
          //     className="quantity-editor-input font-semibold"
          //     value={quantity?.toString()}
          //     onChange={(e) => onQuantityChange?.(Number(e.target.value))}
          //     onBlur={onInputBlur}
          //     inputMode="numeric"
          //   />

          //   <TouchableOpacity
          //     className="quantity-editor-plus"
          //     onPress={onPlusPress}
          //   >
          //     <img src={SVGS.PlusIcon} />
          //   </TouchableOpacity>
          // </div>
          <div className="quantity-editor-controls">
            <div className="quantity-editor-amount-edit">
              <TouchableOpacity
                className=""
                onPress={onMinusPress}
                disabled={disable}
              >
                <MinusIcon />
              </TouchableOpacity>

              <input
                type="text"
                className="quantity-editor-input font-semibold"
                value={quantity?.toString()}
                onChange={(e) => onQuantityChange?.(Number(e.target.value))}
                onBlur={onInputBlur}
                inputMode="numeric"
              />

              <TouchableOpacity className="" onPress={onPlusPress}>
                <AddIcon />
              </TouchableOpacity>
            </div>
            <TouchableOpacity
              onPress={() => {
                setSelectedLine?.();
              }}
              className="product-uom-dropdown"
            >
              <span className="product-uom-dropdown-content">
                {selectedUom}
              </span>
              <span className="product-uom-dropdown-icon">
                {openUomDropdown ? <ArrowIconUp /> : <ArrowIconDown />}
              </span>
            </TouchableOpacity>
          </div>
        )}

        {showRemoveLine && (
          <TouchableOpacity
            className="quantity-editor-remove"
            onPress={onRemovePress}
          >
            <img src={SVGS.DeleteIcon} />
          </TouchableOpacity>
        )}
      </div>
    </div>
  );
};
