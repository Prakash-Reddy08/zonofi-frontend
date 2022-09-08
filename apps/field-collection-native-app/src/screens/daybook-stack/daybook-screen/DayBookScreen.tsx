import React from 'react';
import { DayBookStackNavProps } from '../../../navigation';
import { View, StyleSheet } from 'react-native';
import {
  DayBookSummaryCardType,
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import {
  CalendarCard,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { ScrollView } from 'react-native-gesture-handler';
import moment from 'moment';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { DayBookSummaryCard } from '@zonofi/field-collection-daybook-stack';
import {
  getTeamMember,
  updateFieldCollectionPaymentSummary,
  useGetPaymentsByTeamMemberMutation,
  useLazyGetPendingInvoicesQuery,
} from '@zonofi/store';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
export const DayBookScreen: React.FC<DayBookStackNavProps<'DayBookScreen'>> = ({
  navigation,
}) => {
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const navigateToReportScreen = (screen: string) => {
    switch (screen) {
      case 'Collection':
        //@ts-ignore
        navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
          screen: FIELD_COLLECTION_ROUTES.DAYBOOK_COLLECTION_REPORT_SCREEN,
          params: { selectedDate: selectedDate },
        });
        break;
      case 'PendingInvoices':
        //@ts-ignore
        navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
          screen:
            FIELD_COLLECTION_ROUTES.DAYBOOK_PENDING_INVOICES_REPORT_SCREEN,
          params: { selectedDate: selectedDate },
        });
        break;
    }
  };

  // const [fetchVisits, visitResponse] = useLazyGetVisitsQuery();
  const [fetchPendingInvoices, pendingInvoicesResponse] =
    useLazyGetPendingInvoicesQuery();
  const [fetchPayments, paymentsResponse] =
    useGetPaymentsByTeamMemberMutation();
  const teamMember = useAppSelector((state) => getTeamMember(state));
  const dispatch = useDispatch();

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      // fetchVisits({
      //   userId: teamMember.teamInviteId,
      //   startDate: `${selectedDate} 00:00:00`,
      //   endDate: `${selectedDate} 23:59:59`,
      // });
      fetchPendingInvoices({
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDueDate: `${'2022-08-08'} 00:00:00`,
        endDueDate: `${'2022-10-28'} 23:59:59`,
      });
      fetchPayments({
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
  }, [teamMember, selectedDate]);

  React.useEffect(() => {
    if (paymentsResponse?.isSuccess) {
       dispatch(updateFieldCollectionPaymentSummary(paymentsResponse?.data));
    }
  }, [paymentsResponse]);

  return (
    <GradientView style={styles.container}>
      <ScrollView>
        <View style={styles.calendarContainer}>
          <CalendarCard
            getCurrentDate={(date) => {
              setSelectedDate(date);
            }}
          />
        </View>
        <DayBookSummaryCard
          type={DayBookSummaryCardType.COLLECTION}
          amount={paymentsResponse?.data?.totalAmount}
          header={Strings.COLLECTION}
          onPress={() => navigateToReportScreen('Collection')}
          isLoading={paymentsResponse.isLoading}
        />
        {/* <DayBookSummaryCard
          type={DayBookSummaryCardType.CHECKINS}
          amount={visitResponse?.data?.length}
          header={Strings.CHECK_INS}
          isLoading={visitResponse.isFetching}
        /> */}
        <DayBookSummaryCard
          type={DayBookSummaryCardType.PENDINGINVOICE}
          amount={_.sumBy(
            pendingInvoicesResponse?.data?.invoices,
            'invoiceAmount'
          )}
          header={Strings.TOTAL_PENDING_INVOICE}
          isLoading={pendingInvoicesResponse.isLoading}
          onPress={() => navigateToReportScreen('PendingInvoices')}
        />
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  calendarContainer: { marginVertical: wp(4) },
});
