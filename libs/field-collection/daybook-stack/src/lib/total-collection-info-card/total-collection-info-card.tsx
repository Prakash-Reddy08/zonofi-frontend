import {
  colors,
  GradientBorderCard,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  PaymentMedium,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { AmountCollectedInfoBox } from '../amount-collected-info-box/amount-collected-info-box';
import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  getTeamMember,
  store,
  useGetPaymentsByTeamMemberMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface TotalCollectionInfoCardProps {
  selectedDate: string;
}

export const TotalCollectionInfoCard: React.FC<
  TotalCollectionInfoCardProps
> = ({ selectedDate }) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [fetch, response] = useGetPaymentsByTeamMemberMutation();
  const teamMember = getTeamMember(store.getState());

  React.useEffect(() => {
    if (!isLoading) {
      ref1?.current?.show();
      setIsLoading(false);
    } else {
      ref1?.current?.hide();
      setIsLoading(true);
    }
  }, [response.isLoading]);

  React.useEffect(() => {
    if (teamMember && teamMember?.senderWorkspace?.id) {
      fetch({
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
  }, [selectedDate]);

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
              (response?.data?.totalAmount || 0)?.toLocaleString()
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
          amount={_.sumBy(
            response?.data?.payments?.filter(
              (x) =>
                x.paymentMode === PaymentMedium.ONLINE ||
                x.paymentMode === PaymentMedium.UPI
            ),
            'amount'
          )}
          isLoading={isLoading}
          paymentMethod="online"
        />
        <AmountCollectedInfoBox
          amount={_.sumBy(
            response?.data?.payments?.filter(
              (x) => x.paymentMode === PaymentMedium.CASH
            ),
            'amount'
          )}
          isLoading={isLoading}
          paymentMethod="cash"
        />
        <AmountCollectedInfoBox
          amount={_.sumBy(
            response?.data?.payments?.filter(
              (x) => x.paymentMode === PaymentMedium.CHEQUE
            ),
            'amount'
          )}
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
