import React from 'react';
import Svg, { Path, LinearGradient, Stop, Defs } from 'react-native-svg';
import { View, Text, StyleSheet } from 'react-native';
import { useCountdown } from 'react-native-countdown-circle-timer';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface CountdownTimerProps {
  duration: number;
  timerSize: number;
  component: (time: number) => React.ReactNode[] | React.ReactNode;
  direction: 'vertical' | 'horizontal';
  offsets: number[];
  colors: string[];
  strokeColor: string;
  onTimerComplete?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  duration,
  timerSize,
  component,
  direction,
  offsets,
  colors,
  strokeColor,
  onTimerComplete,
}) => {
  const {
    path,
    pathLength,
    stroke,
    strokeDashoffset,
    remainingTime,
    elapsedTime,
    size,
    strokeWidth,
  } = useCountdown({
    size: timerSize,
    duration: duration,
    isPlaying: true,
    colors: 'url(#linear-gradient)',
    strokeWidth: 9,
    onComplete: onTimerComplete,
  });

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient
            id="linear-gradient"
            x1={direction === 'horizontal' ? '1' : '0'}
            y2={'0'}
            x2="0"
            y1={direction === 'vertical' ? '1' : '0'}
          >
            {offsets.map((value, index) => {
              return (
                <Stop
                  key={index}
                  offset={value.toString()}
                  stopColor={colors[index]}
                />
              );
            })}
          </LinearGradient>
        </Defs>
        <Path
          d={path}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
        {elapsedTime !== duration && (
          <Path
            d={path}
            fill="none"
            stroke={stroke}
            strokeLinecap="round"
            strokeWidth={strokeWidth}
            strokeDasharray={pathLength}
            strokeDashoffset={strokeDashoffset}
          />
        )}
      </Svg>
      <View style={styles.time}>{component(remainingTime)}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  time: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});
