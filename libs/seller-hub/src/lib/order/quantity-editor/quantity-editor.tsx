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
  baseUOM?: string;
  additionalUOM?: string;
  packSize?: number;
  openUomModal?: () => void;
  uomList?: UOM[];
  selectedUom?: string;
  isUnmapped?: boolean;
}

export const QuantityEditorCard: React.FC<QuantityEditorCardProps> = ({
  quantity,
  price,
  onQuantityChange,
  onInputBlur,
  onMinusPress,
  onPlusPress,
  disable,
  openUomModal,
  selectedUom,
  uomList = [],
  isUnmapped = false,
}) => {
  return (
    <div className="quantity-editor-card">
      {!isUndefined(price) && (
        <span className="quantity-editor-container-text font-medium">
          {`${isUnmapped ? getFormattedAmount(0) : getFormattedAmount((quantity ?? 1) * Number(price))}`}
        </span>
      )}
      <div className="quantity-editor-container">
        <div
          className={`quantity-editor-controls ${isUnmapped ? 'unmapped' : ''}`}
        >
          <div
            className={`quantity-editor-amount-edit ${isUnmapped ? 'unmapped' : ''}`}
          >
            <TouchableOpacity
              className=""
              onPress={onMinusPress}
              disabled={disable || isUnmapped}
            >
              <MinusIcon
                style={{ color: isUnmapped ? '#8C8C8C' : '#FFFFFF' }}
              />
            </TouchableOpacity>

            <input
              type="text"
              className={`quantity-editor-input font-semibold ${isUnmapped ? 'unmapped' : ''}`}
              value={isUnmapped ? '0' : quantity?.toString()}
              onChange={(e) => onQuantityChange?.(Number(e.target.value))}
              onBlur={onInputBlur}
              inputMode="numeric"
              disabled={isUnmapped}
            />

            <TouchableOpacity
              className=""
              onPress={onPlusPress}
              disabled={isUnmapped}
            >
              <AddIcon style={{ color: isUnmapped ? '#8C8C8C' : '#FFFFFF' }} />
            </TouchableOpacity>
          </div>
          {uomList.length > 0 && (
            <div
              onClick={() => {
                if (uomList.length > 1) openUomModal?.();
              }}
              className="product-uom-dropdown"
            >
              <span className="product-uom-dropdown-content font-regular">
                {selectedUom}
              </span>
              {uomList.length > 1 && (
                <span className="product-uom-dropdown-icon">
                  <ArrowIconDown />
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
