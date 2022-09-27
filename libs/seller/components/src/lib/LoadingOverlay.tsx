import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

const LoadingOverlay = (props) => (
  <View style={[styles.container, StyleSheet.absoluteFill]}>
    <ActivityIndicator size="large" color="#fff" {...props} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
});

export default LoadingOverlay;
