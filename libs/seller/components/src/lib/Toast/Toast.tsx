import {
  getToastState,
  useAppSelector,
  hideToast,
  dispatch,
} from '@zonofi/seller-store';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Snackbar } from './Snackbar';

/* eslint-disable-next-line */
export interface ToastComponentProps {}

export const ToastComponent: React.FC<ToastComponentProps> = () => {
  const toast = useAppSelector((state) => getToastState(state));

  return (
    <Snackbar
      borderRadius={10}
      colors={['#DBA800', '#ce4837']}
      delay={10000}
      trigger={toast?.canDisplay}
      dismiss={() => {
        dispatch(hideToast());
      }}
    >
      <View style={[styles.container, { padding: 20 }]}>
        <View style={styles.leftContainer}>
          <Text style={styles.headerText}>{toast?.message}</Text>
        </View>
        <TouchableOpacity
          style={styles.rightContainer}
          onPress={() => {
            dispatch(hideToast());
          }}
        >
          <Text style={styles.dimissText}>{'DISMISS'}</Text>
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
    // fontFamily: fontConfig.default.circularStdBold.fontFamily,
    // fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    // color: colors.zonoWhite.opacity70,
  },
  bodyText: {
    fontSize: 14,
    // fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    // fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 20,
    // color: colors.zonoWhite.color,
  },
  dimissText: {
    fontSize: 12,
    // fontFamily: fontConfig.default.circularStdBold.fontFamily,
    // fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 20,
    letterSpacing: 1.2,
    // color: colors.zonoWhite.color,
  },
});
