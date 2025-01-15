import { dispatch, updateTabsCurrentIndex } from '@zonofi/seller-rtk-store';
import React, { forwardRef, Ref } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { Text } from '../common';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';

const MAX_TAB_WIDTH = 150;

interface TabBarProps {
  texts: string[];
  slideTextColor?: string;
  sliderTextColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  currScreenName: string;
  activeTabIndex?: number;
  activeTabHandle?: (index: number, isUpdateTabViewScroll?: boolean) => void;
}

interface TabBarRefObject {
  onTabScroll: (index: number) => void;
}
export const TabBar = forwardRef(
  (props: TabBarProps, ref: Ref<TabBarRefObject>) => {
    const {
      texts,
      slideTextColor = colors['lightTheme'].grey,
      sliderTextColor = colors['lightTheme'].textPrimary,
      textStyle = globalStyles.ttHovesMedium16,
      containerStyle = [],
      currScreenName,
      activeTabHandle,
      activeTabIndex = 0,
    } = props;

    React.useImperativeHandle(ref, () => ({
      onTabScroll,
    }));

    const pressableRef = React.useRef<View>(null);
    const tabBarRef = React.useRef<ScrollView>(null);

    const onTabScroll = (tabIndex: number) => {
      const screenWidth = ACTUAL_WIDTH;

      // Get tab width dynamically (you may adjust this value depending on the tab width)
      const tabWidth = MAX_TAB_WIDTH;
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

    const onTabPress = (index: number) => {
      onTabScroll(index);
      activeTabHandle?.(index, true);
    };

    React.useEffect(() => {
      dispatch(
        updateTabsCurrentIndex({
          currIndex: activeTabIndex,
          screen: currScreenName,
        })
      );
    }, [activeTabIndex]);

    return (
      <ScrollView
        ref={tabBarRef}
        horizontal
        contentContainerStyle={[
          globalStyles.flexRow,
          globalStyles.pH12,
          globalStyles.gap16,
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
            onPress={() => {
              onTabPress(index);
            }}
            style={[
              globalStyles.pH8,
              globalStyles.pB16,
              {
                borderBottomWidth: 2,
                borderBottomColor:
                  index === activeTabIndex ? sliderTextColor : 'transparent',
              },
            ]}
          >
            <Text
              style={[
                {
                  color:
                    index === activeTabIndex ? sliderTextColor : slideTextColor,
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
