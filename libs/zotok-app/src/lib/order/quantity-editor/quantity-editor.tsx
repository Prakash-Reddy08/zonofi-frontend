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
}

export const QuantityEditorCard: React.FC<QuantityEditorCardProps> = ({
  quantity,
  price,
  onQuantityChange,
  onInputBlur,
  onMinusPress,
  onPlusPress,
  onRemovePress,
}) => {
  return (
    <View className="order-product-price-view">
      {!isUndefined(price) && (
        <Text className="order-product-price-view-text font-medium">
          {getFormattedAmount(((quantity ?? 1) * Number(price)) / 100)}
        </Text>
      )}

      <View className="item-add-minus-view">
        <TouchableOpacity className="item-minus-view" onPress={onMinusPress}>
          <img src={SVGS.MinusIcon} />
        </TouchableOpacity>

        <input
          type="text"
          className="item-quantity-input font-semibold"
          value={quantity?.toString()}
          onChange={(e) => onQuantityChange?.(Number(e.target.value))}
          onBlur={onInputBlur}
        />

        <TouchableOpacity className="item-plus-view" onPress={onPlusPress}>
          <img src={SVGS.PlusIcon} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity className="item-remove-view" onPress={onRemovePress}>
        <img src={SVGS.DeleteIcon} />
      </TouchableOpacity>
    </View>
  );
};
