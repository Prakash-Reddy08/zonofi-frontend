import { SVGS } from '@zonofi/commerce-design-system';
import {
  closeCartModal,
  closeExtendedCartModal,
  dispatch,
  getCurrentChannel,
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, Strings, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import './cart-header.css';

/* eslint-disable-next-line */
export interface CartHeaderProps {
  cartType: 'unified' | 'mini';
}

export const CartHeader: React.FC<CartHeaderProps> = ({ cartType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const channel = useAppSelector(getCurrentChannel);
  const title = titleTruncate(channel?.channelName ?? '', 50);

  const closeCart = () => {
    dispatch(closeExtendedCartModal());
    dispatch(closeCartModal());
  };
  return (
    <View style={styles.header}>
      <Text
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          textTransform: 'capitalize',
        }}
        nativeID="cart-header-text"
      >
        {`${
          !_.isEmpty(selectedCustomer.name)
            ? selectedCustomer.name
            : title || 'Your Cart'
        }`}
      </Text>
      <View style={styles.row}>
        {cartType !== 'mini' && (
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
            }}
          >
            {Strings.CLOSE_CART}
          </Text>
        )}
        <TouchableOpacity
          style={[
            styles.marginL,
            {
              height: 26,
            },
          ]}
          onPress={closeCart}
        >
          <CustomSvg
            svg={SVGS.CloseIconComponent}
            colors={{ fill: theme.closeIcon }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import { titleTruncate } from '@zonofi/common';

const styles = EStyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  marginL: { marginLeft: 12 },
});

export default CartHeader;
