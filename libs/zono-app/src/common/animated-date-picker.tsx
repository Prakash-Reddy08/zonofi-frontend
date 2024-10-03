import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  ColorValue,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { DatePickerModal } from 'react-native-paper-dates';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';

interface AnimatedDatePickerProps {
  title: string;
  dateValue: string;
  onDatePress: () => void;
  visible: boolean;
  date: Date | undefined;
  onDismissSingle: () => void;
  onConfirmSingle: (params: any) => void;
  containerStyle?: StyleProp<ViewStyle>;
  labeltextColor?: ColorValue;
  labelTextStyle?: string;
}

export const AnimatedDatePicker: React.FC<AnimatedDatePickerProps> = ({
  title,
  dateValue,
  onDatePress,
  date,
  onDismissSingle,
  onConfirmSingle,
  visible,
  containerStyle,
  labeltextColor,
  labelTextStyle,
}) => {
  const animatedShared = useSharedValue(0);

  const [containerHeight, setContainerHeight] = React.useState(0);
  const [labelHeight, setLabelHeight] = React.useState(0);

  // Trigger animation when focused or when there is a value
  React.useEffect(() => {
    if (visible || dateValue) {
      animatedShared.value = withTiming(1, {
        duration: 250,
        easing: Easing.linear,
      });
    } else {
      animatedShared.value = withTiming(0, {
        duration: 250,
        easing: Easing.linear,
      });
    }
  }, [visible, dateValue]);

  const animatedStyle = useAnimatedStyle(() => {
    let topVal = containerHeight / 2 - labelHeight / 2 + 12;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topVal, -6]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      color:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle || globalStyles.ttHovesBold10.fontFamily,
    };
  });

  return (
    <>
      <View
        onLayout={(event) => {
          setContainerHeight(event.nativeEvent.layout.height);
        }}
        style={containerStyle}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            {
              borderColor: colors['lightTheme'].textSecondary,
            },
          ]}
          onPress={onDatePress}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {dateValue || title}
          </Text>
          <SVGS.CalendarIcon />
        </TouchableOpacity>

        <Animated.Text
          style={[
            globalStyles.posAbsolute,
            animatedStyle,
            {
              left: 14,
              backgroundColor: 'white',
              color: labeltextColor || colors['lightTheme'].textPrimary,
            },
          ]}
          onLayout={(event) => {
            setLabelHeight(event.nativeEvent.layout.height);
          }}
        >
          {title}
        </Animated.Text>
      </View>

      <DatePickerModal
        locale="en"
        mode="single"
        visible={visible}
        onDismiss={onDismissSingle}
        date={date}
        onConfirm={onConfirmSingle}
        saveLabel="apply"
      />
    </>
  );
};
