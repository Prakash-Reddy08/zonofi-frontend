import {
  colors,
  GradientBorderCard,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  getCurrentFinancialYearDates,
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
import _ from 'lodash';
import {
  getTeamMember,
  useGetPendingInvoicesMutation,
  useAppSelector,
} from '@zonofi/zono-money-store';

interface PendingInvoicesSummaryCardProps {
  selectedDate: string;
}

export const PendingInvoicesSummaryCard: React.FC<
  PendingInvoicesSummaryCardProps
> = ({ selectedDate }) => {
  const [fetch, response] = useGetPendingInvoicesMutation();
  const teamMember = useAppSelector(getTeamMember);
  const ref1 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!response.isLoading) {
      ref1?.current?.show();
    } else {
      ref1?.current?.hide();
    }
  }, [response.isLoading]);

  React.useEffect(() => {
    if (teamMember) {
      fetch({
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        teamMemberId: teamMember?.id,
        startDate: `${
          getCurrentFinancialYearDates()?.thisFiscalStart
        } 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
        type: 'S',
      });
    }
  }, [teamMember, selectedDate]);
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
              (
                response?.data?.summary?.totalInvoicesAmount || 0
              )?.toLocaleString()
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
          amount={response?.data?.summary?.totalPaidInvoiceAmount || 0}
          paymentMethod="Paid Invoice Amount"
          isLoading={response?.isLoading}
        />
        <AmountCollectedInfoBox
          amount={response?.data?.summary?.totalUnpaidInvoiceAmount || 0}
          paymentMethod="Unpaid Invoice Amount"
          isLoading={response?.isLoading}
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
