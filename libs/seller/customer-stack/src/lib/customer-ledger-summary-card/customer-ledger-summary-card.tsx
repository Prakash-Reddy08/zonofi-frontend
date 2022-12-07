import { colors } from '@zonofi/seller-design-system';
import { DividerSplitDataItem } from '@zonofi/seller-home-stack';
import {
  getCurrentFinancialYearDates,
  getFormattedAmount,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { areNil, Strings } from '@zonofi/zono-money-helpers';
import { View, StyleSheet } from 'react-native';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import {
  getCustomerInvoiceItemData,
  getWorkspaceId,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';

/* eslint-disable-next-line */
export interface CustomerLedgerSummaryCardProps {
  dateFilterDates: { startDate: string; endDate: string };
}

export const CustomerLedgerSummaryCard: React.FC<
  CustomerLedgerSummaryCardProps
> = ({ dateFilterDates }) => {
  const [fetch, response] = useGetCustomerInvoicesMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customer = useAppSelector(getCustomerInvoiceItemData);

  React.useEffect(() => {
    if (!areNil([workspaceId, customer?.inviteId])) {
      fetch({
        sellerWorkspaceId: workspaceId,
        inviteId: customer?.inviteId,
        startDate: dateFilterDates.startDate,
        endDate: dateFilterDates.endDate,
      });
    }
  }, [workspaceId, customer?.inviteId, dateFilterDates]);

  const customerDetails = response.data?.customers[0];
  const PAY_OR_RECIEVE =
    (customerDetails?.closingBalance ?? 0) >= 0
      ? Strings.TO_RECEIVE
      : Strings.TO_PAY;

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(customerDetails?.openingBalance)}
        primaryHeader={Strings.OPENG_BALANCE}
        // primaryContentLoading={response?.isLoading}
        secondaryHeader={PAY_OR_RECIEVE}
        secondaryContent={getFormattedAmount(customerDetails?.closingBalance)}
        // secondaryContentLoading={response.isLoading}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(customerDetails?.totalCredit)}
        primaryHeader={Strings.CREDITED}
        primaryContentColor={colors.crayolaGreen.color}
        // primaryContentLoading={response?.isLoading}
        secondaryHeader={Strings.DEBITED}
        secondaryContent={getFormattedAmount(customerDetails?.totalDebit)}
        secondaryContentColor={colors.venetianRed.color}
        // secondaryContentLoading={response.isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hvp(10),
    borderRadius: 6,
  },
});

export default CustomerLedgerSummaryCard;
