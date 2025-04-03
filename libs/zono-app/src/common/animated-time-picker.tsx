import React from 'react';
import {
  TouchableOpacity,
  View,
  StyleProp,
  ViewStyle,
  ColorValue,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from './text';
import { TimePickerModal } from 'react-native-paper-dates';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';

interface AnimatedTimePickerProps {
  timeValue: string;
  onPress: () => void;
  visible: boolean;
  onDismissTime: () => void;
  onConfirmTime: (params: any) => void;
  title: string;
  labeltextColor?: ColorValue;
  labelTextStyle?: string;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  borderColor?: ColorValue;
}

export const AnimatedTimePicker: React.FC<AnimatedTimePickerProps> = ({
  timeValue,
  onPress,
  visible,
  onDismissTime,
  onConfirmTime,
  title,
  labeltextColor = colors['lightTheme'].textPrimary,
  labelTextStyle = globalStyles.ttHovesBold10.fontFamily,
  containerStyle,
  disabled = false,
  borderColor = colors['lightTheme'].textPrimary,
}) => {
  const animatedShared = useSharedValue(0);
  const [heights, setHeights] = React.useState({
    containerHeight: 0,
    labelHeight: 0,
  });

  React.useEffect(() => {
    animatedShared.value = withTiming(visible || timeValue ? 1 : 0, {
      duration: 250,
      easing: Easing.linear,
    });
  }, [visible, timeValue]);

  const animatedStyle = useAnimatedStyle(() => {
    const topVal = heights.containerHeight / 2 - heights.labelHeight / 2 + 16;

    const top = interpolate(animatedShared.value, [0, 1], [topVal, -6]);
    const fontSize = interpolate(animatedShared.value, [0, 1], [16, 10]);

    return {
      top,
      fontSize,
      position: 'absolute',
      backgroundColor: colors['lightTheme'].white,
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

  const getTimeValues = (time: string) => {
    // If time is empty, return current time
    if (!time) {
      const now = new Date();
      return {
        hours: now.getHours(),
        minutes: now.getMinutes(),
      };
    }

    // Otherwise parse the existing time value
    const [timePart, period] = time.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    return { hours, minutes };
  };

  const { hours, minutes } = getTimeValues(timeValue);

  return (
    <View
      onLayout={(event) => {
        setHeights({
          containerHeight: event.nativeEvent.layout.height,
          ...heights,
        });
      }}
      style={containerStyle}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV14,
          globalStyles.pH12,
          globalStyles.borderRd8,
          globalStyles.borderWidth1,
          {
            borderColor: borderColor,
          },
        ]}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {timeValue || 'Select Time'}
        </Text>

        <Icon
          type={'feather'}
          name={'clock'}
          color={colors['lightTheme'].secondaryBlack}
          size={17}
        />
      </TouchableOpacity>

      <Animated.Text
        style={[
          animatedStyle,
          {
            left: 12,
            color: labeltextColor,
          },
        ]}
        onLayout={(event) => {
          setHeights({
            labelHeight: event.nativeEvent.layout.height,
            ...heights,
          });
        }}
      >
        {title}
      </Animated.Text>

      <TimePickerModal
        visible={visible}
        onDismiss={onDismissTime}
        onConfirm={onConfirmTime}
        hours={hours}
        minutes={minutes}
        confirmLabel="apply"
        animationType="slide"
      />
    </View>
  );
};
