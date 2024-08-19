/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import moment from 'moment';

export interface ReportSearchCardProps {
  productTitle: string;
  orderDate: string;
  skuCode: string;
  cfaName?: string;
  customerName?: string;
  orderQty: string;
  orderAmount: string;
  enableDivider?: boolean;
}

export const ReportSearchCard: React.FC<ReportSearchCardProps> = ({
  productTitle,
  orderDate,
  skuCode,
  cfaName,
  customerName,
  orderQty,
  orderAmount,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <SearchCard
      left={
        <View style={{ height: 35 }}>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
              fontWeight: '600',
              height: 20,
              marginTop: -4,
            }}
          >
            {cfaName || customerName}
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >{`Product Name: ${productTitle} | Sku Code: ${skuCode} | Order Date: ${moment(
            orderDate
          ).format(
            'Do MMM, YYYY'
          )} | Order Quantity: ${orderQty} | Order Amount: ${orderAmount}`}</Text>
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

export default ReportSearchCard;
