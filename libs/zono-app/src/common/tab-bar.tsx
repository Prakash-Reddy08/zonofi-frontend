import { dispatch, updateTabsCurrentIndex } from '@zonofi/seller-rtk-store';
import React, { forwardRef, Ref } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';

const MAX_DAYBOOK_TAB_WIDTH = 150;

interface TabBarProps {
  texts: string[];
  onTabSliderChange: <T>(arg: T) => void;
  slideTextColor?: string;
  sliderTextColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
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
      slideTextColor = colors['lightTheme'].grey,
      sliderTextColor = colors['lightTheme'].textPrimary,
      textStyle = globalStyles.ttHovesMedium16,
      containerStyle = [],
      onTabSlidingIndex,
      currScreenName,
      activeTabHandle,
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

    const pressableRef = React.useRef<View>(null);
    const tabBarRef = React.useRef<ScrollView>(null);

    const scrollToTab = (tabIndex: number) => {
      const screenWidth = ACTUAL_WIDTH;

      // Get tab width dynamically (you may adjust this value depending on the tab width)
      const tabWidth = MAX_DAYBOOK_TAB_WIDTH;
      // Calculate if the current tab is overflowing on the right or left side
      const currentOffsetX = tabIndex * tabWidth;

      // If current tab is on the right side, scroll accordingly
      if (currentOffsetX + tabWidth > screenWidth) {
        tabBarRef.current?.scrollTo({
          x: currentOffsetX - screenWidth / 2,
          animated: true,
        });
      }

      // If the current tab is on the left side, scroll accordingly
      if (currentOffsetX < screenWidth) {
        tabBarRef.current?.scrollTo({
          x: currentOffsetX - screenWidth / 2,
          animated: true,
        });
      }
    };

    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [textXCoordinates, setTextXCoordinates] = React.useState(
      texts.map(() => {
        return { x: 1, width: 0 };
      })
    );

    const onTabTriggerAction = (index: number) => {
      setCurrentIndex(index);
      scrollToTab(index);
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
      <ScrollView
        ref={tabBarRef}
        horizontal
        contentContainerStyle={[
          globalStyles.flexRow,
          globalStyles.pH12,
          globalStyles.gap16,
          // globalStyles.pT4,
          globalStyles.borderBWith1,
          {
            borderBottomColor: colors['lightTheme'].background,
            backgroundColor: colors['lightTheme'].white,
          },
          containerStyle,
        ]}
        showsHorizontalScrollIndicator={false}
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
      </ScrollView>
    );
  }
);
