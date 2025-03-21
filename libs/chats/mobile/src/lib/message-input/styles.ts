import { colors, theme } from '@zonofi/common';
import { StyleSheet } from 'react-native';
import { ACTUAL_HEIGHT } from '../styles';

export const messageInputStyles = StyleSheet.create({
  container: {
    backgroundColor: theme.chat.input.container,
    paddingVertical: 16,
    marginTop: 5,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 8,
  },
  replyMsgRoot: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginTop: -16,
    marginBottom: 8,
    marginLeft: 4,
    borderRadius: 8,
    borderLeftWidth: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  replyMsg: { flexDirection: 'column' },
  inputBox: {
    paddingHorizontal: 16,
    marginHorizontal: 16,
    borderRadius: 8,
    backgroundColor: theme.chat.input.background,
  },
  optionsContainer: {
    paddingHorizontal: 16,
  },
  input: {
    maxHeight: ACTUAL_HEIGHT * 0.4,
    textAlignVertical: 'top',
  },
  quickActionButton: {
    borderRadius: 12,
    backgroundColor: colors.black,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
