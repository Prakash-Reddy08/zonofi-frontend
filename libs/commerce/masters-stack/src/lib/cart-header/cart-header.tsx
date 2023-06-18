import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  toggleCartModal,
  toggleExtendedCartModal,
} from '@zonofi/seller-rtk-store';
import { Strings, ThemeContext, customizeSvg } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/* eslint-disable-next-line */
export interface CartHeaderProps {
  cartType: 'unified' | 'mini';
}

export const CartHeader: React.FC<CartHeaderProps> = ({ cartType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const closeCart = () =>
    cartType === 'mini'
      ? dispatch(toggleCartModal())
      : dispatch(toggleExtendedCartModal());

  return (
    <View style={styles.header}>
      <Text
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          fontSize: 22,
        }}
      >
        {Strings.YOUR_CART}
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
          <>{customizeSvg(SVGS.CloseIcon, { fill: theme.closeIcon })}</>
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
