import {
  colors,
  fontConfig,
  LinearGradientCard,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PromoCardProps {}

// eslint-disable-next-line no-empty-pattern
export const PromoCard: React.FC<PromoCardProps> = ({}) => {
  return (
    <LinearGradientCard
      colors={[
        colors.promoCardColors.firstColor,
        colors.promoCardColors.secondColor,
      ]}
      start={{ x: 1, y: 1 }}
      end={{ x: 0, y: 1 }}
      cardStyle={styles.cardStyle}
    >
      <View style={styles.textContainerStyle}>
        <Text style={styles.textStyle}>{Strings.HOME_PROMO_MSG}</Text>
      </View>
      <View>
        <SvgAsset SVGComponent={SVGS.Promo} height={131} width={132} />
      </View>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(4),
    marginVertical: hp(2),
    width: wp(90),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textStyle: {
    marginVertical: hp(3),
    fontSize: 16,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  textContainerStyle: { width: wp(48) },
});
export default PromoCard;
