import React from 'react';
import { SchemeTypes } from '../types';
import { getPromotionDetails } from '../helpers';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { colors } from '../styles';
import { Tag } from '../common';
import { StyleProp, ViewStyle } from 'react-native';

interface PromotionTagProps {
  promotionType: string;
  baseQty: number;
  freeQty: number;
  discount: number;
  containerStyle?: StyleProp<ViewStyle>;
}

export const PromotionTag: React.FC<PromotionTagProps> = ({
  promotionType,
  baseQty,
  freeQty,
  discount,
  containerStyle = []
}) => {
  const offer = promotionType === SchemeTypes.BUYXGETY ? freeQty : discount;
  const { backgroundColor, text, textColor } = getPromotionDetails(
    promotionType,
    baseQty,
    offer
  );
  const icon =
    promotionType === SchemeTypes.BUYXGETY ? (
      <SVGS.FreeItem />
    ) : (
      <Icon
        name="sale"
        type="material-community"
        color={colors['lightTheme'].burntUmber}
      />
    );
  return (
    <Tag
      containerStyle={containerStyle}
      backgroundColor={backgroundColor}
      textColor={textColor}
      text={text}
      iconLeft={icon}
      variant="small"
    />
  );
};
