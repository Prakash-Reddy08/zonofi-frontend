import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetDaybookSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { DateRange, InviteUserType } from '../types';
import { useEffect } from 'react';
import moment from 'moment';
import { colors, globalStyles } from '../styles';
import { ScrollView, View } from 'react-native';
import { IconInfoBox } from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';

interface InvoiceSummaryProps {
  dateRange: DateRange;
}

export const InvoiceSummary: React.FC<InvoiceSummaryProps> = ({
  dateRange,
}) => {
  const [fetch, response] = useLazyGetDaybookSummaryQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      daybookSummaryRequest: {
        startDate:
          moment(dateRange.startDate).format('YYYY-MM-DD') + ' 00:00:00',
        endDate: moment(dateRange.endDate).format('YYYY-MM-DD') + ' 23:59:59',
        ...(selectedPrincipal?.inviteId && (isSales || isPrincipalOrIsCfa)
          ? { inviteId: selectedPrincipal?.inviteId }
          : []),
      },
    });
  }, [dateRange]);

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
          Icon={<SVGS.SpeedoMeter />}
          headerText={Strings.TOTAL}
          subText={getCalculatedAmount(String(summaryData?.total ?? 0))}
          subTextColor={colors['lightTheme'].primaryTextBlack}
          isLoading={response?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.DebitCash />}
          headerText={Strings.PAID}
          subText={getCalculatedAmount(String(summaryData?.paid ?? 0))}
          subTextColor={colors['lightTheme'].limeGreen}
          isLoading={response?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.CreditCash />}
          headerText={Strings.UNPAID}
          subText={getCalculatedAmount(String(summaryData?.unpaid))}
          subTextColor={colors['lightTheme'].orange}
          isLoading={response?.isLoading}
        />
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={Strings.OVERDUE}
          subText={getCalculatedAmount(String(summaryData?.overdue))}
          subTextColor={colors['lightTheme'].cherryRed}
          isLoading={response?.isLoading}
        />
      </View>
    </ScrollView>
  );
};
