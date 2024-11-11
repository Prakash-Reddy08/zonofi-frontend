import {
  getAppliedFilters,
  getSelectedFilterIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ListInputItemOptions,
  store,
  useAppSelector,
  useLazyGetPaymentDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { DateRangeInString } from '../types';
import { useEffect } from 'react';
import moment from 'moment';
import { colors, globalStyles } from '../styles';
import { ScrollView, View } from 'react-native';
import { IconInfoBox } from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';

interface PaymentSummaryProps {
  dateRange: DateRangeInString;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  dateRange,
}) => {
  const [fetch, response] = useLazyGetPaymentDetailsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const isLoading = response?.isLoading || response?.isFetching;
  //   handlers
  const getPaymentsDetailsData = () => {
    const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
    const status = getSelectedIds(ListInputItemOptions.paymentStatus)[0];
    const requestObj = {
      endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
      startDate: `${moment(dateRange?.startDate).format(
        'YYYY-MM-DD'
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
  }, [dateRange, appliedFilters]);

  const summaryData = response?.data;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[{ overflow: 'visible' }]}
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
            String(summaryData?.successfulPaymentAmount ?? 0)
          )}
          subTextColor={colors['lightTheme'].limeGreen}
          isLoading={isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.CreditCash />}
          headerText={Strings.TOTAL_PENDING_PAYMENTS}
          headerTextStyle={[{ maxWidth: ACTUAL_WIDTH * 0.3 }]}
          subText={getCalculatedAmount(
            String(summaryData?.pendingPaymentAmount)
          )}
          subTextColor={colors['lightTheme'].orange}
          isLoading={isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={Strings.TOTAL_FAILED_PAYMENTS}
          headerTextStyle={[{ maxWidth: ACTUAL_WIDTH * 0.3 }]}
          subText={getCalculatedAmount(
            String(summaryData?.failedPaymentAmount)
          )}
          subTextColor={colors['lightTheme'].cherryRed}
          isLoading={isLoading}
        />
      </View>
    </ScrollView>
  );
};
