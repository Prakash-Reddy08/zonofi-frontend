import React from 'react';
import { Animated, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';

interface Props {
  color?: string;
  diameter?: number;
  duration?: number;
  initialDiameter?: number;
  numPulses?: number;
  pulseStyle?: ViewStyle;
  speed?: number;
  containerStyle?: ViewStyle;
}

interface Pulse {
  pulseKey: number;
  diameter: Animated.Value;
  opacity: Animated.Value;
  borderRadius: Animated.Value;
  centerOffset: number;
}

export const AnimatedPulse: React.FC<Props> = ({
  color = colors['lightTheme'].brandiesBlue,
  diameter = 5,
  pulseStyle = {},
  containerStyle = {
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  duration = 2000,
  speed = 1000,
  numPulses = 3,
}) => {
  const pulses = React.useMemo<Pulse[]>(
    () =>
      Array(numPulses)
        .fill(0)
        .map((_item, index) => {
          return {
            centerOffset: 0,
            pulseKey: index,
            opacity: new Animated.Value(0.8),
            diameter: new Animated.Value(0),
            borderRadius: new Animated.Value(0),
          };
        }),
    [numPulses]
  );

  React.useEffect(() => {
    pulses.forEach((pulse, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.parallel([
            Animated.timing(pulse.diameter, {
              toValue: diameter,
              duration: speed,
              useNativeDriver: false,
            }),
            Animated.timing(pulse.opacity, {
              toValue: 0.2,
              duration: speed,
              useNativeDriver: false,
            }),
            Animated.timing(pulse.borderRadius, {
              toValue: diameter / 2,
              duration: speed,
              useNativeDriver: false,
            }),
          ])
        ).start();
      }, index * duration);
    });
  }, [diameter, duration, pulses]);

  return (
    <View
      style={[globalStyles.alCentJcCenter, containerStyle, { width: diameter }]}
    >
      {pulses.map((pulse) => (
        <Animated.View
          key={`animated_pulse_${pulse.pulseKey}`}
          style={[
            globalStyles.flex1,
            globalStyles.posAbsolute,
            {
              backgroundColor: color,
              width: pulse.diameter,
              height: pulse.diameter,
              opacity: pulse.opacity,
              borderRadius: pulse.borderRadius,
            },
            pulseStyle,
          ]}
        />
      ))}
    </View>
  );
};
