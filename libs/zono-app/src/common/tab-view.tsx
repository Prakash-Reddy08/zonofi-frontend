import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { TabBar } from './tab-bar';
import PagerView from 'react-native-pager-view';
import React from 'react';
import { usePagerScrollHandler } from '../helpers';
import { Route } from '../types';
import { SceneView } from './scene-view';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-easy-icon';

interface TabViewProps {
  SceneList: Route[];
  tabBarConfig?: {
    height?: number;
    safeMargins?: number;
    tabsTextColor?: string;
    tabSliderBackgroundColor?: string;
    tabSliderTextColor?: string;
    tabViewBackgroundColor?: string;
    tabViewTextColor?: string;
    tabContainerStyle?: StyleProp<ViewStyle>;
    tabItemInternalPadding?: number;
    internalItemPaddingHorizontal?: number;
    belowTabBarComponent?: () => React.ReactNode;
    appliedFilterComponent?: () => React.ReactNode;
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
  };
  onTabSliderChange?: <T>(arg: T) => void;
  renderScene: (route: Route) => React.ReactNode;
  bottomInsets?: number;
  currScreenName: string;
  tabBarBackgroundColor?: string;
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
  tabBarBackgroundColor = colors['lightTheme'].primary,
}) => {
  const scrollAnimatedSharedValue = useSharedValue(0);
  const navigation = useNavigation();
  const pagerRef = React.useRef<PagerView>();
  const tabBarRef = React.useRef<TabBarRefObject>();
  const scrollListener = useSharedValue(false);
  const texts = SceneList.map((val) => val.title);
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

  const AppliedFilterComponent = React.memo(() =>
    tabBarConfig?.appliedFilterComponent?.()
  );
  const goBack = () => {
    navigation?.canGoBack() && navigation?.goBack();
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
          marginBottom: bottomInsets,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: tabBarBackgroundColor },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcCenter]}>
          {tabBarConfig?.showBack && (
            <TouchableOpacity style={styles.back} onPress={goBack}>
              <Icon
                name="left"
                type="antdesign"
                size={25}
                color={colors['lightTheme'].secondary}
              />
            </TouchableOpacity>
          )}
          <View style={[globalStyles.alignSelfCenter]}>
            <TabBar
              currScreenName={currScreenName}
              ref={tabBarRef}
              onTabSliderChange={(arg) => {
                onTabSliderChange?.(arg);
              }}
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
          </View>
        </View>
        <BelowTabBarComponent />
      </View>
      <AppliedFilterComponent />
      <AnimatedPagerView
        initialPage={0}
        onPageScroll={handler}
        onPageScrollStateChanged={handlePageStateScrollChanged}
        onPageSelected={(e) => {
          tabBarRef?.current?.onTabTriggerAction(e.nativeEvent.position);
        }}
        style={[globalStyles.flex1]}
        ref={pagerRef}
      >
        {SceneList.map((route, i) => {
          return (
            <SceneView screenName={currScreenName} index={i} key={route.key}>
              {() => renderScene(route)}
            </SceneView>
          );
        })}
      </AnimatedPagerView>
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
