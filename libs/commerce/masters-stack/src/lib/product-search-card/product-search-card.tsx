import React from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ProductSearchCardProps {
  name?: string;
  sku?: string;
  pts?: number;
  currentStock?: number;
  moq?: number;
  enableDivider?: boolean;
}

export const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  name,
  sku,
  pts,
  currentStock,
  moq,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <SearchCard
      left={
        <View>
          <Text style={{ fontSize: 16, paddingBottom: 8 }}>{name}</Text>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >{`SKU Code: ${sku} | PTS: ₹${pts} | Current Stock: 500 | MOQ: 5`}</Text>
        </View>
      }
      right={
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={{
              color: theme.secondary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            View Details
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={theme.secondary}
            size={12}
            style={{ marginLeft: 8, marginTop: 1 }}
          />
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

export default ProductSearchCard;
