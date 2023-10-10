import {
  LayoutChangeEvent,
  Pressable,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  SharedValue,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import React, { Ref, forwardRef } from 'react';
import { getSliderSelectedWidth } from '../common';
import _ from 'lodash';
import { TabSlider } from './tab-slider';
import { dispatch, updateTabsCurrentIndex } from '@zonofi/seller-rtk-store';

interface TabBarProps {
  texts: string[];
  onTabSliderChange: <T>(arg: T) => void;
  height?: number;
  safeMargins?: number;
  slideTextColor?: string;
  sliderTextColor?: string;
  sliderBackgroundColor?: string;
  slideBackgroundColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  slider: SharedValue<number>;
  paddingHorizontal?: number;
  onTabSlidingIndex?: (index: number) => void;
  scrollListener?: SharedValue<boolean>;
}

interface TabBarRefObject {
  getXCoordinates: () => number[];
  onTabTriggerAction: (index: number) => void;
}
export const TabBar = forwardRef(
  (props: TabBarProps, ref: Ref<TabBarRefObject>) => {
    const {
      texts,
      height = 45,
      safeMargins = 16,
      slideTextColor = colors['lightTheme'].grey,
      sliderTextColor = colors['lightTheme'].textPrimary,
      sliderBackgroundColor = colors['lightTheme'].secondary,
      slideBackgroundColor = colors['lightTheme'].brightGrayOpacity70,
      containerStyle = [],
      slider,
      onTabSlidingIndex,
      scrollListener,
    } = props;
    const sharedValue = useSharedValue(0);

    React.useImperativeHandle(ref, () => ({
      getXCoordinates,
      onTabTriggerAction,
    }));

    const getXCoordinates = () => {
      const xCoordinates = textXCoordinates.map((val) => val.x);
      return xCoordinates;
    };

    const measurements = getSliderSelectedWidth(safeMargins, texts.length);
    const pressableRef = React.useRef<View>(null);

    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [textXCoordinates, setTextXCoordinates] = React.useState(
      texts.map((val) => {
        return { x: 1, width: 0 };
      })
    );

    const onTabTriggerAction = (index: number) => {
      setCurrentIndex(index);
    };

    const onLayout = (event: LayoutChangeEvent, index: number) => {
      let temp = textXCoordinates;
      if (event.nativeEvent.layout.x !== textXCoordinates[index].x) {
        if (index === 0) {
          temp[0] = {
            x: 0,
            width: event.nativeEvent.layout.width,
          };
        } else {
          temp[index] = {
            x: event.nativeEvent.layout.x,
            width: event.nativeEvent.layout.width,
          };
        }
        setTextXCoordinates([...temp]);
      }
    };

    const onTabPressAnimate = (index: number) => {
      const xCoordinate = textXCoordinates[index].x;
      sharedValue.value = withSpring(xCoordinate, {
        mass: 0.5,
      });

      onTabTriggerAction(index);
      onTabSlidingIndex?.(index);
    };

    React.useEffect(() => {
      dispatch(updateTabsCurrentIndex(currentIndex));
    }, [currentIndex]);

    return (
      <View
        style={[
          globalStyles.borderR42,
          globalStyles.flexRowAlCenterJcSpaceEve,

          globalStyles.mT10,
          containerStyle,

          {
            backgroundColor: slideBackgroundColor,
            height: height,
            width: measurements.width,
          },
        ]}
      >
        {texts.map((val, index) => (
          <Pressable
            ref={pressableRef}
            key={Math.random() * index}
            onLayout={(event) => {
              onLayout(event, index);
            }}
            onPress={() => {
              onTabPressAnimate(index);
            }}
          >
            <Text
              style={[{ color: slideTextColor }, globalStyles.poppinSemiBold14]}
            >
              {val}
            </Text>
          </Pressable>
        ))}
        <TabSlider
          currentIndex={currentIndex}
          setCurrentIndex={onTabTriggerAction}
          sharedValue={sharedValue}
          slider={slider}
          texts={texts}
          xCoordinatesAndWidths={textXCoordinates}
          sliderBackgroundColor={sliderBackgroundColor}
          sliderTextColor={sliderTextColor}
          height={height}
          paddingHorizontal={6}
          onTabSlideEvent={(index) => {
            onTabSlidingIndex?.(index);
          }}
          scrollListener={scrollListener}
          safeMargins={safeMargins}
        />
      </View>
    );
  }
);
