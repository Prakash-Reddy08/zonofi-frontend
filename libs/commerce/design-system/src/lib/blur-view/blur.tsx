import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native';

export default () => {
  return <View style={styles['blur']} />;
};

const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});
