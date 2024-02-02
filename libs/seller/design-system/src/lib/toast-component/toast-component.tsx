import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Snackbar } from '../snackbar/snackbar';
import {
  dispatch,
  getToast,
  hideToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ErrorVariants,
  Strings,
  colors,
  fontConfig,
  isWeb,
} from '@zonofi/shared';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const isWebPlatform = isWeb();

/* eslint-disable-next-line */
export interface ToastComponentProps {}

export const ToastComponent: React.FC<ToastComponentProps> = () => {
  const toast = useAppSelector(getToast);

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
    <Snackbar
      borderRadius={10}
      colors={variantToColors(toast.type)}
      delay={3000}
      trigger={toast.canDisplay}
      dismiss={() => {
        dispatch(hideToast());
      }}
    >
      <>
        {isWebPlatform ? (
          <View style={styles.webContainer}>
            <View style={styles.wrapper}>
              <View style={styles.textView}>
                <Text style={styles.headerText}>{toast?.responseStatus}</Text>
                <Text style={styles.bodyText}>{toast?.message}</Text>
              </View>
              <View style={styles.dismissView}>
                <Text
                  onPress={() => dispatch(hideToast())}
                  style={styles.dimissText}
                >
                  DISMISS
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.container}>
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
        )}
      </>
    </Snackbar>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 0,
    alignItems: 'center',
    padding: wp(2),
  },
  webContainer: {
    // marginBottom: 22,
    // marginLeft: 'auto',
    // marginRight: 20,
    borderRadius: 4,
    width: 492,
    height: 60,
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
  wrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  textView: {
    flexBasis: '70%',
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 12,
    justifyContent: 'center',
  },
});
