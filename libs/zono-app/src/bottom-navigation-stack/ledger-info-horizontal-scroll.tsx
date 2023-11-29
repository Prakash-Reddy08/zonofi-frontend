import React, { useEffect, useState } from 'react';

import { colors } from '../styles';
import { SVGS } from '../assets';
import { ScrollView } from 'react-native';
import { IconInfoBox } from './icon-info-box';
import { Strings } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { currencyFormat } from '../helpers';
import moment from 'moment';

/* eslint-disable-next-line */
export interface LedgerInfoScrollProps {}

interface LedgerSummaryResponse {
  openingBalance?: number;
  openingBalanceType?: string;
  outStandingBalance?: number;
  closingBalance?: number;
  closingBalanceType?: string;
  creditAmount?: number;
  debitAmount?: number;
  creditLimit?: number;
}

export const LedgerInfoScroll: React.FC<LedgerInfoScrollProps> = () => {
  const [data, setData] = useState<LedgerSummaryResponse>(null);
  const [fetchLedgerSummary, summaryResponse] =
    useGetCustomerInvoicesMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getFormattedString = (value: number) => {
    return currencyFormat
      .format(isNaN(Math.abs(value)) ? 0 : Math.abs(value))
      .toString();
  };

  useEffect(() => {
    fetchLedgerSummary({
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      inviteId: selectedPrincipal.inviteId,
      startDate: moment().startOf('M').format('YYYY-MM-DD'),
      endDate: moment().endOf('M').format('YYYY-MM-DD'),
      includeOpeningBalance: true,
    });
  }, [selectedPrincipal]);

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = _.first(summaryResponse?.data?.customers);
      setData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
        creditLimit: customer?.creditLimit,
        outStandingBalance: customer?.outStandingBalance,
      });
    }
  }, [summaryResponse]);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <IconInfoBox
        Icon={<SVGS.OpeningBalance />}
        headerText={Strings.OPEN_BALN}
        subText={getFormattedString(data?.openingBalance)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText={
          data?.outStandingBalance <= 0 ? Strings.TO_PAY : Strings.TO_RECEIVE
        }
        subText={getFormattedString(data?.outStandingBalance)}
        subTextColor={colors['lightTheme'].cherryRed}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.CreditCash />}
        headerText={Strings.CREDIT_AMT}
        subText={getFormattedString(data?.creditAmount)}
        subTextColor={colors['lightTheme'].tangerine}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText={Strings.DEBIT_AMT}
        subText={getFormattedString(data?.debitAmount)}
        subTextColor={colors['lightTheme'].cashyGreen}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.SpeedoMeter />}
        headerText={Strings.CREDIT_LIMIT}
        subText={getFormattedString(data?.creditLimit)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={summaryResponse?.isLoading}
      />
    </ScrollView>
  );
};
