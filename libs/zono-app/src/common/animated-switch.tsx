import { useEffect, useState } from 'react';
import { Pressable, View, Animated, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../styles';
import { isIos } from '@zonofi/common';

export const Switch = (props: {
  value: boolean;
  onValueChange: () => void;
  defaultStyles?: {
    bgColor: string;
    headColor: string;
  };
  activeStyles?: {
    bgColor: string;
    headColor: string;
  };
  containerWidth?: number;
}) => {
  const {
    value,
    onValueChange,
    defaultStyles: customDefaultStyles,
    activeStyles: customActiveStyles,
    containerWidth = 36,
  } = props;

  const defaultStyles = customDefaultStyles || {
    bgColor: colors['lightTheme'].transparentBlack,
    headColor: colors['lightTheme'].midnightBlue,
  };

  const activeStyles = customActiveStyles || {
    bgColor: colors['lightTheme'].vividBlue,
    headColor: colors['lightTheme'].white,
  };

  const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const outputRange =
    containerWidth === 36 ? [2, 19] : [2, containerWidth - 17];

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: outputRange,
  });

  const currentStyles = value ? activeStyles : defaultStyles;

  return (
    <Pressable
      onPress={onValueChange}
      style={[
        styles.pressable,
        isIos() && globalStyles.shadowEffect,
        { backgroundColor: currentStyles.bgColor, elevation: 5 },
      ]}
    >
      <View style={[styles.innerContainer, { width: containerWidth }]}>
        <Animated.View
          style={{
            transform: [{ translateX }],
          }}
        >
          <View
            style={[styles.head, { backgroundColor: currentStyles.headColor }]}
          />
        </Animated.View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    height: 20,
    borderRadius: 16,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    position: 'relative',
    borderRadius: 16,
  },
  head: {
    width: 15,
    height: 15,
    borderRadius: 100,
  },
});
