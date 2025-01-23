import { StyleProp, TextStyle, View, ViewStyle, Linking } from 'react-native';
import { colors, globalStyles } from '../styles';
import { TabBar } from './tab-bar';
import PagerView from 'react-native-pager-view';
import React from 'react';
import { DateRangeInString, Route } from '../types';
import { SceneView } from './scene-view';
import {
  DrawerActions,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {
  clearSelectedCfaWithDivisions,
  clearShowDivisionIds,
  dispatch,
  filterList,
  getDefaultCategory,
  getUserData,
  ListFilterKeys,
  MobileSiftScreen,
  store,
  updateAllSelectedItem,
  updateCategoriesChipList,
  updateSelectedChipCategory,
  updateSelectedFilterChip,
  updateSubCategoriesChipList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CHIP_FILTER_MAP,
  TAB_TO_SIFT_SCREEN_MAP,
  ZONOAPPROUTES,
} from '../constants';
import { TopHeader, TopHeaderProps } from './top-header';
import { BelowTabHeader, SearchFilterHeader } from '..';
import { isUndefined } from 'lodash';

interface TabViewProps {
  SceneList: Route[];
  tabBarConfig?: {
    height?: number;
    safeMargins?: number;
    sliderWidth?: number;
    tabsTextColor?: string;
    tabSliderBackgroundColor?: string;
    tabSliderTextColor?: string;
    tabViewBackgroundColor?: string;
    tabViewTextColor?: string;
    tabContainerStyle?: StyleProp<ViewStyle>;
    tabItemInternalPadding?: number;
    internalItemPaddingHorizontal?: number;
    appliedFilterComponent?: () => React.ReactNode;
    categoryComponent?: () => React.ReactNode;
    SchemeFilterComponent?: () => React.ReactNode;
    handlePresentModalPress?: () => void;
    handlePresentSearchModalPress?: () => void;
    onCalendarClick?: (() => void) | false;
    onMenuOptionClick?: (() => void) | false;
    onPlusIconPress?: (() => void) | false;
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
    showHeader?: boolean;
    dateRange?: DateRangeInString;
  };
  showTabHeader?: boolean;
  showBelowTabHeader?: boolean;
  viewBackgroundColor?: string;
  renderScene: (route: Route, absoluteHeaderHeight?: number) => React.ReactNode;
  bottomInsets?: number;
  currScreenName: string;
  headerProps?: headerProp;
  initialPagePosition?: number;
  scrollEnabled?: boolean;
  filterScreen?: MobileSiftScreen;
}

interface headerProp extends TopHeaderProps {
  truncateText?: boolean;
  headerText?: string;
  showMenuDrawer?: boolean;
  showNavigator?: boolean;
  showFilter?: boolean;
  showSearch?: boolean;
  showWhatsapp?: boolean;
  showCart?: boolean;
  showFeeds?: boolean;
  showAddIcon?: boolean;
  showCalender?: boolean;
  showImageSearch?: boolean;
  showMenuOption?: boolean;
  subHeaderText?: string;
  headerTextWidth?: number;
}

interface TabBarRefObject {
  onTabScroll: (index: number) => void;
}

export const TabView: React.FC<TabViewProps> = ({
  SceneList,
  tabBarConfig,
  renderScene,
  bottomInsets = 0,
  currScreenName,
  viewBackgroundColor = colors['lightTheme'].background,
  headerProps,
  initialPagePosition = 0,
  scrollEnabled = true,
  showBelowTabHeader = false,
}) => {
  const navigation = useNavigation();
  const pagerRef = React.useRef<PagerView>(null);
  const tabBarRef = React.useRef<TabBarRefObject>();
  const defaultAllCategory = useAppSelector(getDefaultCategory);

  const userData = getUserData(store.getState());
  const [activeTabIndex, setActiveTabIndex] =
    React.useState(initialPagePosition);

  const activeTabHandle = React.useCallback(
    (index: number, isUpdatePageScrollPosition?: boolean) => {
      setActiveTabIndex(index);
      isUpdatePageScrollPosition && pagerRef.current?.setPage(index);
    },
    []
  );

  const navigateToCart = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const AppliedFilterComponent = React.memo(() =>
    tabBarConfig?.appliedFilterComponent?.()
  );

  const CategoryFilterComponent = React.memo(() =>
    tabBarConfig?.categoryComponent?.()
  );

  const SchemeFilterComponent = React.memo(() =>
    tabBarConfig?.SchemeFilterComponent?.()
  );

  React.useLayoutEffect(() => {
    if (!isUndefined(initialPagePosition)) {
      activeTabHandle(initialPagePosition, true);
    }
  }, [initialPagePosition, activeTabHandle]);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        if (initialPagePosition !== activeTabIndex)
          activeTabHandle(initialPagePosition);
      };
    }, [activeTabHandle, initialPagePosition])
  );

  const goBack = () => {
    dispatch(updateSelectedFilterChip('All'));
    dispatch(updateCategoriesChipList([]));
    dispatch(updateSubCategoriesChipList([]));
    dispatch(updateSelectedChipCategory({ ...defaultAllCategory }));
    dispatch(clearSelectedCfaWithDivisions());
    dispatch(clearShowDivisionIds());
    dispatch(updateAllSelectedItem({}));
    navigation?.canGoBack() && navigation?.goBack();
  };

  const topHeaderProps: TopHeaderProps = {
    headerText: headerProps?.headerText ?? '',
    truncateText: headerProps?.truncateText ?? true,
    headerTextWidth: headerProps?.headerTextWidth,
    ...(headerProps?.subHeaderText
      ? { subHeaderText: headerProps?.subHeaderText }
      : {}),
    onGoBack: headerProps?.showNavigator ? goBack : false,
    onCartClick: headerProps?.showCart ? navigateToCart : false,
    containerStyles: {
      ...globalStyles.pB2,
    },
    onOpenMenuDrawer: headerProps?.showMenuDrawer
      ? () => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }
      : false,
    onWhatsAppClick: headerProps?.showWhatsapp
      ? () =>
          Linking.openURL(
            `whatsapp://send?phone=${userData?.mobile?.slice(1)}&text=Hi`
          )
      : false,
    onCalendarClick: headerProps?.showCalender
      ? tabBarConfig?.onCalendarClick
      : false,
    onMenuOptionClick: headerProps?.showMenuOption
      ? tabBarConfig?.onMenuOptionClick
      : false,
    onImageSearchClick: headerProps?.onImageSearchClick,
    filterScreen: headerProps?.filterScreen,
    onPlusIconPress: headerProps?.showAddIcon
      ? tabBarConfig?.onPlusIconPress
      : false,
    ...(!showBelowTabHeader
      ? {
          onFilterClick: headerProps?.showFilter
            ? tabBarConfig?.handlePresentModalPress
            : false,
          onSearchClick: headerProps?.showSearch
            ? tabBarConfig?.handlePresentSearchModalPress
            : false,
        }
      : {}),
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: viewBackgroundColor,
          marginBottom: bottomInsets,
        },
      ]}
    >
      <View
        style={[
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {tabBarConfig?.showHeader && <TopHeader {...topHeaderProps} />}
        <View style={[globalStyles.bottomBorderR12]}>
          <TabBar
            initialTabIndex={activeTabIndex}
            currScreenName={currScreenName}
            ref={tabBarRef}
            activeTabIndex={activeTabIndex}
            activeTabHandle={activeTabHandle}
            tabsData={SceneList}
            containerStyle={tabBarConfig?.tabContainerStyle}
            slideTextColor={tabBarConfig?.tabViewTextColor}
            sliderTextColor={tabBarConfig?.tabSliderTextColor}
            textStyle={tabBarConfig?.textStyle}
          />
          <View>
            {showBelowTabHeader ? (
              <SearchFilterHeader
                onFilterPress={
                  headerProps?.showFilter
                    ? tabBarConfig?.handlePresentModalPress
                    : false
                }
                onSearchPress={
                  headerProps?.showSearch
                    ? tabBarConfig?.handlePresentSearchModalPress
                    : false
                }
                openFilters={tabBarConfig?.handlePresentModalPress}
                screen={
                  TAB_TO_SIFT_SCREEN_MAP[
                    SceneList[activeTabIndex].title
                  ] as MobileSiftScreen
                }
                chipfilterKey={
                  CHIP_FILTER_MAP[
                    TAB_TO_SIFT_SCREEN_MAP[
                      SceneList[activeTabIndex].title
                    ] as MobileSiftScreen
                  ] as ListFilterKeys
                }
              />
            ) : (
              <AppliedFilterComponent />
            )}
            {currScreenName === ZONOAPPROUTES.PRODUCTS_SCREEN ? (
              activeTabIndex === 0 ? (
                <CategoryFilterComponent />
              ) : (
                <SchemeFilterComponent />
              )
            ) : null}
          </View>
        </View>
      </View>
      <PagerView
        initialPage={initialPagePosition}
        onPageSelected={(e) => {
          tabBarRef?.current?.onTabScroll(e.nativeEvent.position);
          activeTabHandle(e.nativeEvent.position);
        }}
        style={[globalStyles.flex1, globalStyles.mT0, globalStyles.pT1]}
        ref={pagerRef}
        useNext={false}
        scrollEnabled={scrollEnabled}
      >
        {SceneList?.map((route, i) => {
          return (
            <SceneView screenName={currScreenName} index={i} key={route.key}>
              {() => renderScene(route)}
            </SceneView>
          );
        })}
      </PagerView>
    </View>
  );
};
