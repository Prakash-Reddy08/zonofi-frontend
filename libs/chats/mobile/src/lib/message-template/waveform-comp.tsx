import React, { useMemo } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

interface WaveformCompProps {
  width: number;
  height: number;
  progressAnim: Animated.Value;
}

const barWidth = 2;
const barGap = 1;
const barColor = '#D9D9D9';
const playedColor = '#595959';

export const WaveformComp: React.FC<WaveformCompProps> = ({
  width,
  height,
  progressAnim,
}) => {
  const bars = useMemo(() => {
    const totalBars = Math.floor(width / (barWidth + barGap));
    return Array.from({ length: totalBars }, () => Math.random() * 0.6 + 0.4);
  }, []);

  const animatedWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width],
  });

  return (
    <View>
      {/* Base waveform */}
      <Svg width={width} height={height}>
        {bars.map((amp, i) => {
          const barH = amp * height * 0.6;
          const x = i * (barWidth + barGap);
          const y = (height - barH) / 2;
          return (
            <Rect
              key={`bar-${i}`}
              x={x}
              y={y}
              width={barWidth}
              height={barH}
              rx={barWidth / 2}
              fill={barColor}
            />
          );
        })}
      </Svg>

      {/* Animated overlay */}
      <Animated.View
        style={[
          styles.animatedView,
          {
            width: animatedWidth,
            height,
          },
        ]}
      >
        <Svg width={width} height={height}>
          {bars.map((amp, i) => {
            const barH = amp * height * 0.6;
            const x = i * (barWidth + barGap);
            const y = (height - barH) / 2;
            return (
              <Rect
                key={`played-${i}`}
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={barWidth / 2}
                fill={playedColor}
              />
            );
          })}
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  animatedView: {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden',
  },
});
