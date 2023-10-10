import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  LOTTIE,
  SVGS,
  globalStyles,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Defs, Ellipse, Path, Pattern, Rect, Svg } from 'react-native-svg';

interface SplashScreenProps {}

const PatternBackground = (
  <Pattern
    id="CustomPattern"
    patternUnits="userSpaceOnUse"
    x="0"
    y="0"
    width="39.029"
    height="20.781"
    viewBox="0 0 39.029 20.781"
  >
    <Path
      d="M243.318,225.283c3.026,0,6.054.027,9.079-.012a11.971,11.971,0,0,1,4.135.551,10.27,10.27,0,0,1,5.032,3.688,10.31,10.31,0,0,1-.639,13.009,10.338,10.338,0,0,1-6.514,3.386,11.94,11.94,0,0,1-1.57.1c-5.928.008-11.856.038-17.784,0a10.38,10.38,0,0,1-9.8-6.709,10.364,10.364,0,0,1,3.753-12.133,9.643,9.643,0,0,1,5.644-1.867c2.889-.006,5.778,0,8.667,0Zm4.824,16.595q2.438,0,4.875,0a7.34,7.34,0,0,0,1.195-.084,6.257,6.257,0,0,0-.328-12.394,5.875,5.875,0,0,0-5.9,2.789c-1.9,3.054-3.635,6.21-5.441,9.324-.2.346-.192.36.205.36q2.7,0,5.4,0Zm-19.413-6.309a5.962,5.962,0,0,0,1.8,4.458,6.226,6.226,0,0,0,6.72,1.437,1.547,1.547,0,0,0,1.006-.828c.134-.294.315-.568.477-.849q1.734-3,3.47-6c.77-1.329,1.549-2.654,2.322-3.982.072-.123.255-.229.17-.382-.07-.126-.386-.064-.386-.064s-6.25-.008-9.374,0A6.264,6.264,0,0,0,228.729,235.569Z"
      transform="translate(-224.584 -225.24)"
      fill="rgba(231, 151, 54, 0.07)"
    />
    <Path
      d="M358.777,228.808c-3.479-4.1-7.339-4.1-10.285-3.653-4.113.621-6.649,4.752-6.649,4.752l-8.853,15.235-.341.581s12.454.046,18.06,0a10.443,10.443,0,0,0,6.107-1.945,10.125,10.125,0,0,0,2.4-2.4,12.156,12.156,0,0,0,.822-1.334,10.209,10.209,0,0,0-1.26-11.236Zm-2.934,10.151a5.874,5.874,0,0,1-4.769,2.609c-1.411.087-3.468.037-5.452.023-2.938-.021-5.7,0-5.7,0l.115-.245,5.424-9.269s1.634-2.557,4.051-2.843a6.308,6.308,0,0,1,6.122,2.264s2.943,3.091.206,7.462Z"
      transform="translate(-322.151 -224.962)"
      fill="rgba(72, 121, 162, 0.07)"
    />
  </Pattern>
);

export const SplashScreen: React.FC<SplashScreenProps> = () => {
  const [isSplashScreenVisible, setIsSplashScreenVisible] =
    React.useState(true);
  const closeSplashScreen = () => {
    setIsSplashScreenVisible(false);
  };

  return (
    <Modal visible={isSplashScreenVisible}>
      <Svg
        width="100%"
        height="100%"
        // viewBox={`0 0 800 400`}
        style={styles.svg}
      >
        <Defs>{PatternBackground}</Defs>
        {/* Use the pattern to fill the entire screen */}
        <Rect width="100%" height="100%" fill="url(#CustomPattern)" />
      </Svg>

      <View
        style={[
          globalStyles.flex1,
          globalStyles.justifyContentCenter,
          globalStyles.alignItemsCenter,
        ]}
      >
        <LinearGradient
          colors={['rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 0.6)']}
          style={{
            height: ACTUAL_WIDTH * 0.9,
            width: ACTUAL_WIDTH * 0.9,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: (ACTUAL_WIDTH * 0.9) / 2,
            overflow: 'hidden',
          }}
        >
          <LottieView
            source={LOTTIE.PharmLogo}
            loop={false}
            autoPlay
            speed={0.5}
            onAnimationFinish={closeSplashScreen}
            style={{
              height: ACTUAL_HEIGHT * 0.2,
              width: ACTUAL_WIDTH * 0.6,
              alignSelf: 'center',
            }}
          />
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: -1, // Make sure the pattern is behind other elements
  },
});
