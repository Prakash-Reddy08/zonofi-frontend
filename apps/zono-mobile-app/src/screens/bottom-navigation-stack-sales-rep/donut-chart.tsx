import React, { FC } from 'react';

import {
  AnimatedProp,
  Canvas,
  Paint,
  Path,
  SkFont,
  Skia,
  SweepGradient,
  Text,
  rect,
  vec,
} from '@shopify/react-native-skia';
import { StyleSheet, View } from 'react-native';
import { ACTUAL_WIDTH } from '@zonofi/zono-app';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';

interface CircularProgressProps {
  strokeWidth: number;
  radius: number;
  backgroundColor: string;
  percentageComplete: AnimatedProp<number>;
  font: SkFont;
  smallerFont: SkFont;
  targetPercentage: number;
}

export const DonutChart: FC<CircularProgressProps> = ({
  strokeWidth,
  radius,
  percentageComplete,
  font,
  targetPercentage,
  smallerFont,
}) => {
  //   const innerRadius = radius - strokeWidth / 2;
  //   const targetText = `${targetPercentage * 100}`;

  //   const path = Skia.Path.Make();
  //   //   path.addCircle(radius, radius, innerRadius);

  //   const startAngle = -Math.PI; // Start angle for semi-circle (180 degrees)
  //   const endAngle = Math.PI;

  //   const rect1 = rect(0, 0, radius * 2, radius * 2); // End angle for semi-circle (0 degrees)
  //   path.addArc(
  //     rect1, // Use full canvas rect
  //     startAngle,
  //     endAngle
  //   );

  const padding = 60;
  const strokeWidth1 = 16;
  const strokeWidth2 = 26;
  const viewWidth = ACTUAL_WIDTH - 2 * padding;
  const drawWidth = viewWidth - strokeWidth * 2;

  const path = Skia.Path.Make();
  path.moveTo(0, viewWidth / 2);

  path.addArc(
    { x: strokeWidth1, y: strokeWidth1, width: drawWidth, height: drawWidth },
    180,
    180
  );

  const animationState = useSharedValue(0);

  const animateChart = () => {
    animationState.value = 0;
    animationState.value = withTiming(0.4, {
      duration: 2000,
      easing: Easing.inOut(Easing.cubic),
    });
  };

  React.useEffect(() => {
    animateChart();
  }, []);

  return (
    <View
      style={{
        marginTop: padding,

        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Canvas style={{ width: viewWidth, height: viewWidth / 1.5 }}>
        <Path path={path} color={'transparent'}>
          <Paint
            style={'stroke'}
            strokeWidth={strokeWidth1}
            strokeCap={'round'}
            color={'#BCC3D8'}
          />
        </Path>
        <Path path={path} color={'transparent'} end={animationState}>
          <Paint
            style={'stroke'}
            strokeWidth={strokeWidth2}
            strokeCap={'round'}
          >
            <SweepGradient
              c={vec(viewWidth / 2, viewWidth / 2 + strokeWidth2)}
              colors={['#004DBF', '#0067FF']}
              start={180}
              end={180 + 180 * 0.4}
            />
          </Paint>
        </Path>

        {/* <Text
          x={innerRadius - width / 2}
          y={radius + strokeWidth}
          text={targetText}
          font={font}
          opacity={percentageComplete}
          color="black"
        />
        <Text
          x={innerRadius - titleWidth / 2}
          y={radius + 45}
          text={'Power'}
          font={smallerFont}
          opacity={percentageComplete}
          color="black"
        /> */}
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
