import { currencyFormat } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { FlexAlignType, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, fontConfig } from '@zonofi/shared';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';
import { Divider } from 'react-native-paper';
import moment from 'moment';

interface OrderDetailsSummaryProps {
  orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
  orderDetails: CreateOrderResponse;
  outstandingAmount: number;
  navigate: () => void;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderStatus,
  orderDetails,
  outstandingAmount,
  navigate,
}) => {
  const [showState, setShowState] = useState(false);
  const getStatus = (val: string) => {
    switch (val) {
      case 'WaitingForCNF':
        return 'Submitted';
      case 'Active':
        return 'Active';
      case 'PaymentAuthorized':
        return 'Draft';
      default:
        return val;
    }
  };

  const getTag = () => {
    return (
      <View
        style={[
          styles.tagContainer,
          {
            backgroundColor:
              orderDetails?.status === 'Active'
                ? '#1e3334'
                : orderDetails?.status === 'Cancelled'
                ? '#36282e'
                : orderDetails?.status === 'PaymentAuthorized'
                ? 'rgb(0, 166, 109)'
                : '#2d2e38',
          },
        ]}
      >
        <Text
          style={[
            styles.tagText,
            {
              color:
                orderDetails?.status === 'Active'
                  ? '#00c17f'
                  : orderDetails?.status === 'Cancelled'
                  ? '#e85b49'
                  : orderDetails?.status === 'PaymentAuthorized'
                  ? 'white'
                  : '#9295a5',
            },
          ]}
        >
          {getStatus(orderDetails?.status ?? orderStatus)}
        </Text>
      </View>
    );
  };

  const displayInfo = (
    header: string,
    value: string | number,
    color?: string,
    alignment?: FlexAlignType
  ) => {
    return (
      <View
        style={{ alignItems: alignment ?? 'center', justifyContent: 'center' }}
      >
        <Text style={styles.regularText12Grey}>{header}</Text>
        <Text
          style={[
            styles.regularText16,
            {
              color: color ?? colors.white.color,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <View>
        <View style={[styles.container]}>
          <View style={{ width: '18%' }}>
            <View style={styles.row}>
              <Icon
                name="chevron-left"
                type="material"
                color={colors.white.color}
                size={30}
                onPress={navigate}
              />
              {orderStatus === 'draft' || orderStatus === 'billed' ? (
                <View style={styles.statusContainer}>
                  <View style={styles.rowCenter}>
                    <Text style={styles.regularText}>{orderDetails?.id}</Text>
                    <View style={{ paddingHorizontal: 6, marginVertical: 3 }}>
                      {getTag()}
                    </View>
                  </View>
                </View>
              ) : orderStatus === 'submitted' || orderStatus === 'confirmed' ? (
                <View style={styles.statusContainer}>
                  <Text style={styles.regularText}>Sridhar Agencies</Text>
                  <View style={styles.rowCenter}>
                    {getTag()}
                    <Text style={styles.regularText14Grey}>20180-248U23</Text>
                  </View>
                </View>
              ) : null}
            </View>
            <View style={styles.cfaSelectedView}>
              <Text style={styles.dateText}>
                {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
              </Text>
              {/* <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              > */}
              <Text style={styles.cfaText}>CFA Selected</Text>
              <FulfillmentSelectInput
                showDropdown={showState}
                setShowDropdown={setShowState}
              />
              {/* </View> */}
            </View>
          </View>
          {displayInfo(
            'Total Items Count',
            orderDetails?.totalQuantity,
            '#FFFFFF',
            'flex-start'
          )}
          <View style={styles.vDivider} />
          {displayInfo(
            'Order Value',
            currencyFormat.format(parseInt(orderDetails?.subTotal))
          )}
          <View style={styles.vDivider} />
          {displayInfo(
            'Discount',
            orderDetails?.discount
              ? currencyFormat.format(orderDetails?.discount)
              : '-',
            '#9295A5'
          )}
          <View style={styles.vDivider} />
          {displayInfo(
            'Total Order Value',
            currencyFormat.format(orderDetails?.subTotalWithTaxAmount)
          )}
          <View style={styles.vDivider} />
          {displayInfo('TAX', currencyFormat.format(orderDetails?.taxAmount))}
          <View style={styles.vDivider} />
          {displayInfo(
            'Net Order Value',
            currencyFormat.format(parseInt(orderDetails?.subTotalWithTax)),
            colors.mediumAquamarine.color
          )}
        </View>
      </View>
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
    height: '75%',
    alignSelf: 'center',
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
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    // marginTop: '0.5%',
    marginBottom: '1%',
  },
  dateText: {
    color: '#9295a5',
    fontFamily: 'Fira Sans',
    fontSize: 12,
    marginBottom: '3%',
  },
  cfaText: {
    color: '#A1A3B4',
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.46,
    // marginBottom: '-3%',
    marginRight: '3%',
  },
  cfaSelectedView: {
    marginLeft: '10%',
  },
});

export default OrderDetailsSummary;
