import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { IconInfoBox } from '../../bottom-navigation-stack';
import { SVGS } from '../../assets';
import { DEFAULT_DATE_RANGE_MAP } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { getCalculatedAmount } from '@zonofi/common';
import {
  useGetCustomerInvoicesMutation,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  getIsDistributorFlow,
  useGetLoggedInUserType,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  ListFilterKeys,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { InviteUserType } from '../../types';
import { isEmpty } from 'lodash';
import { getSelectedFilterIds } from '../../smart-filter';
import { Strings } from '../../locales';

interface LedgerSummaryProps {}

export const LedgerSummary: React.FC<LedgerSummaryProps> = () => {
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const loggedInUserType = useGetLoggedInUserType();
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;
  const isConditionTrue = isDistributorFlow && isPrincipalOrIsCfa;
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER),
  );
  useEffect(() => {
    const transactionIds = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.LedgerTransaction,
    );

    const dateRange =
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.LEDGER];
    fetchSummary({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? workspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange?.startDate?.toISOString()).format(
        'YYYY-MM-DD',
      ),
      endDate: moment(dateRange?.endDate?.toISOString()).format('YYYY-MM-DD'),
      filter: !isEmpty(transactionIds)
        ? JSON.stringify({
            transactionType: transactionIds,
          })
        : '',
      includeOpeningBalance: true,
    });
  }, [appliedFilters]);

  const summaryData = summaryResponse?.data?.customers[0];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        style={[
          summaryResponse?.isLoading ? globalStyles.pV14 : globalStyles.pV6,
          globalStyles.mR12,
          globalStyles.mL4,
          globalStyles.flexRow,
        ]}
      >
        <IconInfoBox
          Icon={<SVGS.SpeedoMeter />}
          headerText={Strings.CREDIT_LIMIT}
          subText={getCalculatedAmount(
            summaryData?.creditLimit?.toString() || '0',
          )}
          subTextColor={colors['lightTheme'].textPrimary}
          isLoading={summaryResponse?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.OpeningBalance />}
          headerText={Strings.OPEN_BALN}
          subText={getCalculatedAmount(
            summaryData?.openingBalance?.toString() || '0',
          )}
          subTextColor={colors['lightTheme'].textPrimary}
          isLoading={summaryResponse?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.TotalCredit />}
          headerText={Strings.TOTAL_CREDIT}
          subText={getCalculatedAmount(
            (isConditionTrue
              ? summaryData?.totalDebit?.toString()
              : summaryData?.totalCredit?.toString()) || '0',
          )}
          subTextColor={colors['lightTheme'].textPrimary}
          isLoading={summaryResponse?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.DebitCash />}
          headerText={Strings.TOTAL_DEBIT}
          subText={getCalculatedAmount(
            (isConditionTrue
              ? summaryData?.totalCredit?.toString()
              : summaryData?.totalDebit?.toString()) || '0',
          )}
          subTextColor={colors['lightTheme'].cashyGreen}
          isLoading={summaryResponse?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={
            summaryData?.outStandingBalance <= 0 || isConditionTrue
              ? Strings.OUTSTANDING_AMOUNT
              : Strings.TO_RECEIVE
          }
          subText={getCalculatedAmount(
            summaryData?.outStandingBalance?.toString() || '0',
          )}
          subTextColor={
            summaryData?.outStandingBalance <= 0 || isConditionTrue
              ? colors['lightTheme'].cherryRed
              : colors['lightTheme'].limeGreen
          }
          isLoading={summaryResponse?.isLoading}
        />
      </View>
    </ScrollView>
  );
};
