import React from 'react';
import {
  ColorValue,
  ScrollView,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface SelectInputProps {
  onPress: () => void;
  /* 
  Indicator to show whether Select Input has any value or not
  */
  isEmpty: boolean;
  placeholderText: string;
  isDisabled?: boolean;
  children?: React.ReactNode;

  labeltextColor?: ColorValue;
  labelTextStyle?: string;
  labelBackGroundColor?: ColorValue;
  containerStyle?: StyleProp<ViewStyle>;
  borderColor?: ColorValue;
  borderRadius?: number;
}

/**
 * Select Input component
 * - A customizable select input component that animates the placeholder label
 *   and displays provided content when filled.
 * - Triggers a modal or custom onPress behavior when clicked.
 */
export const SelectInput: React.FC<SelectInputProps> = ({
  onPress,
  isEmpty = true,
  placeholderText,
  children,
  isDisabled = false,
  labeltextColor = colors['lightTheme'].textPrimary,
  labelTextStyle = globalStyles.ttHovesBold10.fontFamily,
  labelBackGroundColor = colors['lightTheme'].white,
  borderColor = colors['lightTheme'].textSecondary,
  borderRadius = 12,
  containerStyle,
}) => {
  const animatedShared = useSharedValue(0);
  const [heights, setHeights] = React.useState({
    containerHeight: 0,
    labelHeight: 0,
  });

  const animatedStyle = useAnimatedStyle(() => {
    const topVal = heights.containerHeight / 2 - heights.labelHeight / 2;

    const top = interpolate(animatedShared.value, [0, 1], [topVal, -6]);
    const fontSize = interpolate(animatedShared.value, [0, 1], [16, 10]);

    return {
      top,
      fontSize,
      color: labeltextColor,
      position: 'absolute',
      left: 14,
      borderWidth: 0,
      backgroundColor: labelBackGroundColor || colors['lightTheme'].white,
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

  React.useEffect(() => {
    animatedShared.value = withTiming(isEmpty ? 0 : 1, {
      duration: 250,
      easing: Easing.linear,
    });
  }, [isEmpty]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      onLayout={(event) => {
        setHeights({
          ...heights,
          containerHeight: event.nativeEvent.layout.height,
        });
      }}
      style={containerStyle}
    >
      <ScrollView
        style={[
          globalStyles.borderWidth1,
          globalStyles.p16,
          {
            borderColor: borderColor || colors['lightTheme'].textSecondary,
            borderRadius,
          },
        ]}
        keyboardShouldPersistTaps={'always'}
      >
        <View
          style={[
            globalStyles.gap12,
            globalStyles.flexWrap,
            globalStyles.flexRow,
          ]}
        >
          {isEmpty ? (
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {placeholderText}
            </Text>
          ) : (
            children
          )}
        </View>
      </ScrollView>
      <Animated.Text
        style={[animatedStyle]}
        onLayout={(event) => {
          setHeights({
            ...heights,
            labelHeight: event.nativeEvent.layout.height,
          });
        }}
      >
        {placeholderText}
      </Animated.Text>
    </TouchableOpacity>
  );
};
