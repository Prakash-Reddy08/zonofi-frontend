import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ZONOAPPROUTES,
  SendCampaignList,
  useGetHeaderText,
  DateRangeInString,
  BottomNavigationStackNavProps,
  RNSmartFilter,
  SortFilters,
  InitialSortValues,
} from '@zonofi/zono-app';
import moment from 'moment';
import {
  CampaignItem,
  ListInputItemOptions,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignFiltersQuery,
} from '@zonofi/seller-rtk-store';
import { DrawerActions } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const PromotionsListScreen: React.FC<
  BottomNavigationStackNavProps<'PromotionsListScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';

  const [dateRange, setDateRange] = useState<DateRangeInString>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);
  const [datesChanged, setDatesChanged] = useState(false);

  useEffect(() => {
    getCampaignFilters({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      pageNo: 1,
      pageSize: 40,
    });
  }, []);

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
        onFilterClick={() => filterModalRef.current?.present()}
        onCalendarClick={() => setOpenDateRange(true)}
      />
      <SendCampaignList
        onCampaignItemPress={onCampaignItemPress}
        showRowMetrics
        showTargetCount
        datesChanged={datesChanged}
        setDatesChanged={setDatesChanged}
        dateRange={dateRange}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.promotionsbyStatus,
          ListInputItemOptions.promotionsbyMode,
          ListInputItemOptions.promotionsbyType,
        ]}
        sortFilters={[SortFilters.campaignDateFilter]}
        initialSortField={InitialSortValues.initialCampaignSort}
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
        label={Strings.SELECT_RANGE}
      />
    </View>
  );
};
