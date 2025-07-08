import React from 'react';
import './order-details.scss';
import { TouchableOpacity, Text } from '../../common';

interface AddDiscountProps {
  showDot?: boolean;
  onPress?: () => void;
}

export const AddDiscount: React.FC<AddDiscountProps> = ({
  showDot = false,
  onPress,
}) => {
  return (
    <>
      {showDot && (
        <Text className="order-details-promotions-separator">{`•`}</Text>
      )}
      <TouchableOpacity
        className="order-details-promotions-discount-view"
        onPress={onPress}
      >
        <Text className="order-details-promotions-discount font-medium">{` + Discount`}</Text>
      </TouchableOpacity>
    </>
  );
};
