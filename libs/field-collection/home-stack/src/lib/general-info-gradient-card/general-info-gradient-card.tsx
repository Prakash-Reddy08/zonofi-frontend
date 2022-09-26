import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  colors,
  GradientBorderCard,
  IconInfoCard,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import React, { useRef } from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface GeneralInfoGradientCardProps {
  sellerName: string;
  outstandingAmount: number;
  invoices: number;
  customers: number;
  isLoading: boolean;
  navigate: () => void;
}

export const GeneralInfoGradientCard: React.FC<
  GeneralInfoGradientCardProps
> = ({
  sellerName,
  customers,
  invoices,
  isLoading,
  outstandingAmount,
  navigate,
}) => {
  const ref1 = useRef<ShimmerTextRefObject>(null);
  const ref2 = useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!isLoading) {
      ref1.current?.show();
      ref2.current?.show();
    } else {
      ref1.current?.hide();
      ref2.current?.hide();
    }
  }, [isLoading]);

  return (
    <GradientBorderCard
      firstColor={colors.redVioletLinearGradient.firstColor}
      secondColor={colors.redVioletLinearGradient.secondColor}
      borderRadius={10}
      borderWidth={1.5}
      innerCardStyle={styles.cardContainer}
      outerCardStyle={styles.outerCard}
    >
      <ShimmerText ref={ref1} text={sellerName} textStyle={styles.sellerName} />
      <Divider style={styles.divider} />
      <View style={styles.middleContainer}>
        <View style={styles.flexColumn}>
          <ShimmerText
            ref={ref2}
            text={Strings.AMOUNT_RUPPES.replace(
              'X',
              outstandingAmount.toLocaleString()
            )}
            textStyle={styles.outstandingAmount}
          />
          <Text style={styles.totalOutStandingAmount}>
            {Strings.TOTAL_OUTSTANDING_AMOUNT}
          </Text>
        </View>
        {/* <TouchableOpacity onPress={navigate} style={styles.sideContainer}>
          <Text style={styles.viewAll}>{Strings.VIEW_ALL}</Text>
          <Icon
            name="arrow-circle-right"
            type="font-awesome"
            color="white"
            size={12}
          />
        </TouchableOpacity> */}
      </View>
      <Divider style={styles.divider} />
      <View style={styles.infoContainer}>
        <IconInfoCard
          header={invoices.toLocaleString()}
          subheader={Strings.NUMBER_INVOICES}
          iconName="document-text-outline"
          iconType="ionicon"
          isLoading={isLoading}
          iconContainerStyle={{ marginLeft: -wp(1) }}
          containerStyle={{ flex: 1, paddingRight: wp(3) }}
        />
        <Divider style={styles.verticalDivider} />
        <IconInfoCard
          header={customers.toLocaleString()}
          subheader={Strings.NUMBER_CUSTOMERS}
          iconName="user-o"
          iconType="font-awesome"
          isLoading={isLoading}
          containerStyle={{ flex: 1, paddingLeft: wp(3) }}
        />
      </View>
    </GradientBorderCard>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
  cardContainer: {
    flexDirection: 'column',
  },
  sellerName: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
    paddingBottom: hp(1.5),
  },
  divider: { backgroundColor: colors.slateGrey.color },
  middleContainer: {
    flexDirection: 'row',
    paddingVertical: hp(2),
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  flexColumn: { flexDirection: 'column' },
  outstandingAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 40,
    color: colors.white.color,
  },
  totalOutStandingAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  sideContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: wp(0.5),
  },
  viewAll: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 10,
    color: colors.white.color,
    paddingRight: wp(1),
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  verticalDivider: {
    backgroundColor: colors.slateGrey.color,
    width: 0.4,
    height: hp(15),
    marginBottom: -hp(1.2),
  },
  outerCard: { marginTop: hp(3), marginBottom: hp(2) },
});
