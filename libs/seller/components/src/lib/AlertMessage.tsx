import React from 'react';
import { View, Text, Platform, TouchableOpacity } from 'react-native';
import SnackBar from 'rn-snackbar';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, NavigationService } from '@zonofi/seller-helpers';
import { dispatch, showToast } from '@zonofi/seller-store';

const isWebPlatform = isWeb();

export const AlertMessage = (
  title,
  msg,
  isSuccess = false,
  duration = 8000,
  notify = false,
  linkThread = '',
  warning = false
) => {
  console.log(title, msg, isSuccess, duration, notify, linkThread);
  let isSucessOrError = isSuccess ? '#00b778' : warning ? '#DBA800' : '#ce4837';
  let colorSelect = notify ? '#34353e' : isSucessOrError;

  function notifyMe() {
    SnackBar.dismiss();
    NavigationService.navigateToPath(linkThread);
  }

  dispatch(
    showToast({
      canDisplay: true,
      title: title,
      message: msg,
    })
  );

  // SnackBar.show(msg, {
  //   renderContent: () =>
  //     !notify ? (
  //       <View style={styles['wrapper']}>
  //         <View style={styles['textView']}>
  //           <Text style={styles['title']}>{title}</Text>
  //           <Text style={styles['message']}>{msg}</Text>
  //         </View>
  //         <View style={styles['dismissView']}>
  //           <Text
  //             onPress={() => SnackBar.dismiss()}
  //             style={styles['dismissText']}
  //           >
  //             DISMISS
  //           </Text>
  //         </View>
  //       </View>
  //     ) : (
  //       <TouchableOpacity onPress={() => notifyMe()} style={styles['wrapper']}>
  //         <View style={styles['textView']}>
  //           <Text style={styles['title']}>{title}</Text>
  //           <Text style={styles['message']}>{msg}</Text>
  //         </View>
  //       </TouchableOpacity>
  //     ),
  //   duration: duration,
  //   backgroundColor: colorSelect,
  //   position: isWebPlatform ? 'bottom' : 'top',
  //   tapToClose: true,
  //   style: isWebPlatform ? styles['containerWeb'] : styles['container'],
  // });
};

const styles = EStyleSheet.create({
  container: {
    marginTop: 42,
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 4,
    position: 'absolute',
    // overflow: 'hidden',
  },
  containerWeb: {
    marginBottom: 22,
    marginLeft: 'auto',
    marginRight: 20,
    borderRadius: 4,
    width: '492rem',
    height: '79rem',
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
    marginRight: isWebPlatform ? 12 : 10,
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
