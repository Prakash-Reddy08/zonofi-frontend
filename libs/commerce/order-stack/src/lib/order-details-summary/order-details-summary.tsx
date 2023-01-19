import { currencyFormat, Strings } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/Ionicons';
import OrderDetailsFilter from '../order-details-filter/order-details-filter';

interface OrderDetailsSummaryProps {
  orderDetails: CreateOrderResponse;
  outstandingAmount: number;
  handleShowModal: () => void;
  SortfilterType?: string;
  setIsModalOpen: (item: boolean) => void;
  isModalOpen: boolean;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderDetails,
  outstandingAmount,
  handleShowModal,
  SortfilterType,
  setIsModalOpen,
  isModalOpen,
}) => {
  const [filters, setFilters] = useState(new Map());
  const [filterType, setFilterType] = useState('');
  const [selectedSubFilter, setSelectedSubFilter] = useState('');
  const [selectedSubFilterMap, setSelectedSubFilterMap] = useState(new Map());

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

  const toggleFilter = (item: any) => {
    setFilterType(item);
  };

  return (
    <View
      style={[
        styles.mainContainer,
        !isModalOpen ? { paddingVertical: '1%' } : {},
      ]}
    >
      {isModalOpen ? (
        <View
          style={{
            backgroundColor: colors.cardBackgrounds.nightDark,
            paddingTop: 9,
            paddingBottom: 9,
            height: '100%',
            paddingRight: 5,
          }}
        >
          <OrderDetailsFilter
            toggleFilter={toggleFilter}
            filters={filters}
            setSelectedSubFilterMap={setSelectedSubFilterMap}
            selectedSubFilter={selectedSubFilter}
            setIsModalOpen={setIsModalOpen}
          />
        </View>
      ) : (
        <>
          <Divider style={styles.divider} />
          <View style={styles.bottomContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={styles.fontGrey14}>{Strings.OUTSTANDING_DATE}</Text>
              <Text style={styles.fontWhite14}>
                {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
              </Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Text style={styles.fontGrey14}>
                {Strings.OUTSTANDING_AMOUNT}
              </Text>
              <Text style={styles.fontWhite14}>
                {currencyFormat.format(outstandingAmount)}
              </Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Text style={styles.fontGrey14}>{Strings.NET_VALUE_DOT}</Text>
              <Text style={styles.fontWhite14}>
                {currencyFormat.format(parseInt(orderDetails?.subTotalWithTax))}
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
                <Text style={[styles.fontGrey14]}>{Strings.SORT_BY}</Text>
                <Text style={[styles.fontWhite14]}>
                  {renderSortValue(SortfilterType)}
                  <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
                </Text>
              </Pressable>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  iconStyle: {
    color: colors.manatee.color,
    fontSize: 16,
    alignItems: 'center',
    marginTop: 2,
  },
  mainContainer: {
    backgroundColor: colors.darkGunmetal.color,
    zIndex: -1,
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
