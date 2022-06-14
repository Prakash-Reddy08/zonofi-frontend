import React from 'react';
import Svg, { LinearGradient, Stop, Defs } from 'react-native-svg';
import { View } from 'react-native';
import {
  ColorHex,
  CountdownCircleTimer,
} from 'react-native-countdown-circle-timer';

/* eslint-disable-next-line */
export interface CountdownTimerProps {
  duration: number;
  timerSize: number;
  component: (time: number) => React.ReactNode[] | React.ReactNode;
  direction: 'vertical' | 'horizontal';
  offsets: number[];
  colors: string[];
  strokeColor: ColorHex;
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
  return (
    <View style={{ height: timerSize, width: timerSize }}>
      <Svg width={timerSize} height={timerSize}>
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
      </Svg>
      <CountdownCircleTimer
        colors="url(#linear-gradient)"
        duration={duration}
        size={timerSize}
        onComplete={onTimerComplete}
        isPlaying={true}
        strokeLinecap="round"
        trailColor={strokeColor}
      >
        {({ remainingTime }) => component(remainingTime)}
      </CountdownCircleTimer>
    </View>
  );
};
