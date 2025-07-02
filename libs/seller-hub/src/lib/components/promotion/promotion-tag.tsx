import React from 'react';
import './promotion-tag.scss';
import { View, Text } from '../../common';
import { SVGS } from '../../assets';
import { getPromotionDetails } from '../../helper';

interface PromotionTagProps {
  promotionType: string;
  promotion?: string;
  minQtyASC?: number;
  freeQtyASC?: number;
}

export const PromotionTag: React.FC<PromotionTagProps> = ({
  promotionType,
  promotion,
  minQtyASC,
  freeQtyASC,
}) => {
  const { icon, text, textColor } = getPromotionDetails(
    promotionType,
    minQtyASC,
    freeQtyASC,
    parseFloat(promotion || '0')
  );

  return (
    <View className="promotion-tag-view">
      <img src={icon} />
      <Text className={`promotion-tag-view-text font-medium ${textColor}`}>
        {text}
      </Text>
    </View>
  );
};
