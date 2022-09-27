import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  colors,
  GradientBorderCard,
} from '@zonofi/field-collection-design-system';
import _ from 'lodash';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface RetailerInfoCardProps {
  retailerName: string | undefined;
  retailerAdd: string | undefined;
  mobileNumber: string | undefined;
}

export const RetailerInfoCard: React.FC<RetailerInfoCardProps> = ({
  retailerAdd,
  retailerName,
  mobileNumber,
}) => {
  return (
    <GradientBorderCard
      firstColor={colors.redVioletLinearGradient.firstColor}
      secondColor={colors.redVioletLinearGradient.secondColor}
      borderRadius={10}
      borderWidth={1.5}
      innerCardStyle={styles.innerCard}
      outerCardStyle={styles.outerCard}
    >
      <Text style={styles.sellerName}>
        {_.startCase(_.camelCase(retailerName))}
      </Text>

      {!!retailerAdd && (
        <View style={[styles.rowAlignCenter, styles.marginV2]}>
          <View style={styles.icon}>
            <Icon
              name="location"
              type="evilicon"
              color={colors.white.color}
              size={12}
            />
          </View>
          <Text style={styles.lightText}>{retailerAdd}</Text>
        </View>
      )}

      {!!mobileNumber && (
        <View style={styles.rowAlignCenter}>
          <View style={styles.icon}>
            <Icon
              name="phone"
              type="feather"
              color={colors.white.color}
              size={12}
            />
          </View>
          <Text style={styles.lightText}>{`+91 ${mobileNumber?.replace(
            '091',
            ''
          )}`}</Text>
        </View>
      )}
    </GradientBorderCard>
  );
};

const styles = StyleSheet.create({
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  sellerName: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.mediumAquamarine.color,
  },
  icon: {
    paddingHorizontal: wp(1.7),
    paddingVertical: hp(1),
    marginRight: wp(2),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.chineseBlack.color,
  },
  rowAlignCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  marginV2: { marginVertical: hp(2) },

  innerCard: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    paddingVertical: hp(2),
  },
  outerCard: { marginVertical: hp(1) },
});
