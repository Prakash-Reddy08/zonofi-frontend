import { colors } from '@zonofi/seller-design-system';
import {
  getUserData,
  useGetPrincipalLedgerBalanceQuery,
} from '@zonofi/seller-rtk-store';
import {
  getCurrentFinancialYearDates,
  useSellerAppSelector,
} from '@zonofi/seller-utilities';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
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
      fromDate: getCurrentFinancialYearDates()?.thisFiscalStart,
      toDate: getCurrentFinancialYearDates()?.thisFiscalEnd,
    },
  });

  const formatAmount = (amt: number) => {
    return Strings.AMOUNT_RUPPES.replace('X', amt.toLocaleString());
  };

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={formatAmount(Math.abs(data?.openingBalance ?? 0))}
        primaryHeader={Strings.OPENG_BALANCE}
        primaryContentLoading={isLoading}
        secondaryHeader={
          data?.closingBalance ?? 0 >= 0 ? Strings.TO_RECEIVE : Strings.TO_PAY
        }
        secondaryContent={formatAmount(Math.abs(data?.closingBalance ?? 0))}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={formatAmount(data?.creditAmount ?? 0)}
        primaryHeader={Strings.CREDITED}
        primaryContentColor={colors.crayolaGreen.color}
        secondaryHeader={Strings.DEBITED}
        secondaryContent={formatAmount(data?.debitAmount ?? 0)}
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
