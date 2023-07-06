/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import Parser from 'html-react-parser';

export interface OrdersDetailsSearchCardProps {
  id: string;
  date: string;
  title:string,
  pts: string;
  tax: string;
  orderedAmt: string;
  orderedQty: string;
  invoiceAmt: string;
  invoicedItems:string;
  enableDivider?: boolean;
  handleNavigate: (id: number) => void;
}

export const OrdersDetailsSearchCard: React.FC<OrdersDetailsSearchCardProps> = ({
  id,
  date,
  title,
  pts,
  tax,
  orderedAmt,
  orderedQty,
  invoiceAmt,
  invoicedItems,
  enableDivider,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <SearchCard
      left={
        <View>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
              }}
            >
              {Parser(`${id} | Title: ${title} | Order Date: ${date} `)}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >
            {`PTS: ${pts} | Tax: ${tax} | Ordered Amt: ${orderedAmt} | Invoiced Items: ${invoicedItems} | Invoice Amt: ${invoiceAmt} `}
          </Text>
        </View>
      }
      right={<></>}
      enableDivider={enableDivider}
    />
  );
}

export default OrdersDetailsSearchCard;
