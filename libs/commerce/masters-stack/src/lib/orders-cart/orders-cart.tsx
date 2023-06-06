import {
  CustomSearchBar,
  DateRangeCalendar,
  SVGS,
} from '@zonofi/commerce-design-system';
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
import { SmartFilter } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getCartModalState);
  const [highlight, setHighlight] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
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
        <View style={{ flexDirection: 'row' }}>
          <CustomSearchBar
            heading={''}
            search={false}
            setSearch={function (value: boolean): void {}}
            searchText={''}
          />
          <SmartFilter
            highlight={highlight}
            setHighlight={setHighlight}
            icon={
              theme.enableEdit ? (
                <View style={{ marginTop: 3, marginLeft: 3 }}>
                  {highlight
                    ? SVGS.FilterIcon({ color: colors.manatee.color })
                    : SVGS.FilterIcon()}
                </View>
              ) : highlight ? (
                <img src={SVGS.FilterBlue} alt="" />
              ) : (
                <img src={SVGS.Filters} alt="" />
              )
            }
          />
          <View style={styles.icon}>
            <Icon
              type={'antdesign'}
              name={'calendar'}
              size={16}
              color={theme.filter.text}
              onPress={() => {
                setOpenCalendar && setOpenCalendar(!openCalendar);
              }}
            />
            {openCalendar && (
              <DateRangeCalendar
                closeDialog={() => {
                  setOpenCalendar && setOpenCalendar(false);
                }}
                startDate={dateSelectionRange?.startDate ?? new Date()}
                endDate={dateSelectionRange?.endDate ?? new Date()}
                setDateSelectionRange={setDateSelectionRange}
              />
            )}
          </View>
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
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
  },
});

export default OrdersCart;
