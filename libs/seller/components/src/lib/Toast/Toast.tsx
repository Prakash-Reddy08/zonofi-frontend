import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Snackbar } from './Snackbar';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  ErrorVariants,
  getToastState,
  useAppSelector,
  dispatch,
  hideToast,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
const isWebPlatform = true;
export interface ToastComponentProps {}

export const ToastComponent: React.FC<ToastComponentProps> = () => {
  const toast = useAppSelector((state) => getToastState(state));

  const getToastColor = () => {
    switch (toast.type) {
      case ErrorVariants.SUCCESS:
        return '#00b778';
      case ErrorVariants.WARNING:
        return '#DBA800';
      case ErrorVariants.DANGER:
        return '#ce4837';
      default:
        return '#34353e';
    }
  };

  return (
    <Snackbar
      borderRadius={5}
      color={getToastColor()}
      delay={10000}
      trigger={toast?.canDisplay}
      dismiss={() => {
        dispatch(hideToast());
      }}
    >
      <View style={styles.container}>
        <View style={styles['wrapper']}>
          <View style={styles['textView']}>
            <Text style={styles['title']}>{toast?.responseStatus}</Text>
            <Text style={styles['message']}>{toast?.message}</Text>
          </View>
          <View style={styles['dismissView']}>
            <TouchableOpacity
              onPress={() => dispatch(hideToast())}
              style={styles['dismissText']}
            >
              DISMISS
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Snackbar>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginBottom: 22,
    marginLeft: 'auto',
    marginRight: 20,
    borderRadius: 4,
    width: '492rem',
    height: '60rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  textView: {
    flexBasis: isWebPlatform ? '70%' : '77%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    letterSpacing: 1.2,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: isWebPlatform ? 5 : -2,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 12,
    justifyContent: 'center',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    letterSpacing: 1.2,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
});
