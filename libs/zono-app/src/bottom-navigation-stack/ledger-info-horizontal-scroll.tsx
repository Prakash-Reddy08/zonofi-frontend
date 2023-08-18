import React, { useEffect, useState } from 'react';

import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import { SVGS } from '../assets';
import { ScrollView } from 'react-native';
import { IconInfoBox } from './icon-info-box';
import { Strings } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetCustomerPartyAccountQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { currencyFormat } from '../helpers';
/* eslint-disable-next-line */
export interface LedgerInfoScrollProps {}

interface LedgerSummaryResponse {
  openingBalance?: number;
  openingBalanceType?: string;
  closingBalance?: number;
  closingBalanceType?: string;
  creditAmount?: number;
  debitAmount?: number;
}

export const LedgerInfoScroll: React.FC<LedgerInfoScrollProps> = ({}) => {
  const [data, setData] = useState<LedgerSummaryResponse>(null);
  const [fetchLedgerSummary, summaryResponse] =
    useLazyGetCustomerPartyAccountQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getCurrentFinancialYearDates = (format: string) => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment().month('April').startOf('month').format(format);
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format(format);
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format(format);
      thisFiscalEnd = moment().month('March').endOf('month').format(format);
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  useEffect(() => {
    fetchLedgerSummary({
      sellerWorkspaceId:
        selectedPrincipal.principalWorkspaceId ||
        '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
      inviteId:
        selectedPrincipal.inviteId || '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
      startDate: getCurrentFinancialYearDates('YYYY-MM-DD')?.thisFiscalStart,
      endDate: getCurrentFinancialYearDates('YYYY-MM-DD')?.thisFiscalEnd,
    });
  }, []);

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = _.first(summaryResponse?.data?.customers);
      setData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
      });
    }
  }, [summaryResponse]);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <IconInfoBox
        Icon={<SVGS.SpeedoMeter />}
        headerText={Strings.CREDIT_LIMIT}
        subText={'0'}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText={
          data?.creditAmount > data?.debitAmount
            ? Strings.TO_PAY
            : Strings.TO_RECEIVE
        }
        subText={String(
          currencyFormat.format(
            isNaN(Math.abs(data?.closingBalance))
              ? 0
              : Math.abs(data?.closingBalance)
          )
        )}
        subTextColor={colors['lightTheme'].cherryRed}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.OpeningBalance />}
        headerText={Strings.OPEN_BALN}
        subText={String(
          currencyFormat.format(
            isNaN(Math.abs(data?.openingBalance))
              ? 0
              : Math.abs(data?.openingBalance)
          )
        )}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.CreditCash />}
        headerText={Strings.CREDIT_AMT}
        subText={String(
          currencyFormat.format(
            isNaN(data?.creditAmount) ? 0 : data?.creditAmount
          )
        )}
        subTextColor={colors['lightTheme'].tangerine}
        isLoading={summaryResponse?.isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText={Strings.DEBIT_AMT}
        subText={String(
          currencyFormat.format(
            isNaN(data?.debitAmount) ? 0 : data?.debitAmount
          )
        )}
        subTextColor={colors['lightTheme'].cashyGreen}
        isLoading={summaryResponse?.isLoading}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
