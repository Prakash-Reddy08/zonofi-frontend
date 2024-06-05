import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  shareFile,
  LoadingSpinner,
  fontConfig,
} from '@zonofi/shared';
import { colors } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { getToken, getPaymentRequestId } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface PaymentStackHeaderProps {
  onBackPress?: () => void;
  title?: string;
  isVisible?: boolean;
}

export const PaymentStackHeader: React.FC<PaymentStackHeaderProps> = ({
  onBackPress,
  title,
  isVisible = true,
}) => {
  const token = useAppSelector(getToken);
  const paymentRequestId = useAppSelector(getPaymentRequestId);
  const [isLoading, setIsLoading] = useState(false);
  const baseUrl = getConfigValue('API_ENDPOINT');

  const shareReceipt = () => {
    if (token) {
      shareFile(
        paymentRequestId,
        `${baseUrl}invoiceservice/payments/download-receipt?paymentId=${paymentRequestId}`,
        token,
        setIsLoading
      );
    }
  };
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <TouchableOpacity style={styles.button} onPress={onBackPress}>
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
        <>
          {isVisible && (
            <TouchableOpacity style={styles.rightButton} onPress={shareReceipt}>
              {isLoading ? (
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
          )}
        </>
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
    paddingHorizontal: wvp(30),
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
});
