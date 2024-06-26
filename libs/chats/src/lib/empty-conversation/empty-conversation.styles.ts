import { theme } from '@zonofi/common';
import { Dimensions, StyleSheet } from 'react-native';

const ACTUAL_HEIGHT = Dimensions.get('screen').height;

export const emptyConversationStyles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 24,
    flex: 1,
    justifyContent: 'flex-end',
    height: ACTUAL_HEIGHT * 0.7,
  },
  emptyMessage: {
    textAlign: 'center',
    color: theme.text.secondary,
  },
});
