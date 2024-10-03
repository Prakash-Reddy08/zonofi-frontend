import React, { useState } from 'react';
import { View, StyleProp, ViewStyle, ColorValue } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { Picker } from '@react-native-picker/picker';

interface AnimatedPickerProps {
  dataList: any[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  editable?: boolean;
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  labelTextStyle?: string;
  labeltextColor?: ColorValue;
}

export const AnimatedPicker: React.FC<AnimatedPickerProps> = ({
  dataList,
  selectedValue,
  onValueChange,
  editable = false,
  label = Strings.STATE,
  containerStyle,
  labelTextStyle,
  labeltextColor,
}) => {
  const animatedShared = useSharedValue(0);
  const [pickerHeight, setPickerHeight] = useState(0);
  const [labelHeight, setLabelHeight] = useState(0);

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

  // Animated label style
  const animatedLabelStyle = useAnimatedStyle(() => {
    const topValue = pickerHeight / 2 - labelHeight / 2 + 8;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topValue, -7]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      color:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle || globalStyles.ttHovesBold10.fontFamily,
    };
  });

  return (
    <View
      style={[globalStyles.mT10, containerStyle]}
      onLayout={(event) => {
        setPickerHeight(event.nativeEvent.layout.height);
      }}
    >
      {/* Picker container */}
      <View
        style={[
          globalStyles.borderWidth1,
          globalStyles.borderRd12,
          {
            borderColor: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        <Picker
          enabled={!editable}
          selectedValue={selectedValue}
          onValueChange={(itemValue) => {
            onValueChange(itemValue);
          }}
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.height50,
            {
              opacity: editable ? 0.5 : 1,
              color: colors['lightTheme'].secondaryTextBlack,
            },
          ]}
          itemStyle={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].secondaryTextBlack,
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          {dataList.map((stateItem) => (
            <Picker.Item
              key={stateItem.id}
              label={stateItem.name}
              value={stateItem.name}
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].secondaryTextBlack,
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            />
          ))}
        </Picker>
      </View>

      {/* Animated label */}
      <Animated.Text
        style={[
          globalStyles.posAbsolute,
          animatedLabelStyle,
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
        {label}
      </Animated.Text>
    </View>
  );
};
