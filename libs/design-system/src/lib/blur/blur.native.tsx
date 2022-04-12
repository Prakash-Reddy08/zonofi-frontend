import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { BlurView } from '@react-native-community/blur';
/* eslint-disable-next-line */
export interface BlurProps {
  children: React.ReactNode;
}

export const Blur: React.FC<BlurProps> = ({ children }) => {
  return (
    <>
      <BlurView
        style={styles.absolute}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      {children}
    </>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
export default Blur;
