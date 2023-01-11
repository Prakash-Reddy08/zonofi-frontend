import { currencyFormat } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import moment from 'moment';

interface OrderDetailsSummaryProps {
  orderDetails: CreateOrderResponse;
  outstandingAmount: number;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderDetails,
  outstandingAmount,
}) => {
  return (
    <View style={[styles.mainContainer]}>
      <Divider style={styles.divider} />
      <View style={styles.bottomContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.fontGrey14}>{`Outstanding Date • `}</Text>
          <Text style={styles.fontWhite14}>
            {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.fontGrey14}>{`Outstanding Amt • `}</Text>
          <Text style={styles.fontWhite14}>
            {currencyFormat.format(outstandingAmount)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.fontGrey14}>{`Net Value  • `}</Text>
          <Text style={styles.fontWhite14}>
            {currencyFormat.format(parseInt(orderDetails?.subTotalWithTax))}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.darkGunmetal.color,
    paddingVertical: '1%',
    zIndex:-1
  },
  container: {
    paddingLeft: '2%',
    paddingRight: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: '0.5%',
    zIndex: -1,
  },
  fontGrey14: {
    color: colors.metallicSilver.color,
    fontSize: 14,
    ...fontConfig.default.regular,
  },
  fontWhite14: {
    color: colors.white.color,
    fontSize: 14,
    ...fontConfig.default.regular,
  },
  row: { flexDirection: 'row', width: '18%' },
  statusContainer: { paddingHorizontal: '1%', alignItems: 'flex-start' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    fontFamily: 'Fira Sans',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regularText14Grey: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.independence.color,
  },
  vDivider: {
    backgroundColor: colors.independence.color,
    width: 1,
    height: '70%',
    alignSelf: 'center',
    zIndex: -1,
  },
  regularText16: {
    ...fontConfig.default.regular,
    marginTop: 4,
    fontSize: 16,
    lineHeight: 19,
  },
  regularText12Grey: {
    ...fontConfig.default.regular,
    color: colors.metallicSilver.color,
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  tagText: {
    color: colors.mediumAquamarine.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  tagContainer: {
    backgroundColor: colors.mediumAquamarine.opacity30,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: '2%',
    paddingRight: '4%',
    zIndex: -1,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    // marginTop: '0.5%',
    marginBottom: '1%',
    zIndex: -1,
  },
  dateText: {
    color: colors.manatee.color,
    fontFamily: 'Fira Sans',
    fontSize: 12,
    marginBottom: '3%',
  },
  cfaText: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.46,
  },
  cfaSelectedView: {
    marginLeft: '10%',
  },
});

export default OrderDetailsSummary;
