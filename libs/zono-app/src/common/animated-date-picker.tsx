import React from 'react';
import {
  View,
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
import { Strings } from '../constants';
import moment from 'moment';
import { isUndefined } from 'lodash';
import { Text } from './text';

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
  borderColor?: ColorValue;
  disabled?: boolean;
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
  disabled = false,
  labeltextColor = colors['lightTheme'].textPrimary,
  borderColor = colors['lightTheme'].textSecondary,
  labelTextStyle = globalStyles.ttHovesBold10.fontFamily,
}) => {
  const animatedShared = useSharedValue(0);

  const [heights, setHeights] = React.useState({
    containerHeight: 0,
    labelHeight: 0,
  });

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
    let topVal = heights.containerHeight / 2 - heights.labelHeight / 2 + 16;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topVal, -6]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

  return (
    <>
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
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            {
              borderColor: borderColor,
              opacity: disabled ? 0.4 : 1,
            },
          ]}
          onPress={onDatePress}
          disabled={disabled}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {!isUndefined(date) && moment(date).isValid()
              ? `${Strings.X.replace(
                  'X',
                  `${moment(date).format('DD/MM/YYYY')}`
                )}`
              : dateValue}
          </Text>
          <SVGS.CalendarIcon />
        </TouchableOpacity>

        <Animated.Text
          style={[
            globalStyles.posAbsolute,
            animatedStyle,
            {
              left: 14,
              backgroundColor: colors['lightTheme'].white,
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
