import { colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvoiceItemData,
  getDateFilters,
  getWorkspaceId,
  SelectedDateFilterType,
  useLazyGetPaymentDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import PaymentSummaryCardDetails from '../payment-summary-card-details/payment-summary-card-details';
interface PaymentSummaryCardProps {
  ContentLoading?: boolean;
}
export const PaymentSummaryCard: React.FC<PaymentSummaryCardProps> = ({
  ContentLoading = false,
}) => {
  const [request, response] = useLazyGetPaymentDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const dateFilterDates =
    useAppSelector(getDateFilters)[SelectedDateFilterType.PAYMENT];

  useEffect(() => {
    request({
      pageNo: 1,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      includeSettlement: true,
      inviteIds: customerItem?.inviteId,
      startDate: dateFilterDates.startDate,
      endDate: dateFilterDates.endDate,
    });
  }, [request, dateFilterDates]);

  return (
    <View style={styles.container}>
      <PaymentSummaryCardDetails
        amount={response?.data?.pendingPaymentAmount ?? Strings.EMPTY}
        heading={Strings.CASH}
        ContentColor={colors.persianOrange.color}
        ContentLoading={ContentLoading}
      />
      <Divider style={styles.verticalDivider} />
      <PaymentSummaryCardDetails
        amount={response?.data?.pendingPaymentAmount ?? Strings.EMPTY}
        heading={Strings.UPI}
        ContentColor={colors.mayaBlue.color}
        ContentLoading={ContentLoading}
      />
      <Divider style={styles.verticalDivider} />
      <PaymentSummaryCardDetails
        amount={response?.data?.pendingPaymentAmount ?? Strings.EMPTY}
        heading={Strings.CHEQUE}
        ContentColor={colors.munsellGreen.color}
        ContentLoading={ContentLoading}
      />
      <Divider style={styles.verticalDivider} />
      <PaymentSummaryCardDetails
        amount={response?.data?.pendingPaymentAmount ?? Strings.EMPTY}
        heading={Strings.TOTAL}
        ContentColor={colors.white.color}
        ContentLoading={ContentLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    marginHorizontal: wp(2),
    marginVertical: hp(1.5),
    paddingVertical: hp(1),
    borderColor: colors.crayolaGreen.color,
    borderWidth: 1,
  },
  verticalDivider: {
    width: 1,
    height: hvp(40),
    backgroundColor: colors.manatee.opacity10,
  },
});
