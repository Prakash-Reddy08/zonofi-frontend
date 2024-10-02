import React, { useState } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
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
  dataList: { id: string; name: string }[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  editable?: boolean;
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const AnimatedPicker: React.FC<AnimatedPickerProps> = ({
  dataList,
  selectedValue,
  onValueChange,
  editable = false,
  label = Strings.STATE,
  containerStyle,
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

  // Animated style for the label
  const animatedLabelStyle = useAnimatedStyle(() => {
    const topValue = pickerHeight / 2 - labelHeight / 2 + 8;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topValue, -10]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      color:
        animatedShared.value === 0
          ? colors['lightTheme'].textSecondary
          : colors['lightTheme'].primaryTextBlack,
    };
  });

  return (
    <View
      style={[globalStyles.mT10, containerStyle]}
      onLayout={(event) => {
        setPickerHeight(event.nativeEvent.layout.height);
      }}
    >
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

      <Animated.Text
        style={[
          globalStyles.posAbsolute,
          animatedLabelStyle,
          {
            left: 12,
            backgroundColor: 'white',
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
