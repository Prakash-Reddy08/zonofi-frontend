import { theme } from '@zonofi/common';
import { StyleSheet } from 'react-native';

export const chatStyles = StyleSheet.create({
  flexRowAlCenterJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRowAlCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fontSemiBold20: { ...theme.fontConfig.semiBold, fontSize: 20 },
  fontSemiBold14: { ...theme.fontConfig.semiBold, fontSize: 14 },
  fontRegular12: { ...theme.fontConfig.regular, fontSize: 12 },
  fontRegular10: { ...theme.fontConfig.regular, fontSize: 10 },
});
