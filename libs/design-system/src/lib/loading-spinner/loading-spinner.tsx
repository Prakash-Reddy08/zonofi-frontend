import React from 'react';
import { StyleSheet } from 'react-native';

import { ActivityIndicator } from 'react-native-paper';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface LoadingSpinnerProps {}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({}) => {
  return (
    <ActivityIndicator
      color={colors.lightGrey.color}
      animating
      size={'large'}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
