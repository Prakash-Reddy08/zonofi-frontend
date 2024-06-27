import {
  LayoutChangeEvent,
  Pressable,
  StyleProp,
  Text,
  TextStyle,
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
import {
  dispatch,
  getWorkspace,
  store,
  updateTabsCurrentIndex,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../constants';
import { StatusBar } from 'react-native';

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
  textStyle?: StyleProp<TextStyle>;
  slider: SharedValue<number>;
  paddingHorizontal?: number;
  onTabSlidingIndex?: (index: number) => void;
  currScreenName: string;
  activeTabHandle?: (index: number) => void;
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
      textStyle = globalStyles.ttHovesMedium16,
      containerStyle = [],
      slider,
      onTabSlidingIndex,
      currScreenName,
      activeTabHandle,
    } = props;
    const sharedValue = useSharedValue(0);

    const workspace = getWorkspace(store.getState());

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
      texts.map(() => {
        return { x: 1, width: 0 };
      })
    );

    const onTabTriggerAction = (index: number) => {
      setCurrentIndex(index);
    };

    const onLayout = (event: LayoutChangeEvent, index: number) => {
      if (event.nativeEvent.layout.x !== textXCoordinates[index].x) {
        const newTemp1 = {
          x: event.nativeEvent.layout.x,
          width: event.nativeEvent.layout.width + 5,
        };
        setTextXCoordinates((prevCoordinates) => {
          const newTemp = [...prevCoordinates];
          newTemp[index] = { ...newTemp1 };
          return newTemp;
        });
      }
    };

    const onTabPressAnimate = (index: number) => {
      const xCoordinate = textXCoordinates[index].x;
      sharedValue.value = withSpring(xCoordinate, {
        mass: 0.5,
      });

      onTabTriggerAction(index);
      onTabSlidingIndex?.(index);
      activeTabHandle?.(index);
    };

    React.useEffect(() => {
      dispatch(
        updateTabsCurrentIndex({
          currIndex: currentIndex,
          screen: currScreenName,
        })
      );
    }, [currentIndex]);

    return (
      <>
        <StatusBar translucent backgroundColor={'transparent'} />
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.pH16,
            globalStyles.gap16,
            globalStyles.pT4,
            globalStyles.borderSolidBottomWidth1,
            {
              borderBottomColor: colors['lightTheme'].grey50Opacity,
              backgroundColor: colors['lightTheme'].white,
            },
            containerStyle,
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
              style={[
                globalStyles.pH8,
                globalStyles.pB16,
                {
                  borderBottomWidth: 2,
                  borderBottomColor:
                    index === currentIndex ? sliderTextColor : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  {
                    color:
                      index === currentIndex ? sliderTextColor : slideTextColor,
                  },
                  textStyle,
                ]}
              >
                {val}
              </Text>
            </Pressable>
          ))}
          {/* <TabSlider
            currentIndex={currentIndex}
            setCurrentIndex={onTabTriggerAction}
            sharedValue={sharedValue}
            slider={slider}
            texts={texts}
            xCoordinatesAndWidths={textXCoordinates}
            sliderBackgroundColor={sliderBackgroundColor}
            sliderTextColor={sliderTextColor}
            textStyle={textStyle}
            height={height}
            onTabSlideEvent={(index) => {
              onTabSlidingIndex?.(index);
            }}
          /> */}
        </View>
      </>
    );
  }
);
