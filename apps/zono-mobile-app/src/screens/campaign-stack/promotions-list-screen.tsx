import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import {
  Route,
  colors,
  Strings,
  TabView,
  SceneMap,
  TopHeader,
  globalStyles,
  ZONOAPPROUTES,
  SendCampaignList,
  OfferSchemesView,
  useGetHeaderText,
  BottomNavigationStackNavProps,
  SmartFilterRef,
  SmartFilter,
  AppliedFilters,
  FilterSelectionItemOptions,
  ScreenWrapper,
  TemplateComponentTypeEnum,
} from '@zonofi/zono-app';
import {
  dispatch,
  CampaignItem,
  useAppSelector,
  getWorkspaceId,
  removeSelectedIds,
  updateScreenRoute,
  useGetLoggedInUserType,
  updatedBuyerSelectedIds,
  getSelectedPrincipalAccount,
  useLazyGetCampaignFiltersQuery,
  updateTemplateCampaignData,
  updateTemplateData,
  MobileSiftScreen,
  getTabsCurrentIndex,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { DrawerActions } from '@react-navigation/native';
import { isAndroid } from '@zonofi/common';
import { upperCase } from 'lodash';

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
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PROMOTION_LIST_SCREEN];

  useEffect(() => {
    dispatch(removeSelectedIds());
    dispatch(updatedBuyerSelectedIds(null));
  }, []);

  useEffect(() => {
    getCampaignFilters({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      pageNo: 1,
      pageSize: 40,
    });
  }, []);

  const onCampaignItemPress = useCallback((item: CampaignItem) => {
    const showImageForTemplate =
      item?.template?.components?.some(
        (comp) =>
          upperCase(comp.type) === TemplateComponentTypeEnum.header &&
          upperCase(comp.format) === TemplateComponentTypeEnum.image
      ) ?? false;

    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: item?.id,
        fromScreen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
        isMediaVisible: showImageForTemplate,
      },
    });
  }, []);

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
      <AppliedFilters
        screen={MobileSiftScreen.CAMPAIGNS}
        openFilters={openAppliedFilter}
      />
    );
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
          marginBottom: isAndroid() ? route?.params?.bottomInsets : 20,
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
            onMenuOptionClick,
            onPlusIconPress,
            handleAppliedFilterPress: appliedFilterComponent,
          }}
          headerProps={{
            headerText: Strings.PROMOTIONS,
            showFilter: currentTabIndex === 0,
            showSearch: currentTabIndex === 0,
            showMenuDrawer: true,
            showAddIcon: currentTabIndex === 0 && campaignWritePermitted,
            subHeaderText: subHeaderText,
          }}
          viewBackgroundColor={colors['lightTheme'].background}
        />
      )}
      {loggedInUserType === 'sales' && FirstRoute()}
      <SmartFilter ref={filterModalRef} screen={MobileSiftScreen.CAMPAIGNS} />
    </ScreenWrapper>
  );
};
