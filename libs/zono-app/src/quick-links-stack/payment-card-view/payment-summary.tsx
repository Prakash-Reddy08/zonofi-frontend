import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { getCalculatedAmount } from '@zonofi/common';
import {
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  store,
  useAppSelector,
  useLazyGetPaymentDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SVGS } from '../../assets';
import { IconInfoBox } from '../../bottom-navigation-stack';
import { ACTUAL_WIDTH, DEFAULT_DATE_RANGE_MAP } from '../../constants';
import { getSelectedFilterIds } from '../../smart-filter';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';

interface PaymentSummaryProps {}

export const PaymentSummary: React.FC<PaymentSummaryProps> = () => {
  const [fetch, response] = useLazyGetPaymentDetailsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PAYMENTS),
  );

  const isLoading = response?.isLoading || response?.isFetching;
  //   handlers
  const getPaymentsDetailsData = () => {
    const dateRange =
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.PAYMENTS];

    const status = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.PaymentStatus,
    )[0];
    const requestObj = {
      endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
      startDate: `${moment(dateRange?.startDate).format(
        'YYYY-MM-DD',
      )} 00:00:00`,

      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      ...(status ? { status } : {}),
      ...(selectedPrincipal?.inviteId
        ? { inviteId: selectedPrincipal?.inviteId }
        : {}),
      includeSettlement: true,
    };
    fetch(requestObj);
  };

  useEffect(() => {
    getPaymentsDetailsData();
  }, [appliedFilters]);

  const summaryData = response?.data;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[globalStyles.overflowVisible]}
    >
      <View
        style={[
          globalStyles.pV10,
          globalStyles.mR12,
          globalStyles.mL2,
          globalStyles.flexRow,
        ]}
      >
        <IconInfoBox
          Icon={<SVGS.DebitCash />}
          headerText={Strings.TOTAL_SUCCESS_PAYMENTS}
          headerTextStyle={[{ maxWidth: ACTUAL_WIDTH * 0.3 }]}
          subText={getCalculatedAmount(
            String(summaryData?.successfulPaymentAmount ?? 0),
          )}
          subTextColor={colors['lightTheme'].limeGreen}
          isLoading={isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.CreditCash />}
          headerText={Strings.TOTAL_PENDING_PAYMENTS}
          headerTextStyle={[{ maxWidth: ACTUAL_WIDTH * 0.3 }]}
          subText={getCalculatedAmount(
            String(summaryData?.pendingPaymentAmount),
          )}
          subTextColor={colors['lightTheme'].orange}
          isLoading={isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={Strings.TOTAL_FAILED_PAYMENTS}
          headerTextStyle={[{ maxWidth: ACTUAL_WIDTH * 0.3 }]}
          subText={getCalculatedAmount(
            String(summaryData?.failedPaymentAmount),
          )}
          subTextColor={colors['lightTheme'].cherryRed}
          isLoading={isLoading}
        />
      </View>
    </ScrollView>
  );
};
