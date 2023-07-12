/* eslint-disable-next-line */
import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Parser from 'html-react-parser';
import { SearchCard } from '@zonofi/seller-design-system';
import OrderStatusTags from '../order-status-tags/order-status-tags';


export interface PODetailsSearchCardProps {
  id: string;
  date: string;
  title: string;
  pts: string;
  tax: string;
  status: string;
  orderedAmt: string;
  orderedQty: string;
  invoiceAmt: string;
  invoicedItems: string;
  enableDivider?: boolean;
}

export const PODetailsSearchCard: React.FC<PODetailsSearchCardProps> = ({
  id,
  date,
  title,
  pts,
  tax,
  status,
  orderedAmt,
  orderedQty,
  invoiceAmt,
  invoicedItems,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(  id,
    date,
    title,
    pts,
    tax,
    orderedAmt,
    orderedQty,
    invoiceAmt,
    invoicedItems,
    enableDivider);
   console.log('isSearchCard Rendering');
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
            <OrderStatusTags orderStatus={status} inList={true} />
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
};

export default PODetailsSearchCard;
