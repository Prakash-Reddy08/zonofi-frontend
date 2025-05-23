import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { SVGS } from '../assets';
import { Tag } from '../common';
import { getPromotionDetails } from '../helpers';
import { globalStyles } from '../styles';
import { ProductCardType, SchemeTypes } from '../types';

interface PromotionTagProps {
  promotionType: string;
  baseQty: number;
  freeQty: number;
  discount: number;
  containerStyle?: StyleProp<ViewStyle>;
  promotionName?: string;
  productType?: ProductCardType;
}

export const PromotionTag: React.FC<PromotionTagProps> = ({
  promotionType,
  baseQty,
  freeQty,
  discount,
  containerStyle = [],
  promotionName = '',
  productType = ProductCardType.CATALOGUE,
}) => {
  const offer = promotionType === SchemeTypes.BUYXGETY ? freeQty : discount;
  const { backgroundColor, text, textColor } = getPromotionDetails(
    promotionType,
    baseQty,
    offer,
    999999,
    promotionName
  );
  const icon = (
    <View style={styles.icon}>
      {productType === ProductCardType.ORDER ? (
        <SVGS.DiscountOfferGreen />
      ) : productType !== ProductCardType.CATALOGUE ? (
        <SVGS.PromotionPurple />
      ) : promotionType === SchemeTypes.BUYXGETY ? (
        <SVGS.FreeOffer />
      ) : (
        <SVGS.DiscountOfferGreen />
      )}
    </View>
  );

  return (
    <Tag
      containerStyle={[containerStyle]}
      backgroundColor={backgroundColor}
      textColor={textColor}
      text={text}
      iconLeft={icon}
      variant="small"
      iconStyle={styles.tagIcon}
      font={[globalStyles.ttHovesMedium12, globalStyles.lineHeight16]}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    paddingRight: 2,
    paddingHorizontal: 0,
    marginLeft: -1,
  },
  tagIcon: {
    paddingTop: 0,
  },
});
