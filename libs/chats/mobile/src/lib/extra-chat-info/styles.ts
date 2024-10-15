import { theme } from '@zonofi/common';
import { StyleSheet } from 'react-native';

export const extraInfoStyles = StyleSheet.create({
  extraChatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  optedOut: {
    backgroundColor: '#dd360c',
  },
  messageNotSent: {
    backgroundColor: '#fde0d9',
  },
  optedOutText: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: '#ffffff',
    marginLeft: 10,
  },
  optedOutTextBold: {
    ...theme.fontConfig.semiBold,
    fontSize: 12,
    color: '#ffffff',
  },
  messageNotSentText: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: '#9b2408',
    marginLeft: 10,
  },
});
