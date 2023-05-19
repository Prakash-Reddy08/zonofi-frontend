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
  collections?: string[];
}

export const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  name,
  sku,
  pts,
  currentStock,
  moq,
  enableDivider,
  collections,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const dummy = ['1', '2', '3'];
  const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          maxWidth: '30%',
          marginRight: 15,
          backgroundColor: type ? '#EFFBDA' : 'transparent',
        }}
      >
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : theme.text.primary,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>
    );
  };
  return (
    <SearchCard
      left={
        <View>
          <Text style={{ fontSize: 16, paddingBottom: 8 }}>{name}</Text>
          <View style={{ flexDirection: 'row', marginVertical: 5 }}>
            {collections?.map((x) => getTag(x))}
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >{`SKU Code: ${sku} | PTS: ₹${pts} | Current Stock: ${currentStock} | MOQ: ${moq}`}</Text>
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
            style={{ marginLeft: 8, marginTop: 3 }}
          />
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

export default ProductSearchCard;
