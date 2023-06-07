import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getCartModalState,
  toggleCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, customizeSvg } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';
import moment from 'moment';
import _ from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface ExtendedOrdersCartProps {}

export const ExtendedOrdersCart: React.FC<ExtendedOrdersCartProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getCartModalState);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  return (
    <Modal visible={showModal} transparent>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.linearGradient.secondary },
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
              {customizeSvg(SVGS.CloseIcon, { fill: theme.closeIcon })}
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.paddingV16}>
          <CartSummary />
        </View>
        {/* <CartTabs variant="continuous" />
        <CartTabs variant="separated" /> */}
        <View
          style={[
            { backgroundColor: theme.primary },
            { borderRadius: 4, width: '100%' },
          ]}
        >
          <CartFilters
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            searchData={[]}
            onSearch={function (searchKey: string): void {}}
          />
          <Divider
            style={{ backgroundColor: colors.chineseWhite.color, height: 1 }}
          />
          <View style={styles.paddingV16}>
            <CartAccordian />
          </View>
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
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});

export default ExtendedOrdersCart;
