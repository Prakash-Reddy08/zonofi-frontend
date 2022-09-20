import React, { useState } from 'react';
import { DayBookStackNavProps } from '../../../navigation';
import { View, StyleSheet } from 'react-native';
import {
  DayBookSummaryCardType,
  FIELD_COLLECTION_ROUTES,
  getCurrentFinancialYearDates,
  shareFile,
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
  updateSelectedCollectionDate,
  useGetPaymentsByTeamMemberMutation,
  useGetPendingInvoicesMutation,
  updateSelectedPendingInvoicesDate,
  updateFieldCollectionPaymentSummary,
} from '@zonofi/store';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
export const DayBookScreen: React.FC<DayBookStackNavProps<'DayBookScreen'>> = ({
  navigation,
}) => {
  const dispatch = useDispatch();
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
    useGetPendingInvoicesMutation();
  const [fetchPayments, paymentsResponse] =
    useGetPaymentsByTeamMemberMutation();
  const teamMember = useAppSelector((state) => getTeamMember(state));

  const [loader, setLoader] = useState({
    paymentsDownload: false,
    invoicesDownload: false,
    paymentsShare: false,
    invoicesShare: false,
  });

  const onShareCollectionReport = () => {
    setLoader((loader) => ({
      ...loader,
      paymentsShare: true,
    }));
    shareFile(
      `${teamMember?.name}_collection_report`,
      `invoiceservice/reports/payments/download?sellerWorkspaceId=${teamMember?.senderWorkspace?.id}&teamMemberId=${teamMember?.id}&startDate=${selectedDate} 00:00:00&endDate=${selectedDate} 23:59:59&format=PDF`,
      setLoader
    );
  };

  const onSharePendingInvoicesReport = () => {
    setLoader((loader) => ({
      ...loader,
      invoicesShare: true,
    }));
    shareFile(
      `${teamMember?.name}_outstanding_report`,
      `invoiceservice/reports/invoices/download?sellerWorkspaceId=${
        teamMember?.senderWorkspace?.id
      }&teamMemberId=${teamMember?.id}&startDate=${moment(selectedDate)
        .subtract(30, 'days')
        .format(
          'YYYY-MM-DD'
        )} 00:00:00&endDate=${selectedDate} 23:59:59&format=PDF`,
      setLoader
    );
  };

  const onDownloadCollectionReport = () => {
    setLoader((loader) => ({
      ...loader,
      paymentsDownload: true,
    }));
    shareFile(
      `${teamMember?.name}_collection_report`,
      `invoiceservice/reports/payments/download?sellerWorkspaceId=${teamMember?.senderWorkspace?.id}&teamMemberId=${teamMember?.id}&startDate=${selectedDate} 00:00:00&endDate=${selectedDate} 23:59:59&format=PDF`,
      setLoader,
      true
    );
  };
  const onDownloadPendingInvoicesReport = () => {
    setLoader((loader) => ({
      ...loader,
      invoicesDownload: true,
    }));
    shareFile(
      `${teamMember?.name}_outstanding_report`,
      `invoiceservice/reports/invoices/download?sellerWorkspaceId=${
        teamMember?.senderWorkspace?.id
      }&teamMemberId=${teamMember?.id}&startDate=${moment(selectedDate)
        .subtract(30, 'days')
        .format(
          'YYYY-MM-DD'
        )} 00:00:00&endDate=${selectedDate} 23:59:59&format=PDF`,
      setLoader,
      true
    );
  };

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      // fetchVisits({
      //   userId: teamMember.teamInviteId,
      //   startDate: `${selectedDate} 00:00:00`,
      //   endDate: `${selectedDate} 23:59:59`,
      // });
      fetchPendingInvoices({
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        teamMemberId: teamMember?.id,
        startDate: `${
          getCurrentFinancialYearDates()?.thisFiscalStart
        } 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
        type: 'S',
      });
      fetchPayments({
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
    dispatch(updateSelectedCollectionDate(selectedDate));
    dispatch(updateSelectedPendingInvoicesDate(selectedDate));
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
          onShare={onShareCollectionReport}
          loadingShare={loader.paymentsShare}
          onDownload={onDownloadCollectionReport}
          loadingDownload={loader.paymentsDownload}
        />
        {/* <DayBookSummaryCard
          type={DayBookSummaryCardType.CHECKINS}
          amount={visitResponse?.data?.length}
          header={Strings.CHECK_INS}
          isLoading={visitResponse.isFetching}
        /> */}
        <DayBookSummaryCard
          type={DayBookSummaryCardType.PENDINGINVOICE}
          amount={pendingInvoicesResponse?.data?.summary?.totalInvoicesAmount}
          header={Strings.TOTAL_PENDING_INVOICE}
          isLoading={pendingInvoicesResponse.isLoading}
          onPress={() => navigateToReportScreen('PendingInvoices')}
          onShare={onSharePendingInvoicesReport}
          onDownload={onDownloadPendingInvoicesReport}
          loadingDownload={loader.invoicesDownload}
          loadingShare={loader.invoicesShare}
        />
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  calendarContainer: { marginVertical: wp(4) },
});
