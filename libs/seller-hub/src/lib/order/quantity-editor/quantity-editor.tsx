import React from 'react';
import './quantity-editor.scss';
import { isUndefined } from 'lodash';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { View, Text, TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';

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
}) => {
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
            <TouchableOpacity
              className=""
              onPress={onMinusPress}
              disabled={disable}
            >
              <img src={SVGS.minusBlueIcon} />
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
              <img src={SVGS.addBlueIcon} />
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
