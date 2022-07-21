import {
  colors,
  GradientBorderCard,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { AmountCollectedInfoBox } from '../amount-collected-info-box/amount-collected-info-box';
import { fontConfig } from '@zonofi/design-system';

/* eslint-disable-next-line */
export interface TotalCollectionInfoCardProps {}

export const TotalCollectionInfoCard: React.FC<
  TotalCollectionInfoCardProps
> = () => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const DUMMY_DATA = {
    totalCollectionAmount: 39000,
    online: 32490,
    cash: 54900,
    cheque: 32490,
  };

  React.useEffect(() => {
    setTimeout(() => {
      ref1?.current?.show();
      setIsLoading(false);
    }, 800);
  }, []);
  return (
    <GradientBorderCard
      firstColor={colors.redVioletLinearGradient.firstColor}
      secondColor={colors.redVioletLinearGradient.secondColor}
      borderRadius={10}
      borderWidth={1.5}
      innerCardStyle={styles.cardContainer}
      outerCardStyle={styles.outerCard}
    >
      <View style={styles.collectionContainer}>
        <View style={styles.flexColumn}>
          <ShimmerText
            ref={ref1}
            text={Strings.AMOUNT_RUPPES.replace(
              'X',
              DUMMY_DATA.totalCollectionAmount.toLocaleString()
            )}
            textStyle={styles.regular40}
          />
          <Text style={styles.regular14}>{Strings.TOTAL_COLLECTION}</Text>
        </View>
        <RoundedGradientIcon
          colors={Object.values(colors.mintTealBlueLinearGradient)}
          iconDetails={{
            iconColor: colors.white.color,
            iconName: 'coins',
            iconSize: 20,
            iconType: 'font-awesome5',
          }}
        />
      </View>
      <Divider style={styles.divider} />
      <View style={styles.amountInfoContainer}>
        <AmountCollectedInfoBox
          amount={DUMMY_DATA.online}
          isLoading={isLoading}
          paymentMethod="online"
        />
        <AmountCollectedInfoBox
          amount={DUMMY_DATA.cash}
          isLoading={isLoading}
          paymentMethod="cash"
        />
        <AmountCollectedInfoBox
          amount={DUMMY_DATA.cheque}
          isLoading={isLoading}
          paymentMethod="cheque"
        />
      </View>
    </GradientBorderCard>
  );
};

const styles = StyleSheet.create({
  outerCard: { marginTop: hp(3) },
  cardContainer: {
    flexDirection: 'column',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  collectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
  },
  amountInfoContainer: { flexDirection: 'row', justifyContent: 'space-evenly' },
  flexColumn: { flexDirection: 'column' },
  regular40: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 40,
    color: colors.white.color,
  },
  regular14: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.slateGrey.color,
    height: 1,
    marginTop: hp(1.5),
  },
});
