import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  Route,
  colors,
  Strings,
  TabView,
  SceneMap,
  TopHeader,
  globalStyles,
  SortDirection,
  ZONOAPPROUTES,
  DatePickerModal,
  SendCampaignList,
  OfferSchemesView,
  useGetHeaderText,
  DateRangeInString,
  useGetIsUserPermitted,
  BottomNavigationStackNavProps,
  SmartFilterRef,
  SmartFilter,
  AppliedFiltersView,
  FilterSelectionItemOptions,
} from '@zonofi/zono-app';
import moment from 'moment';
import {
  dispatch,
  CampaignItem,
  useAppSelector,
  getWorkspaceId,
  removeSelectedIds,
  updateScreenRoute,
  clearAppliedFilter,
  useGetLoggedInUserType,
  updatedBuyerSelectedIds,
  getSelectedPrincipalAccount,
  useLazyGetCampaignFiltersQuery,
  updateTemplateCampaignData,
  updateTemplateData,
  MobileSiftScreen,
} from '@zonofi/seller-rtk-store';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const PromotionsListScreen: React.FC<
  BottomNavigationStackNavProps<'PromotionsListScreen'>
> = ({ navigation, route }) => {
  const loggedInUserType = useGetLoggedInUserType();
  const { subHeaderText } = useGetHeaderText();
  const filterModalRef = React.useRef<SmartFilterRef>(null);

  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount) ?? {};
  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  const [dateRange, setDateRange] = useState<DateRangeInString>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);

  useEffect(() => {
    dispatch(removeSelectedIds());
    dispatch(updatedBuyerSelectedIds(null));
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          clearAppliedFilter({
            field: 'createdDate',
            direction: SortDirection.DESCENDING,
          })
        );
      };
    }, [])
  );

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
        fromScreen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
      },
    });
  };

  const onDismiss = useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = useCallback(
    ({ startDate, endDate }: any) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const sceneList: Route[] = React.useMemo(() => {
    return [
      { key: 'first', title: Strings.CAMPAIGNS },
      { key: 'second', title: Strings.OFFERS },
    ];
  }, []);

  const FirstRoute = () => (
    <SendCampaignList
      onCampaignItemPress={onCampaignItemPress}
      showTargetCount
      dateRange={dateRange}
    />
  );

  const SecondRoute = () => <OfferSchemesView />;

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const handlePresentModalPress = () => {
    filterModalRef.current?.openFilterModal();
  };

  const handlePresentSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.PROMOTION_SEARCH_SCREEN,
    });
  };

  const onMenuOptionClick = () => {
    navigation?.dispatch(DrawerActions?.toggleDrawer());
  };

  const onCalendarClick = () => {
    setOpenDateRange(true);
  };

  const onPlusIconPress = () => {
    dispatch(updateScreenRoute(ZONOAPPROUTES.PROMOTION_LIST_SCREEN));
    dispatch(updateTemplateCampaignData({}));
    dispatch(updateTemplateData(null));
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.SELECT_CAMPAIGN_TEMPLATE_SCREEN,
      params: {
        fromScreen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
      },
    });
  };

  const openAppliedFilter = (filter: FilterSelectionItemOptions) => {
    filterModalRef.current?.setFilterPage(filter);
  };

  const appliedFilterComponent = () => {
    return (
      <AppliedFiltersView
        screen={MobileSiftScreen.CAMPAIGNS}
        openFilters={openAppliedFilter}
      />
    );
  };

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
      {loggedInUserType === 'sales' ? (
        <>
          <TopHeader
            onOpenMenuDrawer={onMenuOptionClick}
            headerText={Strings.PROMOTIONS}
            subHeaderText={subHeaderText}
            onSearchClick={handlePresentSearchModalPress}
            onFilterClick={handlePresentModalPress}
            onCalendarClick={onCalendarClick}
            onPlusIconPress={campaignWritePermitted && onPlusIconPress}
          />
          <View style={{ backgroundColor: colors['lightTheme'].white }}>
            {appliedFilterComponent()}
          </View>
        </>
      ) : (
        <TabView
          currScreenName={ZONOAPPROUTES.PROMOTION_LIST_SCREEN}
          SceneList={sceneList}
          renderScene={renderScene}
          initialPagePosition={0}
          tabBarConfig={{
            height: SLIDER_HEIGHT,
            safeMargins: SAFE_MARGINS,
            tabContainerStyle: { marginTop: 20 },
            tabsTextColor:
              colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
            tabSliderTextColor:
              colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
            tabViewBackgroundColor:
              colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
            tabSliderBackgroundColor:
              colors['lightTheme'].screenTabHeaderColors
                .tabSliderBackgroundColor,
            tabViewTextColor:
              colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
            internalItemPaddingHorizontal: 20,
            showHeader: true,
            handlePresentModalPress,
            handlePresentSearchModalPress,
            onCalendarClick,
            onMenuOptionClick,
            onPlusIconPress,
            handleAppliedFilterPress: appliedFilterComponent,
            dateRange,
          }}
          headerProps={{
            headerText: Strings.PROMOTIONS,
            showFilter: true,
            showSearch: true,
            showCalender: true,
            showMenuDrawer: true,
            showAddIcon: campaignWritePermitted,
            subHeaderText: subHeaderText,
          }}
          viewBackgroundColor={colors['lightTheme'].background}
        />
      )}
      {loggedInUserType === 'sales' && FirstRoute()}
      <SmartFilter ref={filterModalRef} screen={MobileSiftScreen.CAMPAIGNS} />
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
