import React from 'react';
import { View, StyleProp, ViewStyle, ColorValue } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Dropdown } from 'react-native-element-dropdown';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { isAndroid } from '@zonofi/common';

interface AnimatedPickerProps {
  dataList: any[];
  selectedValue: string | number;
  onValueChange: (value: string | number) => void;
  editable?: boolean;
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  labelTextStyle?: string;
  labeltextColor?: ColorValue;
  borderColor?: ColorValue;
  valueType?: string;
  labelType?: string;
  mode?: 'auto' | 'default' | 'modal';
}

export const AnimatedPicker: React.FC<AnimatedPickerProps> = ({
  dataList = [],
  selectedValue,
  onValueChange,
  editable = true,
  label = Strings.STATE,
  containerStyle,
  labeltextColor = colors['lightTheme'].textPrimary,
  borderColor = colors['lightTheme'].textSecondary,
  labelTextStyle = globalStyles.ttHovesDemiBold10.fontFamily,
  valueType = 'name',
  labelType = 'name',
  mode = 'default',
}) => {
  const animatedShared = useSharedValue(0);
  const [heights, setHeights] = React.useState({
    containerHeight: 0,
    labelHeight: 0,
  });

  React.useEffect(() => {
    if (selectedValue) {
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
  }, [selectedValue]);

  const animatedLabelStyle = useAnimatedStyle(() => {
    const topValue = heights.containerHeight / 2 - heights.labelHeight / 2 + 16;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topValue, -6]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

  const dropdownData = dataList.map((item) => ({
    label: item[labelType],
    value: item[valueType],
  }));

  return (
    <View
      style={[globalStyles.mT10, containerStyle]}
      onLayout={(event) => {
        setHeights({
          containerHeight: event.nativeEvent.layout.height,
          ...heights,
        });
      }}
    >
      <View
        style={[
          globalStyles.borderWidth1,
          globalStyles.borderRd8,
          {
            borderColor: borderColor,
          },
        ]}
      >
        <Dropdown
          disable={!editable}
          data={dropdownData}
          labelField="label"
          valueField="value"
          value={selectedValue}
          onChange={(item) => onValueChange(item.value)}
          style={[globalStyles.height47, globalStyles.pH12, globalStyles.pV0]}
          placeholder=""
          itemTextStyle={{
            fontFamily: globalStyles.ttHovesMedium16.fontFamily,
            color: colors['lightTheme'].secondaryTextBlack,
          }}
          selectedTextStyle={{
            fontFamily: globalStyles.ttHovesMedium16.fontFamily,
            color: colors['lightTheme'].secondaryTextBlack,
          }}
          activeColor={colors['lightTheme'].snowColor}
          containerStyle={{
            borderRadius: 8,
            backgroundColor: colors['lightTheme'].white,
            marginTop: isAndroid() ? -20 : undefined,
            height: 250,
          }}
          mode={mode}
        />
      </View>

      <Animated.Text
        style={[
          globalStyles.posAbsolute,
          animatedLabelStyle,
          {
            left: 12,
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
        {label}
      </Animated.Text>
    </View>
  );
};
