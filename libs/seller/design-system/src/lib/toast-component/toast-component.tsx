import { getToast, hideToast } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { colors } from '@zonofi/shared';
import { ErrorVariants, Strings } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { fontConfig } from '../fonts/fonts';
//TO-DO
// import { Snackbar } from '@zonofi/zono-money-design-system';
/* eslint-disable-next-line */
export interface ToastComponentProps {}

export const ToastComponent: React.FC<ToastComponentProps> = () => {
  const toast = useAppSelector(getToast);
  const dispatch = useDispatch();

  const variantToColors = (variant: string) => {
    switch (variant) {
      case ErrorVariants.DANGER:
        return [
          colors.redLinearGradientToast.firstRedColor,
          colors.redLinearGradientToast.secondRedColor,
        ];
      case ErrorVariants.SUCCESS:
        return [
          colors.greenLinearGradientToast.firstGreenColor,
          colors.greenLinearGradientToast.secondGreenColor,
        ];
      case ErrorVariants.WARNING:
        return [
          colors.yellowLinearGradientToast.firstYellowColor,
          colors.yellowLinearGradientToast.secondYellowColor,
        ];
      default:
        return [
          colors.greenLinearGradientToast.firstGreenColor,
          colors.greenLinearGradientToast.secondGreenColor,
        ];
    }
  };
  return (
    // <Snackbar
    //   borderRadius={10}
    //   colors={variantToColors(toast.type)}
    //   delay={10000}
    //   trigger={toast.canDisplay}
    //   dismiss={() => {
    //     dispatch(hideToast());
    //   }}
    // >
    <View>
      <View style={[styles.container]}>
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
    </View>

    // </Snackbar>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 0,
    alignItems: 'center',
    padding: wp(2),
  },
  leftContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    flex: 1,
    paddingRight: wp(2),
  },
  rightContainer: {
    alignItems: 'center',
  },
  headerText: {
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.opacity70,
    ...fontConfig.default.bold,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.zonoWhite.color,
    ...fontConfig.default.regular,
  },
  dimissText: {
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.color,
    ...fontConfig.default.bold,
  },
});
