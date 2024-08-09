import { StyleSheet } from 'react-native';
import { ACTUAL_HEIGHT } from '../styles';
import { colors, theme } from '@zonofi/common';

export const msgListStyles = StyleSheet.create({
  emptyContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    flex: 1,
    justifyContent: 'flex-end',
    height: ACTUAL_HEIGHT * 0.7,
  },
  emptyMessage: {
    textAlign: 'center',
  },
  unread: {
    alignSelf: 'center',
    backgroundColor: theme.chat.unreadCount.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    position: 'absolute',
    top: 20,
    zIndex: 10,
    flexDirection: 'row',
    alignContent: 'center',
  },
  dateContainer: {
    marginVertical: 8,
  },
  dateSeparator: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: colors.gainsboro,
  },
});
