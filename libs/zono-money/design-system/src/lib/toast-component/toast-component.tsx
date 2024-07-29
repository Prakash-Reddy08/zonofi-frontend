import { useAppSelector } from '@zonofi/zono-money-helpers';
import { ErrorVariants, getToast, hideToast } from '@zonofi/zono-money-store';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Snackbar } from '../snackbar/snackbar';

/* eslint-disable-next-line */
export interface ToastComponentProps {
  onDismiss?: () => void;
}

export const ToastComponent: React.FC<ToastComponentProps> = ({
  onDismiss = () => {},
}) => {
  const toast = useAppSelector(getToast);
  const dispatch = useDispatch();

  const variantToColors = () => {
    switch (toast.type) {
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
      colors={variantToColors()}
      delay={10000}
      trigger={toast.canDisplay}
      dismiss={() => {
        toast?.canDisplay && onDismiss();
        dispatch(hideToast());
      }}
    >
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <View style={styles.textView}>
            <Text style={styles.headerText}>{toast?.responseStatus}</Text>
            <Text style={styles.bodyText}>{toast?.message}</Text>
          </View>

          <View style={styles.dismissView}>
            <Text
              onPress={() => {
                onDismiss();
                dispatch(hideToast());
              }}
              style={styles.dimissText}
            >
              {toast.dismissText || 'DISMISS'}
            </Text>
          </View>
        </View>
      </View>
    </Snackbar>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    // width: 492,
    height: 60,
  },
  leftContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    flex: 1,
    // paddingRight: wp(2),
  },
  rightContainer: {
    alignItems: 'center',
  },
  headerText: {
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.opacity70,
    ...fontConfig.default.circularStdBold,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdRegular,
  },
  dimissText: {
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdBold,
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  textView: {
    // flexBasis: '70%',
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 12,
    justifyContent: 'center',
  },
});
