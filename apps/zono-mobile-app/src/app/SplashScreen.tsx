import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  LOTTIE,
  PoweredBy,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Modal, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ProgressBar } from 'react-native-paper';

interface SplashScreenProps {}

export const SplashScreen: React.FC<SplashScreenProps> = () => {
  const [isSplashScreenVisible, setIsSplashScreenVisible] =
    React.useState(true);
  const closeSplashScreen = () => {
    setIsSplashScreenVisible(false);
  };

  return (
    <Modal visible={isSplashScreenVisible}>
      <LinearGradient
        colors={[
          colors['lightTheme'].persianBlue,
          colors['lightTheme'].lavenderBlue,
          colors['lightTheme'].white,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.7 }}
        style={[globalStyles.flex1, globalStyles.alignItemsCenter]}
      >
        <View style={[globalStyles.flex80Percent]} />

        <View style={[globalStyles.flex1]}>
          <LottieView
            source={LOTTIE.PharmLogo}
            loop={false}
            autoPlay
            speed={0.4}
            onAnimationFinish={closeSplashScreen}
            style={[
              {
                height: ACTUAL_HEIGHT * 0.2,
                width: ACTUAL_WIDTH * 0.6,
              },
              globalStyles.alignSelfCenter,
            ]}
          />
          <View style={[globalStyles.mH24]}>
            <ProgressBar
              progress={0.5}
              indeterminate
              color={colors['lightTheme'].persianBlue}
              style={[globalStyles.borderRd8]}
            />
          </View>
        </View>
        <PoweredBy
          containerStyle={[
            globalStyles.flexRowAlCenter,
            globalStyles.alignSelfCenter,
          ]}
          textStyle={[
            globalStyles.poppinMedium10,
            globalStyles.mR4,
            { color: colors['lightTheme'].textPrimary },
          ]}
        />
      </LinearGradient>
    </Modal>
  );
};
