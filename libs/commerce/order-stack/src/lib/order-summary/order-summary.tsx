import { Calendar } from '@zonofi/commerce-design-system';
import {
  colors,
  currencyFormat,
  fontConfig,
  Pagination,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet} from 'react-native';
import OrderSummaryItem from '../order-summary-item/order-summary-item';

interface Dates {
  startDate: Date;
  endDate: Date;
}

/* eslint-disable-next-line */
export interface OrderSummaryProps {
  totalRecords?: number;
  dateSelectionRange?: Dates;
  setDateSelectionRange?: (value: Dates) => void;
  isDateRange?: boolean;
  setIsDateRange?: (state: boolean) => void;
  startRecord?: number;
  endRecord?: number;
  pageNo?: number;
  setPageNo?: (value: number) => void;
  lastPage?: number;
  totalOrders: string;
  totalOrderValue: string;
  totalAmountSaved: string;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  totalRecords,
  dateSelectionRange,
  setDateSelectionRange,
  setIsDateRange,
  startRecord = 0,
  endRecord = 0,
  pageNo = 0,
  setPageNo,
  lastPage = 0,
  totalOrders,
  totalOrderValue,
  totalAmountSaved,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      text: Strings.TOTAL_ORDER_VALUE,
      value: currencyFormat.format(Number(totalOrderValue) / 100),
      color: theme.status.default,
    },
    {
      text: Strings.TOTAL_ORDERS,
      value: totalOrders,
      color: theme.status.neutral,
    },
    {
      text: Strings.TOTAL_AMOUNT_SAVED,
      value: currencyFormat.format(Number(totalAmountSaved) / 100),
      color: theme.status.accent,
    },
  ];
  return (
    <View style={[styles.container, { backgroundColor: theme.table.card} ]}>
      <View style={styles.rowContainer}>
        <View style={styles.orderSummary}>
          {data.map((x) => (
            <OrderSummaryItem
              text={x?.text}
              value={x?.value}
              color={x?.color}
            />
          ))}
        </View>
        <View style={[styles.row]}>
          <View
            style={{
              marginRight: '2%',
            }}
          >
            {setDateSelectionRange && setIsDateRange && (
              <Calendar
                startDate={
                  dateSelectionRange ? dateSelectionRange.startDate : new Date()
                }
                endDate={
                  dateSelectionRange ? dateSelectionRange.endDate : new Date()
                }
                setDateSelectionRange={setDateSelectionRange}
                setDateRange={setIsDateRange}
              />
            )}
          </View>
          {totalRecords && totalRecords != 0 ? (
            <Pagination
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalRecords}
              pageNo={pageNo}
              setPageNo={setPageNo}
              lastPage={lastPage}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '2%',
    zIndex: 99,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
    marginBottom: 10,
    columnGap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
    justifyContent: 'flex-end',
  },
  headingText: {
    ...fontConfig.default.regular,
    fontSize: 22,
    color: colors.white.color,
  },
  recordsTagContainer: {
    backgroundColor: colors.charlestonGreen.tertiary,
    flexDirection: 'row',
    marginLeft: 14,
    borderRadius: 4,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  regularText: {
    color: colors.metallicSilver.primaryShade,
    fontSize: 12,
    ...fontConfig.default.regular,
    lineHeight: 28,
  },
  boldText: {
    color: colors.white.color,
    fontSize: 12,
    ...fontConfig.default.semiBold,
    lineHeight: 28,
  },
  actionButton: { marginHorizontal: 10 },
});
export default OrderSummary;
