import React from 'react';
import { SchemeTypes } from '../types';
import { getPromotionDetails } from '../helpers';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { Tag } from '../common';
import { StyleProp, View, ViewStyle } from 'react-native';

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
  containerStyle = [],
}) => {
  const offer = promotionType === SchemeTypes.BUYXGETY ? freeQty : discount;
  const { backgroundColor, text, textColor } = getPromotionDetails(
    promotionType,
    baseQty,
    offer
  );
  const icon =
    promotionType === SchemeTypes.BUYXGETY ? (
      <Icon
        name="sale"
        type="material-community"
        color={colors['lightTheme'].lightPurple}
        size={11}
        style={[globalStyles.pR4, globalStyles.mB2]}
      />
    ) : (
      <View style={globalStyles.pR4}>
        <SVGS.FreeItem
          //@ts-ignore
          height={10}
          width={10}
        />
      </View>
    );
  return (
    <Tag
      containerStyle={[containerStyle, { paddingVertical: 2 }]}
      backgroundColor={backgroundColor}
      textColor={textColor}
      text={text}
      iconLeft={icon}
      variant="small"
    />
  );
};
