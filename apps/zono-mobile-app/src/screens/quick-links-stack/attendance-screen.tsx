import { FlashList } from '@shopify/flash-list/src';
import {
  AttendanceClockInCard,
  AttendanceHistoryCard,
  colors,
  DateRange,
  EmptyStateView,
  globalStyles,
  SalesClockinModal,
  Strings,
  SVGS,
  Text,
  TopHeader,
  useGetAttendanceHistory,
} from '@zonofi/zono-app';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { QuickLinksStackNavProps } from '../../navigation';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const attendanceMockData = [
  {
    date: '2024-10-03T12:34:56+05:30',
    clockin: '10:24 AM',
    clockout: '06: 48 PM',
    workedHours: '07:38h',
  },
  { date: '2024-10-04T12:34:56+05:30' },
  {
    date: '2024-10-05T12:34:56+05:30',
    isWeekOff: true,
  },
  {
    date: '2024-10-06T12:34:56+05:30',
    isWeekOff: true,
  },
  {
    date: '2024-10-07T12:34:56+05:30',
    clockin: '10:24 AM',
    clockout: '06:48 PM',
    workedHours: '07:38h',
  },
  {
    date: '2024-10-08T12:34:56+05:30',
    clockin: '10:24 AM',
    workedHours: '07:38h',
  },
];
export const AttendanceScreen: React.FC<
  QuickLinksStackNavProps<'AttendanceScreen'>
> = ({ navigation }) => {
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const clockinRef = React.useRef<BottomSheetModal>(null);
  const showClockinModal = () => clockinRef.current?.present();
  const { response } = useGetAttendanceHistory({
    dateRange,
  });

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.ATTENDANCE}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        onCalendarClick={() => {
          setOpenDateRange(true);
        }}
      />

      <AttendanceClockInCard showClockinModal={showClockinModal} />
      <Text
        style={[
          globalStyles.mH16,
          globalStyles.mB16,
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.HISTORY.toUpperCase()}
      </Text>
      <View style={[globalStyles.flex1, globalStyles.mH16]}>
        <FlashList
          data={response.data?.records || []}
          renderItem={({ item, index }) => {
            return (
              <AttendanceHistoryCard
                {...item}
                index={index}
                totalItemsCount={attendanceMockData?.length || 0}
              />
            );
          }}
          ItemSeparatorComponent={() => (
            <View
              style={[
                globalStyles.pV16,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <Divider style={[globalStyles.divider]} />
            </View>
          )}
          keyExtractor={(_, index) => `${index}`}
          ListEmptyComponent={
            response.isUninitialized ||
            response.isLoading ||
            response.isFetching ? (
              <ActivityIndicator size={'large'} />
            ) : (
              <EmptyStateView
                headerText="No History Found"
                icon={<SVGS.NoProduct />}
              />
            )
          }
          showsVerticalScrollIndicator={false}
          estimatedItemSize={20}
        />
      </View>
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={
          dateRange.endDate
            ? moment(dateRange.endDate).toDate()
            : moment(dateRange.startDate).toDate()
        }
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
      <SalesClockinModal ref={clockinRef} />
    </View>
  );
};
