import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getCartModalState,
  toggleCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, customizeSvg } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getCartModalState);

  return (
    <Modal visible={showModal} transparent>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.linearGradient.primary },
        ]}
      >
        <View style={styles.header}>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 22,
              color: theme.text.primary,
            }}
          >
            Your Cart
          </Text>
          <View style={styles.row}>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              Close Cart
            </Text>
            <TouchableOpacity
              style={{ marginLeft: 12 }}
              onPress={() => dispatch(toggleCartModal())}
            >
              {customizeSvg(SVGS.CloseIcon, theme.closeIcon)}
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.paddingV16}>
          <CartSummary />
        </View>
        <View style={styles.paddingV16}>
          <CartAccordian />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: wp(2) },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paddingV16: { paddingVertical: 16 },
});

export default OrdersCart;
