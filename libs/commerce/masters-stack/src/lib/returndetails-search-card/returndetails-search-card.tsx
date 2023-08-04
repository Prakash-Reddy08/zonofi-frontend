/* eslint-disable-next-line */
import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Parser from 'html-react-parser';
import { SearchCard } from '@zonofi/seller-design-system';
import OrderStatusTags from '../order-status-tags/order-status-tags';


export interface ReturndetailsSearchCardProps {
  id: string;
  title: string;
  batchNumber: string;
  productSku: string;
  expiryDate: string;
  pts: string;
  category: string;
  orderedQty: string;
  enableDivider?: boolean;
  handleNavigate?: (id: number) => void;
}

export const ReturndetailsSearchCard: React.FC<
  ReturndetailsSearchCardProps
> = ({
  id,
  title,
  batchNumber,
  productSku,
  expiryDate,
  pts,
  category,
  orderedQty,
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
                {Parser(`Title: ${title} | Product SKU :${productSku} |  `)}
                <OrderStatusTags orderStatus={category} inList={true} />
              </Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >
              {`PTS: ${pts} | Quantity : ${orderedQty} | Expiry Date: ${expiryDate} `}
            </Text>
          </View>
        }
        right={<></>}
        enableDivider={enableDivider}
      />
    );
  }

export default ReturndetailsSearchCard;
