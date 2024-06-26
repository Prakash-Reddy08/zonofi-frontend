import { theme } from '@zonofi/common';
import { Dimensions, StyleSheet } from 'react-native';

const ACTUAL_WIDTH = Dimensions.get('screen').width;

export const chatHeaderStyles = StyleSheet.create({
  container: {
    paddingTop: 40,
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  leftSection: {
    gap: 12,
  },
  title: { color: theme.text.primary, maxWidth: ACTUAL_WIDTH * 0.5 },
});
