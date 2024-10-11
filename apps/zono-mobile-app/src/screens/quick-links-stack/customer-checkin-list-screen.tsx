import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CheckinSearchModal,
  colors,
  CustomerCheckinCard,
  DateRange,
  EmptyStateView,
  globalStyles,
  Strings,
  SVGS,
  TopHeader,
  useCustomerCheckinList,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { DatePickerModal } from 'react-native-paper-dates';
import { QuickLinksStackNavProps } from '../../navigation';
import Icon from 'react-native-easy-icon';

export const CustomerCheckinListScreen: React.FC<
  QuickLinksStackNavProps<'CustomerCheckinListScreen'>
> = ({ navigation }) => {
  // state variable
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  // hooks
  const { response, isLoading } = useCustomerCheckinList(
    dateRange,
    refreshing,
    selectedPrincipal.inviteId
  );

  // ref
  const checkinSearchModalRef = React.useRef<BottomSheetModal>(null);
  // action handlers
  const onActionClick = (isBack = false) => {
    const action = isBack ? 'subtract' : 'add';

    setDateRange((prev) => {
      const noOfDays =
        moment(prev.endDate).diff(moment(prev.startDate), 'days') || 1;
      return {
        startDate: moment(prev.startDate)[action](noOfDays, 'days').toString(),
        endDate: moment(prev.endDate)[action](noOfDays, 'days').toString(),
      };
    });
  };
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
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const dateActions = [
    {
      icon: <SVGS.ArrowBackBlack />,
      isBack: true,
      hitSlop: 'left',
    },
    {
      icon: <SVGS.ArrowForwardBlack />,
      hitSlop: 'right',
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.CHECKIN_LIST}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        onSearchClick={() => {
          checkinSearchModalRef.current?.present();
        }}
      />
      <View
        style={[
          globalStyles.pH16,
          globalStyles.pV12,
          globalStyles.borderTop1,
          globalStyles.flexRowJcSpaceBetn,
          {
            borderTopColor: colors['lightTheme'].grayishblue,
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => {
            setOpenDateRange(true);
          }}
          style={[
            globalStyles.flexRow,
            globalStyles.alignSelfFlexStart,
            globalStyles.pV6,
            globalStyles.pH16,
            globalStyles.borderR42,
            globalStyles.borderWidth1,
            globalStyles.gap8,
          ]}
        >
          <SVGS.CalendarIcon style={globalStyles.mT2} />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {`${moment(dateRange.startDate).format('Do MMM YYYY')}  - ${moment(
              dateRange.endDate
            ).format('Do MMM YYYY')}`}
          </Text>
        </TouchableOpacity>
        <View style={globalStyles.flexRow}>
          {dateActions.map((item, index) => (
            <TouchableOpacity
              key={index}
              hitSlop={{
                top: 10,
                bottom: 10,
                [item.hitSlop]: 20,
              }}
              onPress={() => onActionClick(item?.isBack)}
            >
              {item.icon}
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <FlashList
        data={isLoading ? Array(5).fill(0) : response.data?.visits}
        renderItem={({ item }) => (
          <CustomerCheckinCard item={item} isLoading={isLoading} />
        )}
        contentContainerStyle={{
          paddingBottom: 16,
        }}
        estimatedItemSize={100}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() =>
          !isLoading && (
            <EmptyStateView
              headerText="No Activity Found"
              icon={
                <Icon
                  name={'activity'}
                  type="feather"
                  size={26}
                  color={colors['lightTheme'].black}
                />
              }
            />
          )
        }
      />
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
      <CheckinSearchModal
        ref={checkinSearchModalRef}
        data={response.data?.visits || []}
      />
    </View>
  );
};
