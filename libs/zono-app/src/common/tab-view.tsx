import {
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
  Animated as RNAnimated,
  Linking,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { TabBar } from './tab-bar';
import PagerView from 'react-native-pager-view';
import React from 'react';
import { usePagerScrollHandler } from '../helpers';
import { DateRangeInString, Route } from '../types';
import { SceneView } from './scene-view';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import {
  clearSelectedCfaWithDivisions,
  clearShowDivisionIds,
  dispatch,
  getDefaultCategory,
  getUserData,
  store,
  updateAllSelectedItem,
  updateCategoriesChipList,
  updateSelectedChipCategory,
  updateSelectedFilterChip,
  updateSelectedOrder,
  updateSubCategoriesChipList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { TopHeader, TopHeaderProps } from './top-header';
import { BelowTabHeader } from '..';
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
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
    showHeader?: boolean;
    dateRange?: DateRangeInString;
  };
  showTabHeader?: boolean;
  showBelowTabHeader?: boolean;
  viewBackgroundColor?: string;
  onTabSliderChange?: <T>(arg: T) => void;
  renderScene: (route: Route, absoluteHeaderHeight?: number) => React.ReactNode;
  bottomInsets?: number;
  currScreenName: string;
  tabBarBackgroundColor?: string;
  headerTransparentOnScroll?: RNAnimated.Value;
  headerProps?: headerProp;
  initialPagePosition?: number;
  routedPagePositon?: number;
  scrollEnabled?: boolean;
}

interface headerProp {
  truncateText?: boolean;
  headerText?: string;
  showMenuDrawer?: boolean;
  showNavigator?: boolean;
  showFilter?: boolean;
  showSearch?: boolean;
  showWhatsapp?: boolean;
  showCart?: boolean;
  showFeeds?: boolean;
  showCalender?: boolean;
  showMenuOption?: boolean;
  subHeaderText?: string;
  headerTextWidth?: number;
}

interface TabBarRefObject {
  getXCoordinates: () => number[];
  onTabTriggerAction: (index: number) => void;
}

const AnimatedPagerView = Animated.createAnimatedComponent(PagerView);
export const TabView: React.FC<TabViewProps> = ({
  SceneList,
  tabBarConfig,
  onTabSliderChange,
  renderScene,
  bottomInsets = 0,
  currScreenName,
  tabBarBackgroundColor = colors['lightTheme'].transparent,
  headerTransparentOnScroll,
  viewBackgroundColor = colors['lightTheme'].background,
  headerProps,
  initialPagePosition = 0,
  scrollEnabled = true,
  showBelowTabHeader = false,
  routedPagePositon,
}) => {
  const scrollAnimatedSharedValue = useSharedValue(initialPagePosition);
  const [height, setHeight] = React.useState(10);
  const navigation = useNavigation();
  //@ts-ignore
  const pagerRef = React.useRef<PagerView>();
  const tabBarRef = React.useRef<TabBarRefObject>();
  const scrollListener = useSharedValue(false);
  const texts = SceneList.map((val) => val.title);
  const defaultAllCategory = useAppSelector(getDefaultCategory);

  const userData = getUserData(store.getState());
  const [activeTab, setActiveTab] = React.useState(0);
  const activeTabHandle = (index) => {
    setActiveTab(index);
    if (ZONOAPPROUTES.CART_SCREEN) {
      dispatch(updateSelectedOrder([]));
    }
  };

  const handler = usePagerScrollHandler(
    {
      onPageScroll: (e: any) => {
        'worklet';
        if (scrollListener.value) {
          scrollAnimatedSharedValue.value = e.offset + e.position;
        }
      },
    },
    [scrollListener.value]
  );

  const navigateToCart = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const handlePageStateScrollChanged = (event) => {
    const { pageScrollState } = event.nativeEvent;
    if (pageScrollState === 'idle') {
      scrollListener.value = false;
    } else {
      scrollListener.value = true;
    }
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
    if (!isUndefined(routedPagePositon)) {
      activeTabHandle(routedPagePositon);
      pagerRef?.current?.setPage(routedPagePositon);
    }
  }, [routedPagePositon]);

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
    ...(headerProps.subHeaderText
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
    onFilterClick: headerProps?.showFilter
      ? tabBarConfig?.handlePresentModalPress
      : false,
    onSearchClick: headerProps?.showSearch
      ? tabBarConfig?.handlePresentSearchModalPress
      : false,
    onCalendarClick: headerProps?.showCalender
      ? tabBarConfig?.onCalendarClick
      : false,
    onMenuOptionClick: headerProps?.showMenuOption
      ? tabBarConfig?.onMenuOptionClick
      : false,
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
        onLayout={(event) => {
          if (event.nativeEvent.layout.height !== height) {
            // setHeight(event.nativeEvent.layout.height);
          }
        }}
        style={[
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {tabBarConfig?.showHeader && <TopHeader {...topHeaderProps} />}
        <View style={[globalStyles.bottomBorderR12]}>
          <TabBar
            currScreenName={currScreenName}
            ref={tabBarRef}
            onTabSliderChange={(arg) => {
              onTabSliderChange?.(arg);
            }}
            activeTabHandle={activeTabHandle}
            slider={scrollAnimatedSharedValue}
            texts={texts}
            containerStyle={tabBarConfig?.tabContainerStyle}
            height={tabBarConfig?.height}
            paddingHorizontal={tabBarConfig?.internalItemPaddingHorizontal}
            safeMargins={tabBarConfig?.safeMargins}
            slideBackgroundColor={tabBarConfig?.tabViewBackgroundColor}
            slideTextColor={tabBarConfig?.tabViewTextColor}
            sliderBackgroundColor={tabBarConfig?.tabSliderBackgroundColor}
            sliderTextColor={tabBarConfig?.tabSliderTextColor}
            textStyle={tabBarConfig?.textStyle}
            onTabSlidingIndex={(index) => {
              pagerRef?.current?.setPage(index);
            }}
          />
          <View>
            <AppliedFilterComponent />
            {showBelowTabHeader && (
              <BelowTabHeader
                dateRange={tabBarConfig?.dateRange}
                onCalendarClick={tabBarConfig?.onCalendarClick}
                onFilterClick={tabBarConfig?.handlePresentModalPress}
                onSearchClick={tabBarConfig?.handlePresentSearchModalPress}
              />
            )}
            {currScreenName === ZONOAPPROUTES.PRODUCTS_SCREEN ? (
              activeTab === 0 ? (
                <CategoryFilterComponent />
              ) : (
                <SchemeFilterComponent />
              )
            ) : null}
          </View>
        </View>
      </View>
      <AnimatedPagerView
        initialPage={initialPagePosition}
        onPageScroll={handler}
        onPageScrollStateChanged={handlePageStateScrollChanged}
        onPageSelected={(e) => {
          tabBarRef?.current?.onTabTriggerAction(e.nativeEvent.position);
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
              {() => renderScene(route, height)}
            </SceneView>
          );
        })}
      </AnimatedPagerView>
    </View>
  );
};
