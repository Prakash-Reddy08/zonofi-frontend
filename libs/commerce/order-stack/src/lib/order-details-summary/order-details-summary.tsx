import { currencyFormat, Strings, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';
import { CreateOrderResponse, Order } from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/Ionicons';

interface OrderDetailsSummaryProps {
  orderDetails: CreateOrderResponse;
  outstandingAmount: number;
  handleShowModal: () => void;
  filterType?: string;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderDetails,
  outstandingAmount,
  handleShowModal,
  filterType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderSortValue = (sortValue: string) => {
    switch (sortValue) {
      case 'ALL':
        return sortValue;
      case 'QASC':
        return 'Quantity ↑';
      case 'QDESC':
        return 'Quantity ↓';
      case 'VASC':
        return 'Value ↑';
      case 'VDESC':
        return 'Value ↓';
      default:
        return 'ALL';
    }
  };
  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.table.card }]}>
      <Divider style={styles.divider} />
      <View style={styles.bottomContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              styles.fontGrey14,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            {Strings.OUTSTANDING_DATE}
          </Text>
          <Text style={[styles.fontWhite14, { color: theme.text.primary }]}>
            {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              styles.fontGrey14,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            {Strings.OUTSTANDING_AMOUNT}
          </Text>
          <Text
            style={[
              styles.fontWhite14,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {currencyFormat.format(outstandingAmount)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              styles.fontGrey14,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            {Strings.NET_VALUE_DOT}
          </Text>
          <Text
            style={[
              styles.fontWhite14,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {currencyFormat.format(orderDetails?.subTotalWithTaxAmount)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', width: '15%' }}>
          <Divider
            style={[
              styles.divider,
              {
                backgroundColor: 'gray',
                width: 2,
                height: 22,
                marginRight: '9%',
                marginTop: -3,
              },
            ]}
          />
          <Pressable
            onPress={() => handleShowModal()}
            style={{ width: '100%', display: 'flex', flexDirection: 'row' }}
          >
            <Text
              style={[
                styles.fontGrey14,
                { fontFamily: theme.fontConfig.regular.fontFamily },
              ]}
            >
              {Strings.SORT_BY}
            </Text>
            <Text
              style={[
                styles.fontWhite14,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              {filterType && renderSortValue(filterType)}
              <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  iconStyle: {
    color: colors.manatee.color,
    fontSize: 16,
    alignItems: 'center',
    marginTop: 2,
  },
  mainContainer: {
    // backgroundColor: colors.darkGunmetal.color,
    paddingVertical: '1%',
    zIndex: -1,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginHorizontal: 10,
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
    // ...fontConfig.default.regular,
  },
  fontWhite14: {
    // color: colors.white.color,
    fontSize: 14,
    // ...fontConfig.default.regular,
  },
  row: { flexDirection: 'row', width: '18%' },
  statusContainer: { paddingHorizontal: '1%', alignItems: 'flex-start' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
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
    marginBottom: '1%',
    zIndex: -1,
  },
  dateText: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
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
