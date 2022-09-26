import { fontConfig } from '@zonofi/zono-money-design-system';
import React from 'react';

import { View, Text, Pressable } from 'react-native';
import { Divider } from 'react-native-paper';
import Animated, {
  Extrapolate,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface ItemCalendarCarouselProps {
  animationValue: Animated.SharedValue<number>;
  item: {
    date: string;
    day: string;
  };
  index?: number;
  onPress?: () => void;
  currentIndex?: number;
}

export const ItemCalendarCarousel: React.FC<ItemCalendarCarouselProps> = ({
  animationValue,
  item,
  onPress,
  index,
  currentIndex,
}) => {
  const translateY = useSharedValue(0);

  const AnimatedDivider = Animated.createAnimatedComponent(Divider);

  const containerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      animationValue.value,
      [-1, 0, 1],
      [0.5, 1, 0.5],
      Extrapolate.CLAMP
    );

    const backgroundColor = interpolateColor(
      animationValue.value,
      [-1, 0, 1],
      ['transparent', '#1D1F24', 'transparent']
    );

    return {
      opacity,
      backgroundColor,
    };
  }, [animationValue]);

  const dividerHeight = useAnimatedStyle(() => {
    const height = interpolate(
      animationValue.value,
      [-1, 0, 1],
      [30, 0, 30],
      Extrapolate.CLAMP
    );

    return {
      height,
    };
  }, [animationValue]);

  const labelStyle = useAnimatedStyle(() => {
    const fontSize = interpolate(
      animationValue.value,
      [-1, -0.4, 0, 0.4, 1],
      [17, 19, 25, 19, 17]
    );

    const color = interpolateColor(
      animationValue.value,
      [-1, 0, 1],
      [colors.slateGrey.color, colors.white.color, colors.slateGrey.color]
    );

    return {
      color,
      fontSize,
    };
  }, [animationValue, translateY]);

  const onPressIn = React.useCallback(() => {
    translateY.value = withTiming(-8, { duration: 250 });
  }, [translateY]);

  const onPressOut = React.useCallback(() => {
    translateY.value = withTiming(0, { duration: 250 });
  }, [translateY]);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={{ flexDirection: 'row', alignItems: 'center' }}
    >
      <Animated.View
        style={[
          {
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 7,
            height: hp(8),
            width: wp(15),
            marginTop: 10,
          },
          containerStyle,
        ]}
      >
        <Animated.Text
          style={[
            { color: '#26292E', ...fontConfig.default.circularStdMedium },
            labelStyle,
          ]}
        >
          {item.date}
        </Animated.Text>
        <Text
          style={{
            ...fontConfig.default.circularStdRegular,
            fontSize: 12,
            color: colors.white.color,
          }}
        >
          {item.day}
        </Text>
      </Animated.View>
      {index !== currentIndex && (
        <AnimatedDivider
          style={[
            {
              backgroundColor: colors.arsenic.color,
              width: 1,
            },
            dividerHeight,
          ]}
        />
      )}
    </Pressable>
  );
};
