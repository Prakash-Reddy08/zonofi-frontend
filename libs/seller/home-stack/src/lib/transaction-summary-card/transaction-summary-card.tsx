import { colors } from '@zonofi/seller-design-system';
import { useGetPrincipalLedgerBalanceQuery } from '@zonofi/seller-rtk-store';
import {
  getCurrentFinancialYearDates,
  getFormattedAmount,
} from '@zonofi/seller-utilities';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';

/* eslint-disable-next-line */
export interface TransactionSummaryCardProps {}

export const TransactionSummaryCard: React.FC<
  TransactionSummaryCardProps
> = ({}) => {
  const { data, isLoading } = useGetPrincipalLedgerBalanceQuery({
    workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
    params: {
      partyWorkspaceId: '38336138-8517-43e8-a5bb-8074652d2421',
      fromDate: getCurrentFinancialYearDates()?.fiscalStart,
      toDate: getCurrentFinancialYearDates()?.fiscalEnd,
    },
  });

  const PAY_OR_RECIEVE =
    (data?.closingBalance ?? 0) >= 0 ? Strings.TO_RECEIVE : Strings.TO_PAY;

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(data?.openingBalance)}
        primaryHeader={Strings.OPENG_BALANCE}
        primaryContentLoading={isLoading}
        secondaryHeader={PAY_OR_RECIEVE}
        secondaryContent={getFormattedAmount(data?.closingBalance)}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(data?.creditAmount)}
        primaryHeader={Strings.CREDITED}
        primaryContentColor={colors.crayolaGreen.color}
        secondaryHeader={Strings.DEBITED}
        secondaryContent={getFormattedAmount(data?.debitAmount)}
        secondaryContentColor={colors.venetianRed.color}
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
