import { currencyFormat } from '@zonofi/seller-helpers';
import _ from 'lodash';
import React from 'react';
import { FlexAlignType, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, fontConfig } from '@zonofi/shared';

interface OrderDetailsSummaryProps {
  orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderStatus,
}) => {
  const getTag = () => {
    return (
      <View style={styles.tagContainer}>
        <Text style={styles.tagText}>{_.startCase(orderStatus)}</Text>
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
    <View style={styles.container}>
      <View style={styles.row}>
        <Icon
          name="chevron-left"
          type="material"
          color={colors.white.color}
          size={30}
        />
        {orderStatus === 'draft' || orderStatus === 'billed' ? (
          <View style={styles.statusContainer}>
            <Text style={styles.regularText}>20180-248U23</Text>
            {getTag()}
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
      {displayInfo('Total SKU Count', 680, '#FFFFFF', 'flex-start')}
      <View style={styles.vDivider} />
      {displayInfo('Order Value', currencyFormat.format(695409))}
      <View style={styles.vDivider} />
      {displayInfo('Discount', currencyFormat.format(5409), '#9295A5')}
      <View style={styles.vDivider} />
      {displayInfo('Total Order Value', currencyFormat.format(690000))}
      <View style={styles.vDivider} />
      {displayInfo('TAX', currencyFormat.format(3200))}
      <View style={styles.vDivider} />
      {displayInfo(
        'Net Order Value',
        currencyFormat.format(693200),
        colors.mediumAquamarine.color
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.color,
    paddingVertical: '2%',
    paddingLeft: '2%',
    paddingRight: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  row: { flexDirection: 'row' },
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
    height: '100%',
  },
  regularText16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    lineHeight: 19,
  },
  regularText12Grey: {
    ...fontConfig.default.regular,
    color: colors.metallicSilver.color,
    fontSize: 12,
    lineHeight: 14,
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
    paddingVertical: 5,
  },
});

export default OrderDetailsSummary;
