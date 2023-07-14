import { SVGS } from '@zonofi/commerce-design-system';
import {
  closeCartModal,
  closeExtendedCartModal,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, Strings, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/* eslint-disable-next-line */
export interface CartHeaderProps {
  cartType: 'unified' | 'mini';
}

export const CartHeader: React.FC<CartHeaderProps> = ({ cartType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const closeCart = () => {
    if (cartType === 'unified') dispatch(closeExtendedCartModal());
    dispatch(closeCartModal());
  };
  return (
    <View style={styles.header}>
      <Text
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          textTransform:'capitalize',
          fontSize: 22,
        }}
      >
        {/* {Strings.YOUR_CART} */}
        {selectedPrincipalAccount?.customerName} Cart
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
        <TouchableOpacity style={styles.marginL} onPress={closeCart}>
          <CustomSvg svg={SVGS.CloseIcon} colors={{ fill: theme.closeIcon }} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
