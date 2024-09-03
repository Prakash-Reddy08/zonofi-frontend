import React from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts, globalStyles } from '../styles';
import { Text } from './text';

interface CollapsableCardProps {}
export const CollapsableCard: React.FC<CollapsableCardProps> = () => {
  const [open, setOpen] = React.useState(false);
  const toggle = useSharedValue(0);
  const [textDimensions, setTextDimensions] = React.useState({
    textA: { height: 0, width: 0 },
    textB: { height: 0, width: 0 },
  });
  const toggleV = () => {
    toggle.value = withTiming(1, { duration: 300, easing: Easing.linear });
  };
  const animatedStyle = {
    textB: useAnimatedStyle(() => {
      const x = interpolate(
        toggle.value,
        [0, 1],
        [0, textDimensions.textA.width + 5]
      );
      const y = interpolate(
        toggle.value,
        [0, 1],
        [textDimensions.textA.height + 2, 0]
      );
      const fontSize = interpolate(toggle.value, [0, 1], [14, 10]);
      return {
        left: x,
        top: y,
        fontSize: fontSize,
      };
    }),
    viewA: useAnimatedStyle(() => {
      const x = interpolate(
        toggle.value,
        [0, 1],
        [100, textDimensions.textA.width / 2 + textDimensions.textB.width / 2]
      );
      return {
        marginLeft: x,
      };
    }),
  };
  return (
    <View style={{ flexDirection: 'row' }}>
      <View>
        <Text
          onTextLayout={(x) => {
            setTextDimensions({
              ...textDimensions,
              textA: {
                height: x.nativeEvent.lines[0].height,
                width: x.nativeEvent.lines[0].width,
              },
            });
          }}
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          Brand Name
        </Text>
        <Animated.Text
          allowFontScaling={false}
          onTextLayout={(x) => {
            setTextDimensions({
              ...textDimensions,
              textB: {
                height: x.nativeEvent.lines[0].height,
                width: x.nativeEvent.lines[0].width,
              },
            });
          }}
          style={[
            {
              color: colors['lightTheme'].textPrimary,
              ...fonts.poppinsMedium,
            },
            { position: 'absolute' },
            animatedStyle.textB,
          ]}
        >
          AstraZeneca
        </Animated.Text>
      </View>
      <Animated.View style={[animatedStyle.viewA]}>
        <Text
          onTextLayout={(x) => {
            setTextDimensions({
              ...textDimensions,
              textA: {
                height: x.nativeEvent.lines[0].height,
                width: x.nativeEvent.lines[0].width,
              },
            });
          }}
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          Brand Name
        </Text>
        <Animated.Text
          onTextLayout={(x) => {
            setTextDimensions({
              ...textDimensions,
              textB: {
                height: x.nativeEvent.lines[0].height,
                width: x.nativeEvent.lines[0].width,
              },
            });
          }}
          style={[
            {
              color: colors['lightTheme'].textPrimary,
              ...fonts.poppinsMedium,
              padding: 10,
            },
            { position: 'absolute' },
            animatedStyle.textB,
          ]}
        >
          AstraZeneca
        </Animated.Text>
      </Animated.View>
    </View>
  );
};
