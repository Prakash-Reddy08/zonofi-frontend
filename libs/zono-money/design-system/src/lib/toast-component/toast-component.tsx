import {
  ErrorVariants,
  Strings,
  // useAppSelector,
} from '@zonofi/zono-money-helpers';
// import {
//   getToast,
//   getToastVisibility,
//   hideToast,
//   store,
// } from '@zonofi/zono-money-store';
import {
  getToastState,
  showToast,
  useAppSelector,
  hideToast,
} from '@zonofi/seller-store';
import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Snackbar } from '../snackbar/snackbar';

/* eslint-disable-next-line */
export interface ToastComponentProps {}

export const ToastComponent: React.FC<ToastComponentProps> = () => {
  const toast = useAppSelector((state) => getToastState(state));
  const dispatch = useDispatch();

  const variantToColors = (variant: string) => {
    switch (variant) {
      case ErrorVariants.DANGER:
        return [
          colors.redLinearGradient.firstRedColor,
          colors.redLinearGradient.secondRedColor,
        ];
      case ErrorVariants.SUCCESS:
        return [
          colors.greenLinearGradient.firstGreenColor,
          colors.greenLinearGradient.secondGreenColor,
        ];
      case ErrorVariants.WARNING:
        return [
          colors.yellowLinearGradient.firstYellowColor,
          colors.yellowLinearGradient.secondYellowColor,
        ];
      default:
        return [
          colors.greenLinearGradient.firstGreenColor,
          colors.greenLinearGradient.secondGreenColor,
        ];
    }
  };
  return (
    <Snackbar
      borderRadius={10}
      colors={variantToColors('DANGER')}
      delay={10000}
      trigger={toast.canDisplay}
      dismiss={() => {
        dispatch(hideToast());
      }}
    >
      <View style={[styles.container, { padding: 20 }]}>
        <View style={styles.leftContainer}>
          <Text style={styles.headerText}>{toast.message}</Text>
          <Text style={styles.bodyText}>{toast.responseStatus}</Text>
        </View>
        <TouchableOpacity
          style={styles.rightContainer}
          onPress={() => {
            dispatch(hideToast());
          }}
        >
          <Text style={styles.dimissText}>{Strings.DISMISS}</Text>
        </TouchableOpacity>
      </View>
    </Snackbar>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 0,
    alignItems: 'center',
  },
  leftContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    flex: 1,
  },
  rightContainer: {
    alignItems: 'center',
  },
  headerText: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.opacity70,
  },
  bodyText: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 20,
    color: colors.zonoWhite.color,
  },
  dimissText: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.color,
  },
});
