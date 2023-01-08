import { currencyFormat } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { FlexAlignType, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, fontConfig } from '@zonofi/shared';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';

interface OrderDetailsSummaryProps {
  orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
  orderDetails: CreateOrderResponse;
  navigate: () => void;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderStatus,
  orderDetails,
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
      <View style={{ alignItems: alignment ?? 'center' }}>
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
    <>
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
                {/* <Text
              style={{
                color: '#A1A3B4',
                fontSize: 12,
                textTransform: 'capitalize',
                opacity: 0.46,
              }}
            >
              CFA Selected
            </Text> */}

                <View style={styles.rowCenter}>
                  <Text
                    style={{
                      color: '#A1A3B4',
                      fontSize: 16,
                      paddingRight: 6,
                      paddingBottom: 5,
                    }}
                  ></Text>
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
          <Text style={styles.dateText}>30 Dec, 2022</Text>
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
          currencyFormat.format(parseInt(orderDetails?.subTotalWithTax))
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
        {displayInfo(
          'TAX',
          currencyFormat.format(orderDetails?.taxAmount ?? 3200)
        )}
        <View style={styles.vDivider} />
        {displayInfo(
          'Net Order Value',
          currencyFormat.format(parseInt(orderDetails?.total)),
          colors.mediumAquamarine.color
        )}
      </View>

      <View
        style={{
          width: '13%',
          marginLeft: '4.3%',
          marginTop: '-3%',
        }}
      >
        <FulfillmentSelectInput
          showDropdown={showState}
          setShowDropdown={setShowState}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.color,
    paddingVertical: '1%',
    paddingLeft: '2%',
    paddingRight: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: '2%',
    zIndex: -1,
  },
  row: { flexDirection: 'row', width: '18%' },
  dateText: {
    color: '#9295a5',
    fontFamily: 'Fira Sans',
    fontSize: 12,
    marginLeft: 30,
  },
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
    height: '100%',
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
});

export default OrderDetailsSummary;
