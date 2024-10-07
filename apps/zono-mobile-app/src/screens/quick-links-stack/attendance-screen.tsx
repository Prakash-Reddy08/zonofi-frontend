import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AttendanceClockInCard,
  AttendanceHistoryCard,
  colors,
  DateRange,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  SalesClockinModal,
  Strings,
  SVGS,
  Text,
  TopHeader,
  useGetAttendanceHistory,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { RefreshControl, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';
import { QuickLinksStackNavProps } from '../../navigation';

export const AttendanceScreen: React.FC<
  QuickLinksStackNavProps<'AttendanceScreen'>
> = ({ navigation }) => {
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const clockinRef = React.useRef<BottomSheetModal>(null);

  const { response } = useGetAttendanceHistory({
    dateRange,
    isRefetch: refreshing,
  });

  const showClockinModal = () => clockinRef.current?.present();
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
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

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

      <AttendanceClockInCard
        showClockinModal={showClockinModal}
        onSuccess={onRefresh}
      />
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
        {response.isUninitialized ||
        response.isLoading ||
        response.isFetching ? (
          <ListShimmerLoader
            // paddingTop={paddingTop}
            height={ACTUAL_HEIGHT * 0.08}
            width={ACTUAL_WIDTH * 0.9}
          />
        ) : (
          <FlashList
            data={response.data?.records || []}
            renderItem={({ item, index }) => {
              return (
                <AttendanceHistoryCard
                  {...item}
                  index={index}
                  totalItemsCount={response.data?.records?.length || 0}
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
              <EmptyStateView
                headerText="No History Found"
                icon={<SVGS.NoProduct />}
              />
            }
            showsVerticalScrollIndicator={false}
            estimatedItemSize={20}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        )}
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
