import { fontConfig } from '@zonofi/design-system';
import {
  colors,
  ExpandableCard,
  RoundedGradientIcon,
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import {
  PaymentMedium,
  ShimmerTextRefObject,
  Strings,
  SummaryCardType,
} from '@zonofi/helpers';
import _ from 'lodash';
import React from 'react';

import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ItemSummaryCard } from '../item-summary-card/item-summary-card';

/* eslint-disable-next-line */
export interface SummaryCardProps {
  type: 'check-in' | 'cash';
  list?: { type: PaymentMedium; amount: number }[];
  amount?: number;
  shops?: number;
  cardStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  type,
  list,
  amount,
  shops,
  cardStyle,
  isLoading = false,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (isLoading) {
      ref1.current?.hide();
      ref2.current?.hide();
    } else {
      setTimeout(() => {
        ref1.current?.show();
        ref2.current?.show();
      }, 500);
    }
  }, [isLoading]);

  return (
    <ExpandableCard
      sectionStyle={cardStyle}
      left={
        <View>
          <Text style={styles.header}>
            {Strings.TODAYS_TOTAL}
            <Text style={{ ...fontConfig.default.circularStdBold }}>{` ${
              type === SummaryCardType.CASH
                ? Strings.COLLECTION
                : Strings.CHECK_INS
            }`}</Text>
          </Text>
          <View style={styles.amountContainer}>
            <RoundedGradientIcon
              colors={Object.values(colors.mintTealBlueLinearGradient)}
              iconDetails={{
                iconColor: colors.white.color,
                iconName: type === SummaryCardType.CASH ? 'coins' : 'home',
                iconSize: 20,
                iconType:
                  type === SummaryCardType.CASH ? 'font-awesome5' : 'antdesign',
              }}
            />
            {type === SummaryCardType.CHECKIN ? (
              <ShimmerView
                ref={ref1}
                width={wp(30)}
                shimmerStyle={styles.shimmerStyle}
              >
                <Text style={styles.subheaderCheckIn}>
                  <Text style={styles.shop}>{`${shops} `}</Text>
                  {Strings.SHOPS}
                </Text>
              </ShimmerView>
            ) : (
              <ShimmerText
                textStyle={styles.subheader}
                text={Strings.AMOUNT_RUPPES.replace('X', amount?.toString())}
                ref={ref2}
                width={wp(30)}
                shimmerStyle={styles.shimmerStyle}
              />
            )}
          </View>
        </View>
      }
      list={
        !_.isUndefined(list) && !_.isEmpty(list)
          ? list?.map((val, index, array) => {
            (
              <ItemSummaryCard
                key={index}
                amount={val.amount}
                array={array}
                index={index}
                type={val.type}
              />
            )})
          : null
      }
    />
  );
};

const styles = StyleSheet.create({
  header: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  amountContainer: { flexDirection: 'row', marginTop: hp(1.5) },
  subheader: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 34,
    color: colors.white.color,
    paddingLeft: wp(3),
  },
  subheaderCheckIn: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: wp(3),
  },
  shop: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 34,
  },
  shimmerStyle: { height: hp(4), marginLeft: wp(3) },
});
