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
import { POLine, UOM } from '@zonofi/zono-money-store';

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
  openUomModal?: () => void;
  uomList?: UOM[];
  selectedUom?: string;
}

export const QuantityEditorCard: React.FC<QuantityEditorCardProps> = ({
  quantity,
  price,
  onQuantityChange,
  onInputBlur,
  onMinusPress,
  onPlusPress,
  disable,
  hideQuantity = false,
  openUomModal,
  selectedUom,
  uomList = [],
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
            {uomList.length > 0 && (
              <div onClick={openUomModal} className="product-uom-dropdown">
                <span className="product-uom-dropdown-content font-regular">
                  {selectedUom}
                </span>
                <span className="product-uom-dropdown-icon">
                  <ArrowIconDown />
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
