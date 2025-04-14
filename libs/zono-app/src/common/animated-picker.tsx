import React from 'react';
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
  borderColor?: ColorValue;
  valueType?: string;
  labelType?: string;
  mode?: 'dropdown' | 'dialog';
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
  labelTextStyle = globalStyles.ttHovesBold10.fontFamily,
  valueType = 'name',
  labelType = 'name',
  mode,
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

  // Animated label style
  const animatedLabelStyle = useAnimatedStyle(() => {
    const topValue = heights.containerHeight / 2 - heights.labelHeight / 2 + 16;
    return {
      top: interpolate(animatedShared.value, [0, 1], [topValue, -7]),
      fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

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
      {/* Picker container */}
      <View
        style={[
          globalStyles.borderWidth1,
          globalStyles.borderRd8,
          {
            borderColor: borderColor,
          },
        ]}
      >
        <Picker
          enabled={editable}
          selectedValue={selectedValue}
          onValueChange={(itemValue) => {
            onValueChange(itemValue);
          }}
          mode={mode}
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.height50,
            {
              color: colors['lightTheme'].secondaryTextBlack,
              top: -2,
            },
          ]}
          itemStyle={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].secondaryTextBlack,
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          dropdownIconColor={colors['lightTheme'].secondaryTextBlack}
        >
          {dataList?.map((stateItem) => (
            <Picker.Item
              key={stateItem.id}
              label={stateItem[labelType]}
              value={stateItem[valueType]}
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
