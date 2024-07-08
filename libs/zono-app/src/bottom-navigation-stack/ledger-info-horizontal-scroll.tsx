import React, { useEffect, useState } from 'react';

import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { ScrollView, View } from 'react-native';
import { IconInfoBox } from './icon-info-box';
import { Strings } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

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
    return isNaN(Math.abs(value)) ? '0 ' : Math.abs(value).toString();
  };

  useEffect(() => {
    fetchLedgerSummary({
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      inviteId: selectedPrincipal.inviteId,
      startDate: moment().subtract(30, 'days').format('YYYY-MM-DD'),
      endDate: moment().endOf('day').add(1, 'days').format('YYYY-MM-DD'),
      includeOpeningBalance: true,
    });
  }, [selectedPrincipal]);

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = _.first(summaryResponse?.data?.customers);
      setData({
        openingBalance: customer?.openingBalance || 0,
        creditAmount: customer?.totalCredit || 0,
        debitAmount: customer?.totalDebit || 0,
        closingBalance: customer?.closingBalance || 0,
        creditLimit: customer?.creditLimit || 0,
        outStandingBalance: customer.outStandingBalance || 0,
      });
    }
  }, [summaryResponse]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      scrollEnabled={true}
    >
      <View
        style={[
          globalStyles.pV10,
          globalStyles.mR12,
          globalStyles.mL4,
          globalStyles.flexRow,
        ]}
      >
        <IconInfoBox
          Icon={<SVGS.SpeedoMeter />}
          headerText={Strings.CREDIT_LIMIT}
          subText={getCalculatedAmount(getFormattedString(data?.creditLimit))}
          subTextColor={colors['lightTheme'].textPrimary}
          isLoading={false}
        />
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={
            data?.outStandingBalance <= 0
              ? Strings.OUTSTANDING_AMOUNT
              : Strings.TO_RECEIVE
          }
          subText={getCalculatedAmount(
            getFormattedString(data?.outStandingBalance)
          )}
          subTextColor={
            data?.outStandingBalance <= 0
              ? colors['lightTheme'].cherryRed
              : colors['lightTheme'].limeGreen
          }
          isLoading={false}
        />
        <IconInfoBox
          Icon={<SVGS.CreditCash />}
          headerText={Strings.CREDIT_AMT}
          subText={getCalculatedAmount(getFormattedString(data?.creditAmount))}
          subTextColor={colors['lightTheme'].darkYellow}
          isLoading={false}
        />
        <IconInfoBox
          Icon={<SVGS.DebitCash />}
          headerText={Strings.DEBIT_AMT}
          subText={getCalculatedAmount(getFormattedString(data?.debitAmount))}
          subTextColor={colors['lightTheme'].cashyGreen}
          isLoading={false}
        />
        <IconInfoBox
          Icon={<SVGS.OpeningBalance />}
          headerText={Strings.OPEN_BALN}
          subText={getCalculatedAmount(
            getFormattedString(data?.openingBalance)
          )}
          subTextColor={colors['lightTheme'].textPrimary}
          isLoading={false}
        />
      </View>
    </ScrollView>
  );
};
