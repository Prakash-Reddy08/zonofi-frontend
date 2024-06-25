import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
  Animated as RNAnimated,
  Linking,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { TabBar } from './tab-bar';
import PagerView from 'react-native-pager-view';
import React from 'react';
import { usePagerScrollHandler } from '../helpers';
import { AppName, Route } from '../types';
import { SceneView } from './scene-view';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import UltimateConfig from 'react-native-ultimate-config';
import { BlurView } from '@react-native-community/blur';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  updateSelectedOrder,
  updateSelectedPos,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { TopHeader, TopHeaderProps } from './top-header';
import { PNGS } from '../assets';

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
    belowTabBarComponent?: () => React.ReactNode;
    aboveTabBarComponent?: () => React.ReactNode;
    appliedFilterComponent?: () => React.ReactNode;
    categoryComponent?: () => React.ReactNode;
    SchemeFilterComponent?: () => React.ReactNode;
    handlePresentModalPress?: () => void;
    handlePresentSearchModalPress?: () => void;
    onCalendarClick?: (() => void) | false;
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
    showHeader?: boolean;
  };
  showTabHeader?: boolean;
  viewBackgroundColor?: string;
  onTabSliderChange?: <T>(arg: T) => void;
  renderScene: (route: Route, absoluteHeaderHeight?: number) => React.ReactNode;
  bottomInsets?: number;
  currScreenName: string;
  tabBarBackgroundColor?: string;
  headerTransparentOnScroll?: RNAnimated.Value;
  headerProps?: headerProp;
  initialPagePosition?: number;
}

interface headerProp {
  headerText?: string;
  showMenuDrawer?: boolean;
  showNavigator?: boolean;
  showFilter?: boolean;
  showSearch?: boolean;
  showWhatsapp?: boolean;
  showCart?: boolean;
  showFeeds?: boolean;
  showCalender?: boolean;
  subHeaderText?: string;
}

interface TabBarRefObject {
  getXCoordinates: () => number[];
  onTabTriggerAction: (index: number) => void;
}
const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);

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
}) => {
  const scrollAnimatedSharedValue = useSharedValue(initialPagePosition);
  const [height, setHeight] = React.useState(10);
  const navigation = useNavigation();
  const pagerRef = React.useRef<PagerView>();
  const tabBarRef = React.useRef<TabBarRefObject>();
  const scrollListener = useSharedValue(false);
  const texts = SceneList.map((val) => val.title);
  const { top } = useSafeAreaInsets();

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = getUserData(store.getState());
  const [activeTab, setActiveTab] = React.useState(0);

  const activeTabHandle = (index) => {
    setActiveTab(index);
    if (ZONOAPPROUTES.CART_SCREEN) {
      dispatch(updateSelectedOrder([]));
      dispatch(updateSelectedPos([]));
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

  const BelowTabBarComponent = React.memo(() =>
    tabBarConfig?.belowTabBarComponent?.()
  );
  const AboveTabBarComponent = React.memo(() =>
    tabBarConfig?.aboveTabBarComponent?.()
  );

  const AppliedFilterComponent = React.memo(() =>
    tabBarConfig?.appliedFilterComponent?.()
  );

  const CategoryFilterComponent = React.memo(() =>
    tabBarConfig?.categoryComponent?.()
  );

  const SchemeFilterComponent = React.memo(() =>
    tabBarConfig?.SchemeFilterComponent?.()
  );

  const goBack = () => {
    navigation?.canGoBack() && navigation?.goBack();
  };

  const topHeaderProps: TopHeaderProps = {
    headerText: headerProps?.headerText ?? '',
    subHeaderText: headerProps?.subHeaderText
      ? headerProps?.subHeaderText
      : selectedPrincipalAccount?.spaceName,
    onGoBack: headerProps?.showNavigator
      ? () => {
          navigation?.canGoBack && navigation?.goBack();
        }
      : false,
    onCartClick: headerProps?.showCart ? navigateToCart : false,
    containerStyles: {
      ...globalStyles.pB2,
    },
    showFilter: headerProps?.showFilter,
    showSearch: headerProps?.showSearch,
    showCalender: headerProps?.showCalender,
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
    onFilterClick: tabBarConfig?.handlePresentModalPress,
    onSearchClick: tabBarConfig?.handlePresentSearchModalPress,
    onCalendarClick: tabBarConfig?.onCalendarClick,
    blurryBackground: false,
  };
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: viewBackgroundColor,
          marginBottom: bottomInsets,
        },
      ]}
    >
      <AnimatedPagerView
        initialPage={initialPagePosition}
        onPageScroll={handler}
        onPageScrollStateChanged={handlePageStateScrollChanged}
        onPageSelected={(e) => {
          tabBarRef?.current?.onTabTriggerAction(e.nativeEvent.position);
          activeTabHandle(e.nativeEvent.position);
        }}
        style={[globalStyles.flex1]}
        ref={pagerRef}
      >
        {SceneList.map((route, i) => {
          return (
            <SceneView screenName={currScreenName} index={i} key={route.key}>
              {() => renderScene(route, height)}
            </SceneView>
          );
        })}
      </AnimatedPagerView>
      <View
        onLayout={(event) => {
          if (event.nativeEvent.layout.height !== height) {
            setHeight(event.nativeEvent.layout.height);
          }
        }}
        style={[
          globalStyles.posAbsolute,
          globalStyles.width100,
          {
            backgroundColor: colors['lightTheme'].background,
            top: top,
          },
        ]}
      >
        <ImageBackground
          source={PNGS.HeaderBackgroundSmall}
          resizeMode="stretch"
          style={{
            height: tabBarConfig?.height + 120,
            width: ACTUAL_WIDTH,
            position: 'absolute',
            top: -StatusBar.currentHeight,
          }}
        ></ImageBackground>
        {tabBarConfig?.showHeader && <TopHeader {...topHeaderProps} />}
        <View
          style={[
            {
              backgroundColor:
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? tabBarBackgroundColor
                  : colors['lightTheme'].transparent,
            },
            globalStyles.bottomBorderR12,
            globalStyles.mT5,
          ]}
        >
          <AboveTabBarComponent />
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
          <View
            style={[activeTab === 1 && globalStyles.pV8, globalStyles.pH10]}
          >
            <AppliedFilterComponent />
            {currScreenName === ZONOAPPROUTES.PRODUCTS_SCREEN ? (
              activeTab === 0 ? (
                <CategoryFilterComponent />
              ) : (
                <SchemeFilterComponent />
              )
            ) : null}
            <BelowTabBarComponent />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
