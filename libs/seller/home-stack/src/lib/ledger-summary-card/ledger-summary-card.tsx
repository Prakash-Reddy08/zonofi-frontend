import { PartyLedgerDetailsHeader } from '@zonofi/seller-components';
import { colors } from '@zonofi/seller-design-system';
import { useLazyGetPrincipalLedgerBalanceQuery } from '@zonofi/seller-rtk-store';
import {
  getCurrentFinancialYearDates,
  getFormattedAmount,
} from '@zonofi/seller-utilities';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import { areNil, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';

/* eslint-disable-next-line */
export interface LedgerSummaryCardProps {
  principalId: string;
  workspaceId: string;
}

export const LedgerSummaryCard: React.FC<LedgerSummaryCardProps> = ({
  principalId,
  workspaceId,
}) => {
  const [fetch, response] = useLazyGetPrincipalLedgerBalanceQuery();

  React.useEffect(() => {
    if (!areNil([principalId, workspaceId])) {
      fetch({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: principalId,
          fromDate: getCurrentFinancialYearDates().fiscalStart,
          toDate: getCurrentFinancialYearDates().fiscalEnd,
        },
      });
    }
  }, [principalId, workspaceId]);

  const PAY_OR_RECIEVE =
    (response?.data?.closingBalance ?? 0) >= 0
      ? Strings.TO_RECEIVE
      : Strings.TO_PAY;

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(
          Math.abs(response?.data?.openingBalance ?? 0)
        )}
        primaryHeader={Strings.OPENG_BALANCE}
        // primaryContentLoading={response?.isLoading}
        secondaryHeader={PAY_OR_RECIEVE}
        secondaryContent={getFormattedAmount(
          Math.abs(response?.data?.closingBalance ?? 0)
        )}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={getFormattedAmount(response?.data?.creditAmount)}
        primaryHeader={Strings.CREDITED}
        primaryContentColor={colors.crayolaGreen.color}
        secondaryHeader={Strings.DEBITED}
        secondaryContent={getFormattedAmount(response?.data?.debitAmount)}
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
