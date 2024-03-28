import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  Animated as RNAnimated,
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
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { BlurView } from '@react-native-community/blur';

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
    aboveTabBarComponent?: () => React.ReactNode;
    appliedFilterComponent?: () => React.ReactNode;
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
  };
  viewBackgroundColor?: string;
  onTabSliderChange?: <T>(arg: T) => void;
  renderScene: (route: Route, absoluteHeaderHeight?: number) => React.ReactNode;
  bottomInsets?: number;
  currScreenName: string;
  tabBarBackgroundColor?: string;
  headerTransparentOnScroll?: RNAnimated.Value;
  initialPagePosition?: number;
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
  tabBarBackgroundColor = colors['lightTheme'].header,
  headerTransparentOnScroll,
  viewBackgroundColor = colors['lightTheme'].background,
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
  console.log(top, 'TOP');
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
  const AboveTabBarComponent = React.memo(() =>
    tabBarConfig?.aboveTabBarComponent?.()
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
            backgroundColor: colors['lightTheme'].transparent,
            top: top,
          },
        ]}
      >
        {headerTransparentOnScroll && (
          <AnimatedBlurView
            style={[
              StyleSheet.absoluteFill,
              {
                opacity: headerTransparentOnScroll.interpolate({
                  inputRange: [0, 20],
                  outputRange: [0, 1],
                }),
              },
            ]}
            blurType="light"
            reducedTransparencyFallbackColor="black"
          />
        )}
        <View
          style={[
            {
              backgroundColor:
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? tabBarBackgroundColor
                  : colors['lightTheme'].transparent,
            },
            globalStyles.bottomBorderR12,
          ]}
        >
          <AboveTabBarComponent />
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            {tabBarConfig?.showBack && (
              <TouchableOpacity style={styles.back} onPress={goBack}>
                <Icon
                  name="left"
                  type="antdesign"
                  size={25}
                  color={colors['lightTheme'].textFour}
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
