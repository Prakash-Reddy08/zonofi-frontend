import React, { useState } from 'react';
import { DayBookStackNavProps } from '../../../navigation';
import { View, StyleSheet } from 'react-native';
import {
  DayBookSummaryCardType,
  FIELD_COLLECTION_ROUTES,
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
} from '@zonofi/store';
import { useDispatch } from 'react-redux';

export const DayBookScreen: React.FC<DayBookStackNavProps<'DayBookScreen'>> = ({
  navigation,
}) => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const navigateToReportScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
      screen: FIELD_COLLECTION_ROUTES.DAYBOOK_COLLECTION_REPORT_SCREEN,
      params: { selectedDate: selectedDate },
    });
  };

  // const [fetchVisits, visitResponse] = useLazyGetVisitsQuery();
  const [fetchPayments, paymentsResponse] =
    useGetPaymentsByTeamMemberMutation();
  const teamMember = useAppSelector((state) => getTeamMember(state));

  const [loadingShare, setLoadingShare] = useState(false);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const filename = `${teamMember?.name}_collection_report`;
  const url = `invoiceservice/reports/payments/download?sellerWorkspaceId=${teamMember?.senderWorkspace?.id}&teamMemberId=${teamMember?.id}&startDate=${selectedDate} 00:00:00&endDate=${selectedDate} 23:59:59&format=PDF`;
  const onShareCollectionReport = () => {
    setLoadingShare(true);
    shareFile(filename, url, setLoadingShare);
  };

  const onDownloadCollectionReport = () => {
    setLoadingDownload(true);
    shareFile(filename, url, setLoadingDownload, true);
  };

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      // fetchVisits({
      //   userId: teamMember.teamInviteId,
      //   startDate: `${selectedDate} 00:00:00`,
      //   endDate: `${selectedDate} 23:59:59`,
      // });
      fetchPayments({
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
  }, [teamMember, selectedDate]);

  React.useEffect(() => {
    dispatch(updateSelectedCollectionDate(selectedDate));
  }, [selectedDate]);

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
          onPress={navigateToReportScreen}
          isLoading={paymentsResponse.isLoading}
          onShare={onShareCollectionReport}
          loadingShare={loadingShare}
          onDownload={onDownloadCollectionReport}
          loadingDownload={loadingDownload}
        />
        {/* <DayBookSummaryCard
          type={DayBookSummaryCardType.CHECKINS}
          amount={visitResponse?.data?.length}
          header={Strings.CHECK_INS}
          isLoading={visitResponse.isFetching}
        />
        <DayBookSummaryCard
          type={DayBookSummaryCardType.PENDINGINVOICE}
          amount={12400}
          header={Strings.TOTAL_PENDING_INVOICE}
        /> */}
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  calendarContainer: { marginVertical: wp(4) },
});
