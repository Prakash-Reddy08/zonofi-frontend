import {
  getNotificationToast,
  getToast,
  hideNotificationToast,
  hideToast,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { colors } from '@zonofi/shared';
import {
  ErrorVariants,
  navigationRef,
  SELLER_NATIVE_APP_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { fontConfig } from '../fonts/fonts';
import { Snackbar } from '@zonofi/zono-money-design-system';
// import { useNavigation } from '@react-navigation/native';

/* eslint-disable-next-line */
export interface NotificationToastProps {}

export const NotificationToast: React.FC<NotificationToastProps> = ({}) => {
  const toast = useAppSelector(getNotificationToast);
  const dispatch = useDispatch();
  // const navigation = useNavigation();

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
      // colors={variantToColors(toast.type)}
      colors={['white', 'white']}
      delay={10000}
      trigger={toast.canDisplay}
      dismiss={() => {
        dispatch(hideNotificationToast());
      }}
    >
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
            screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
            // params: { channelId: channelId },
          });
        }}
      >
        <View style={styles.leftContainer}>
          <Text style={styles.headerText}>{toast.customerName}</Text>
          <Text style={styles.bodyText}>{toast.message}</Text>
        </View>
        <TouchableOpacity
          style={styles.rightContainer}
          onPress={() => {
            dispatch(hideNotificationToast());
          }}
        >
          <Text style={styles.dimissText}>{Strings.DISMISS}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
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
    // color: colors.zonoWhite.opacity70,
    color: 'black',
    ...fontConfig.default.bold,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: 'black',
    // color: colors.zonoWhite.color,
    ...fontConfig.default.regular,
  },
  dimissText: {
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.2,
    // color: colors.zonoWhite.color,
    color: 'black',
    ...fontConfig.default.bold,
  },
});
