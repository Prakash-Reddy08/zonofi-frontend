import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import { IconInfoBox } from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import {
  currencyFormat,
  getFormattedAmount,
  getSelectedFilterIds,
} from '../helpers';
import {
  useGetCustomerInvoicesMutation,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  getAppliedFilters,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { DateRange } from '../types';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';

interface LedgerSummaryProps {
  dateRange: DateRange;
}

export const LedgerSummary: React.FC<LedgerSummaryProps> = ({ dateRange }) => {
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);

  const getFormattedString = (value: number) => {
    return currencyFormat
      .format(isNaN(Math.abs(value)) ? 0 : Math.abs(value))
      .toString();
  };

  useEffect(() => {
    const transactionTypeFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.ledgerTransactionType
    );
    fetchSummary({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      filter:
        transactionTypeFilter.length > 0
          ? JSON.stringify({
              transactionType: transactionTypeFilter,
            })
          : '',
      includeOpeningBalance: true,
    });
  }, [dateRange, appliedFilters]);

  const summaryData = summaryResponse?.data?.customers[0];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[globalStyles.mR12]}
    >
      <IconInfoBox
        Icon={<SVGS.SpeedoMeter />}
        headerText={Strings.CREDIT_LIMIT}
        subText={getFormattedString(summaryData?.creditLimit)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={false}
        containerStyles={{
          minWidth: SCREEN_WIDTH * 0.3,
          width: SCREEN_WIDTH * 0.45,
        }}
      />
      <IconInfoBox
        Icon={<SVGS.OpeningBalance />}
        headerText={Strings.OPEN_BALN}
        subText={getFormattedString(summaryData?.openingBalance)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={false}
        containerStyles={{
          minWidth: SCREEN_WIDTH * 0.3,
          width: SCREEN_WIDTH * 0.45,
        }}
      />
      <IconInfoBox
        Icon={<SVGS.TotalCredit />}
        headerText={Strings.TOTAL_CREDIT}
        subText={getFormattedAmount(summaryData?.totalCredit)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={summaryResponse?.isLoading}
        containerStyles={{
          minWidth: SCREEN_WIDTH * 0.3,
          width: SCREEN_WIDTH * 0.45,
        }}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText={Strings.TOTAL_DEBIT}
        subText={getFormattedAmount(summaryData?.totalDebit)}
        subTextColor={colors['lightTheme'].cashyGreen}
        isLoading={summaryResponse?.isLoading}
        containerStyles={{
          minWidth: SCREEN_WIDTH * 0.3,
          width: SCREEN_WIDTH * 0.45,
        }}
      />
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText={
          summaryData?.outStandingBalance <= 0
            ? Strings.OUTSTANDING_AMOUNT
            : Strings.TO_RECEIVE
        }
        subText={getFormattedString(summaryData?.outStandingBalance)}
        subTextColor={colors['lightTheme'].cherryRed}
        isLoading={summaryResponse?.isLoading}
        containerStyles={{
          width: SCREEN_WIDTH * 0.56,
        }}
      />
    </ScrollView>
  );
};
