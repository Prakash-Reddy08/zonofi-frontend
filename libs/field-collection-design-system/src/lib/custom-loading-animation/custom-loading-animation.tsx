import React from 'react';

import { View, StyleSheet } from 'react-native';
import Lottie from 'lottie-react-native';
import { PNGS } from '@zonofi/design-system';

/* eslint-disable-next-line */
interface CustomLoadingAnimationProps {}

export const CustomLoadingAnimation: React.FC<
  CustomLoadingAnimationProps
> = () => {
  return (
    <View style={styles.container}>
      <Lottie
        source={PNGS.LoadingDots}
        autoPlay
        loop
        style={styles.lottie}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10 },
  lottie: {
    transform: [{ scaleX: 0.6 }, { scaleY: 0.6 }],
    alignSelf: 'center',
  },
});
