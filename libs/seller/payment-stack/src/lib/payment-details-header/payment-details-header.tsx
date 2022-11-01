import React, { useState } from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Avatar,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  shareFile,
  LoadingSpinner,
  getConfigValue,
} from '@zonofi/shared';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { getToken, getPaymentRequestId } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { widthPercentageToDP } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentDetailsHeaderProps {
  onBackPress?: () => void;
  navigation: any;
  title?: string;
  onButtonPress?: () => void;
  paymentRequestId: string;
}

export const PaymentDetailsHeader: React.FC<PaymentDetailsHeaderProps> = ({
  onBackPress,
  navigation,
  title,
  onButtonPress,
  paymentRequestId,
}) => {
  const token = useAppSelector(getToken);
  const [shareLoading, setShareLoading] = useState(false);
  const [downLoadLoading, setDownloadLoading] = useState(false);

  const baseUrl = getConfigValue('API_ENDPOINT');

  const onBackButtonPress = () => {
    if (_.isUndefined(onBackPress)) {
      if (navigation.canGoBack) {
        navigation.goBack();
      }
    } else {
      onBackPress();
    }
  };

  const shareReceipt = () => {
    if (token) {
      shareFile(
        paymentRequestId,
        `${baseUrl}invoiceservice/payments/download-payment-details?paymentId=${paymentRequestId}`,
        token,
        setShareLoading
      );
    }
  };

  const downloadReceipt = () => {
    if (token) {
      shareFile(
        paymentRequestId,
        `${baseUrl}invoiceservice/payments/download-payment-details?paymentId=${paymentRequestId}`,
        token,
        setDownloadLoading,
        true
      );
    }
  };
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <TouchableOpacity style={styles.button} onPress={onBackButtonPress}>
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          {title && (
            <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
          )}
        </View>
      }
      rightContainer={
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity
            style={[styles.rightButton, styles.margin]}
            onPress={downloadReceipt}
          >
            {shareLoading ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <Icon
                name="download"
                type="feather"
                color={colors.mayaBlue.color}
                size={14}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.rightButton} onPress={shareReceipt}>
            {downLoadLoading ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <Icon
                name="share-2"
                type="feather"
                color={colors.mayaBlue.color}
                size={14}
              />
            )}
          </TouchableOpacity>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  button: { paddingRight: hvp(10) },
  title: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
  },
  rightButton: {
    paddingHorizontal: wvp(10),
    paddingVertical: hvp(3),
    backgroundColor: 'rgba(41,46,54,1)',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    height: hvp(40),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    paddingLeft: 7,
  },
  margin: { marginRight: wvp(5) },
});
