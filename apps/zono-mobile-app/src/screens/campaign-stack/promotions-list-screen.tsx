import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import {
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ZONOAPPROUTES,
  SendCampaignList,
  useGetHeaderText,
  BottomNavigationStackNavProps,
  DateRangeInString,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';

export const PromotionsListScreen: React.FC<
  BottomNavigationStackNavProps<'PromotionsListScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const [dateRange, setDateRange] = useState<DateRangeInString>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);
  const [datesChanged, setDatesChanged] = useState(false);

  const onCampaignItemPress = (item: CampaignItem) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: item?.id,
        isUserPermitted: false,
      },
    });
  };
  const onDismiss = useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = useCallback(
    ({ startDate, endDate }: any) => {
      setOpenDateRange(false);
      setDatesChanged(true);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].homeScreen.backgroundColor,
          marginBottom: route?.params?.bottomInsets,
        },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.PROMOTIONS}
        subHeaderText={subHeaderText}
        onSearchClick={() =>
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
            screen: ZONOAPPROUTES.PROMOTION_SEARCH_SCREEN,
          })
        }
        onFilterClick={() => {}}
        onCalendarClick={() => setOpenDateRange(true)}
      />
      <SendCampaignList
        onCampaignItemPress={onCampaignItemPress}
        showMetrics
        showCustomers={false}
        datesChanged={datesChanged}
        setDatesChanged={setDatesChanged}
        dateRange={dateRange}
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
    </View>
  );
};
